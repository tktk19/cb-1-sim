// cbsim の共通部分: CB Sandbox のエンジンを読み、プロジェクトのフォルダ・ファイルを置いて
// src/sandbox/sim/simulate.ts で動かし、結果をフォルダに書く。コマンド (cbsim.mjs) と MCP サーバー (mcp.mjs) が使う。使い方は README.md
//
// 2 つの形で動く:
// - リポジトリの中: エンジン (src/sandbox/ の TS) を Vite (ssrLoadModule) で読む
// - 配る形 (build_package.mjs が作る): 同じフォルダのまとめた JS (sim.bundle.mjs)・mp/・builtin-assets/・functions.txt を読む (Vite は要らない)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { encodePng } from './png.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
/** 配る形か (まとめた JS が隣にある) */
export const PACKAGED = fs.existsSync(path.join(HERE, 'sim.bundle.mjs'));
/** リポジトリの website/ (配る形では使わない) */
export const WEB = path.resolve(HERE, '..', '..');
/** 出力のフォルダの既定の置き場所 (リポジトリでは website/.cbsim-out、配る形では今いるフォルダの cbsim-out) */
export const OUT_ROOT = PACKAGED ? path.resolve(process.cwd(), 'cbsim-out') : path.join(WEB, '.cbsim-out');
const W = 480;
const H = 320;

/** プロジェクトのフォルダから置かないもの */
const SKIP_DIRS = new Set(['.git', 'node_modules', '__pycache__', '.vscode', '.idea']);
const FILE_MAX = 2 * 1024 * 1024;
const TOTAL_MAX = 16 * 1024 * 1024;

let loaded = null;

/** 合わせたファームの版 (リポジトリでは config.h の FIRMWARE_VERSION、配る形では package.json の cb1sim.firmware) */
export function firmwareVersion() {
  try {
    if (PACKAGED) return JSON.parse(fs.readFileSync(path.join(HERE, 'package.json'), 'utf8')).cb1sim?.firmware ?? null;
    const m = /#define FIRMWARE_VERSION "([^"]+)"/.exec(fs.readFileSync(path.join(WEB, '..', 'Arduino', 'CircuitBoy', 'config.h'), 'utf8'));
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

async function loadPackaged() {
  const b = await import(pathToFileURL(path.join(HERE, 'sim.bundle.mjs')).href);
  const { loadMicroPython } = await import(pathToFileURL(path.join(HERE, 'mp', 'micropython.mjs')).href);
  const font = await b.loadFont(new Uint8Array(fs.readFileSync(path.join(HERE, 'mp', 'font12.bin.gz'))));
  const catalog = fs.readFileSync(path.join(HERE, 'functions.txt'), 'utf8');
  return {
    server: null, simulate: b.simulate, planScript: b.planScript, ScriptError: b.ScriptError, functionsCatalog: () => catalog,
    assets: { assetOverview: b.assetOverview, listAssets: b.listAssets, listSounds: b.listSounds, renderAsset: b.renderAsset },
    envBase: {
      font,
      loadMicroPython,
      functions: b.sandboxFunctions(),
      loadAssetPack: async f => new Uint8Array(fs.readFileSync(path.join(HERE, 'builtin-assets', f))),
    },
  };
}

/** エンジンを読む (1 回だけ。MCP サーバーでは使い回す) */
export async function loadSim() {
  if (loaded) return loaded;
  if (PACKAGED) {
    loaded = await loadPackaged();
    return loaded;
  }
  const { createServer } = await import('vite');
  // ファイルの見張り (watch) は切る。読むだけで直したファイルの読み直しは要らない。
  // 見張りがあると、Windows では見張っているフォルダ (website/ の中) を消して作り直したとき
  // (build_package の .cbsim-pkg など) から CPU を 1 コア以上使い続け、MCP サーバーが動き続ける間止まらない (2026-12-14)
  const server = await createServer({
    root: WEB, configFile: false, appType: 'custom', logLevel: 'silent', server: { middlewareMode: true, hmr: false, watch: null },
  });
  const { simulate } = await server.ssrLoadModule('/src/sandbox/sim/simulate.ts');
  const { planScript, ScriptError } = await server.ssrLoadModule('/src/sandbox/sim/script.ts');
  const { functionsCatalog } = await server.ssrLoadModule('/src/sandbox/sim/catalog.ts');
  const assets = await server.ssrLoadModule('/src/sandbox/sim/assetCatalog.ts');
  const { loadFont } = await server.ssrLoadModule('/src/sandbox/font.ts');
  const { sandboxFunctions } = await server.ssrLoadModule('/src/sandbox/functions.ts');
  const { loadMicroPython } = await import(pathToFileURL(path.join(WEB, 'src', 'sandbox', 'mp', 'micropython.mjs')).href);
  const font = await loadFont(new Uint8Array(fs.readFileSync(path.join(WEB, 'src', 'sandbox', 'mp', 'font12.bin.gz'))));
  loaded = {
    server, simulate, planScript, ScriptError, functionsCatalog, assets,
    envBase: {
      font,
      loadMicroPython,
      functions: sandboxFunctions(),
      loadAssetPack: async f => new Uint8Array(fs.readFileSync(path.join(WEB, 'public', 'builtin-assets', f))),
    },
  };
  return loaded;
}

export async function closeSim() {
  if (loaded?.server) await loaded.server.close();
  loaded = null;
}

function walk(dir, rel, out, budget) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.') || SKIP_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    const r = rel ? `${rel}/${ent.name}` : ent.name;
    if (ent.isDirectory()) walk(full, r, out, budget);
    else if (ent.isFile()) {
      const size = fs.statSync(full).size;
      if (size > FILE_MAX) continue;
      budget.total += size;
      if (budget.total > TOTAL_MAX) throw new Error(`フォルダが大きすぎる (${TOTAL_MAX / 1024 / 1024}MB まで): ${dir}`);
      out[r] = new Uint8Array(fs.readFileSync(full));
    }
  }
}

/**
 * 動かすものを決める。
 * - .py のファイル: そのファイルを / で動かし、隣の lib/ と sprites/ を /lib・/sprites に置く (公式サンプルと同じ)
 * - フォルダ: プロジェクトとして /projects/<名前>/ に丸ごと置き、そこで動かす (import は '' → <runDir>/lib → /lib)。
 *   動かすファイルは main (省略時は main.py、なければ一番上の .py が 1 つだけのとき それ)
 */
export function loadTarget(target, main) {
  const p = path.resolve(target);
  if (!fs.existsSync(p)) throw new Error(`見つからない: ${target}`);
  const files = {};
  if (fs.statSync(p).isFile()) {
    const dir = path.dirname(p);
    for (const sub of ['lib', 'sprites']) {
      const d = path.join(dir, sub);
      if (!fs.existsSync(d) || !fs.statSync(d).isDirectory()) continue;
      const got = {};
      walk(d, '', got, { total: 0 });
      for (const [r, data] of Object.entries(got)) files[`/${sub}/${r}`] = data;
    }
    return { code: fs.readFileSync(p, 'utf8'), files, runDir: '/', mainName: path.basename(p) };
  }
  const name = path.basename(p).replace(/[^A-Za-z0-9_-]/g, '_') || 'project';
  const got = {};
  walk(p, '', got, { total: 0 });
  let mainName = main;
  if (!mainName) {
    if (got['main.py']) mainName = 'main.py';
    else {
      const tops = Object.keys(got).filter(r => !r.includes('/') && r.endsWith('.py'));
      if (tops.length !== 1) throw new Error(`動かすファイルが決められない (main.py がなく、一番上の .py が ${tops.length} 個)。--main で指定する`);
      mainName = tops[0];
    }
  }
  if (!got[mainName]) throw new Error(`フォルダに ${mainName} がない: ${target}`);
  const runDir = `/projects/${name}`;
  for (const [r, data] of Object.entries(got)) files[`${runDir}/${r}`] = data;
  return { code: new TextDecoder().decode(got[mainName]), files, runDir, mainName };
}

/**
 * MCP で中身を直接渡されたとき: code が main.py。files は 相対のパス (プロジェクトのフォルダから) か / で始まるパス → 文字列。
 * /projects/main/ で動かす
 */
export function inlineTarget(code, files = {}) {
  const runDir = '/projects/main';
  // 実機と同じく、動かすファイルもフォルダに置く (フォルダがないと chdir できない)
  const out = { [`${runDir}/main.py`]: new TextEncoder().encode(code) };
  for (const [k, v] of Object.entries(files)) {
    if (typeof v !== 'string') throw new Error(`files の中身は文字列で書く: ${k}`);
    out[k.startsWith('/') ? k : `${runDir}/${k.replace(/^\.\//, '')}`] = new TextEncoder().encode(v);
  }
  return { code, files: out, runDir, mainName: 'main.py' };
}

/** 台本を読む (ファイルのパスか、オブジェクト) */
export function readScript(script) {
  if (!script) return {};
  if (typeof script === 'string') {
    const t = script.trim();
    return JSON.parse(t.startsWith('{') ? t : fs.readFileSync(path.resolve(script), 'utf8'));
  }
  return script;
}

/**
 * 動かす。target: loadTarget / inlineTarget の結果。script: 台本のオブジェクト。
 * over: 台本を上書きする値 (コマンドの --until・--frames・--seed・--shots)。
 * 返すのは simulate の結果に、PNG (shots[].png) を付けたもの
 */
export async function runSim({ target, script, over = {}, saveJson, wallMs }) {
  const sim = await loadSim();
  const s = { ...(script ?? {}) };
  if (over.until !== undefined) s.until = over.until;
  if (over.frames !== undefined) s.frames = over.frames;
  if (over.until !== undefined && over.frames === undefined) delete s.frames;
  if (over.frames !== undefined && over.until === undefined) delete s.until;
  if (over.seed !== undefined) s.seed = over.seed;
  if (over.shots?.length) s.shots = [...(s.shots ?? []), ...over.shots];
  const plan = sim.planScript(s);
  const r = await sim.simulate({
    code: target.code,
    env: { ...sim.envBase, files: target.files },
    plan,
    runDir: target.runDir,
    saveJson,
    wallMs,
  });
  for (const shot of r.shots) shot.png = encodePng(shot.rgba, W, H);
  return r;
}

/**
 * 内蔵素材・内蔵の音の一覧 (MCP の assets・コマンドの assets)。
 * 引数がなければ見出し、sounds なら音、pack・category・query があれば名前の一覧
 */
export async function assetsText(a = {}) {
  const { assets } = await loadSim();
  if (a.sounds) return assets.listSounds(a.query);
  if (!a.pack && !a.category && !a.query) return await assets.assetOverview();
  return await assets.listAssets(a);
}

/** 内蔵素材を番号付きで並べた PNG と説明 (MCP の asset_image・コマンドの asset-image) */
export async function assetImage(name, opts = {}) {
  const { assets, envBase } = await loadSim();
  const r = await assets.renderAsset(name, envBase.loadAssetPack, opts);
  return { png: encodePng(r.rgba, r.width, r.height), width: r.width, height: r.height, text: r.text };
}

/** result.json に書く形 (絵の中身を除き、ファイル名を付ける) */
export function resultJson(r, mainName) {
  return {
    main: mainName,
    firmware: firmwareVersion(),
    status: r.status,
    stopReason: r.stopReason,
    error: r.error,
    frames: r.frames,
    ms: r.ms,
    heap: r.heap,
    perf: r.perf,
    stdout: r.stdout,
    notices: r.notices,
    soundCounts: r.soundCounts,
    sounds: r.sounds,
    soundsDropped: r.soundsDropped,
    logs: r.logs,
    shots: r.shots.map(s => ({ file: `shot_${s.label}.png`, label: s.label, ms: s.ms, frame: s.frame })),
    missedShots: r.missedShots,
    saveChanged: r.saveJson !== null,
    wallMs: r.wallMs,
  };
}

/** 出力のフォルダに result.json・shot_*.png・(変わったら) save.json を書く。前の shot_*.png は消す */
export function writeOut(outDir, r, mainName) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (/^shot_.*\.png$/.test(f)) fs.rmSync(path.join(outDir, f));
  for (const s of r.shots) fs.writeFileSync(path.join(outDir, `shot_${s.label}.png`), s.png);
  if (r.saveJson !== null) fs.writeFileSync(path.join(outDir, 'save.json'), r.saveJson);
  const json = resultJson(r, mainName);
  fs.writeFileSync(path.join(outDir, 'result.json'), JSON.stringify(json, null, 2) + '\n');
  return json;
}
