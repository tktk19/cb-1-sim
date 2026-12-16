// .py を .mpy にする (cbsim の mpy・MCP の mpy)。実機と同じコミットの mpy-cross を WebAssembly にしたもの
// (mp/mpy-cross.mjs・.wasm、作り方は website/micropython/build_mpy_cross.sh) を使うので、PC に mpy-cross を入れなくてよい。
// 計画: docs/plans/game_dev_kit_ai_sim_plan.md の G4
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PACKAGED = fs.existsSync(path.join(HERE, 'sim.bundle.mjs'));
const MP_DIR = PACKAGED ? path.join(HERE, 'mp') : path.resolve(HERE, '..', '..', 'src', 'sandbox', 'mp');
/** 実機の import は 1 ファイル 64KB まで (FILE_READ_ALL_MAX) */
export const MPY_MAX = 65536;

let factory = null;
let wasmBinary = null;

async function load() {
  if (!factory) {
    factory = (await import(pathToFileURL(path.join(MP_DIR, 'mpy-cross.mjs')).href)).default;
    wasmBinary = fs.readFileSync(path.join(MP_DIR, 'mpy-cross.wasm'));
  }
  return factory;
}

/**
 * 1 つの .py を .mpy にする。name は .mpy に入るファイルの名前 (実機の Traceback に出る。例 "enemy.py")。
 * 返すのは { mpy } か { error } (SyntaxError などの文。実機と同じ)
 */
export async function compileMpy(source, name) {
  const create = await load();
  let err = '';
  // mpy-cross は 1 回動かすと中の状態が残るので、ファイルごとに作り直す (1 つ 10ms ほど)
  const m = await create({ wasmBinary, print: () => {}, printErr: s => { err += s + '\n'; } });
  const dir = path.posix.dirname(name);
  if (dir !== '.') m.FS.mkdirTree('/' + dir);
  m.FS.writeFile('/' + name, typeof source === 'string' ? source : new Uint8Array(source));
  let rc;
  try {
    // GC はスタックを走査しきれない (wasm のローカル変数が見えない) ので、ヒープを大きくして GC を動かさない
    rc = m.callMain(['-X', 'heapsize=64M', '-o', '/out.mpy', name]);
  } catch (e) {
    rc = typeof e?.status === 'number' ? e.status : 1;
    if (!err) err = String(e?.message ?? e);
  }
  if (rc !== 0) return { error: err.trim() || `mpy-cross が ${rc} で終わった` };
  return { mpy: m.FS.readFile('/out.mpy') };
}

/**
 * 何を .mpy にするかを決める。
 * - .py のファイル: 隣に .mpy (out があればそのフォルダに)
 * - フォルダ: src/ があれば src/*.py → lib/*.mpy (ディープ・クリプトの形)。なければフォルダの *.py → 同じフォルダ (main.py は除く。実機は main.py を .py のまま動かす)
 */
export function mpyJobs(target, out) {
  const st = fs.statSync(target);
  if (st.isFile()) {
    if (!target.endsWith('.py')) throw new Error(`.py のファイルではない: ${target}`);
    const dir = out ?? path.dirname(target);
    return [{ src: target, out: path.join(dir, path.basename(target, '.py') + '.mpy') }];
  }
  const srcDir = fs.existsSync(path.join(target, 'src')) ? path.join(target, 'src') : target;
  const outDir = out ?? (srcDir === target ? target : path.join(target, 'lib'));
  const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.py') && !(srcDir === target && f === 'main.py')).sort();
  if (!files.length) throw new Error(`.py がない: ${srcDir}`);
  return files.map(f => ({ src: path.join(srcDir, f), out: path.join(outDir, f.replace(/\.py$/, '.mpy')) }));
}

/** jobs を .mpy にして書く。返すのは 1 つずつの結果と、まとめの文 */
export async function buildMpy(jobs) {
  const results = [];
  for (const j of jobs) {
    const r = await compileMpy(fs.readFileSync(j.src), path.basename(j.src));
    if (r.error) {
      results.push({ ...j, error: r.error });
      continue;
    }
    fs.mkdirSync(path.dirname(j.out), { recursive: true });
    fs.writeFileSync(j.out, r.mpy);
    results.push({ ...j, bytes: r.mpy.length, srcBytes: fs.statSync(j.src).size, tooBig: r.mpy.length > MPY_MAX });
  }
  const lines = results.map(r => r.error
    ? `NG ${path.basename(r.src)}: ${r.error}`
    : `${r.tooBig ? 'NG' : 'ok'} ${r.out} ${r.bytes.toLocaleString('en')} バイト (.py ${r.srcBytes.toLocaleString('en')})${r.tooBig ? ` 実機の import は 1 ファイル ${MPY_MAX.toLocaleString('en')} バイトまで。ファイルを分ける` : ''}`);
  const ng = results.filter(r => r.error || r.tooBig).length;
  lines.push(ng ? `${ng} 個が NG` : `${results.length} 個を .mpy にした (MicroPython 09f5bb447、実機のファームと同じ版)`);
  return { results, ok: ng === 0, text: lines.join('\n') };
}
