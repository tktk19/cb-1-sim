#!/usr/bin/env node
// cbsim: cb-1 の MicroPython のプログラムを CB Sandbox のエンジンでブラウザなしに動かす (AI と人が確かめる道具)。
//
//   npm run cbsim -- run <main.py か プロジェクトのフォルダ> [--script 台本.json] [--until 60000 | --frames 3000]
//                        [--seed 1] [--shots 1000,f300] [--out 出力のフォルダ] [--main hs_main.py] [--save save.json]
//   npm run cbsim -- functions          使える cb_* と定数の一覧
//
// 書き出すもの (--out、省略時は website/.cbsim-out/<名前>/): result.json・shot_<時刻>.png・save.json (cb_save が変えたとき)。
// 台本の書き方は README.md。計画: docs/plans/game_dev_kit_ai_sim_plan.md
import fs from 'node:fs';
import path from 'node:path';
import { OUT_ROOT, closeSim, loadSim, loadTarget, readScript, runSim, writeOut } from './core.mjs';

const USAGE = `使い方:
  npm run cbsim -- run <main.py か フォルダ> [--script 台本.json] [--until ms | --frames n] [--seed n]
                       [--shots 1000,f300] [--out フォルダ] [--main ファイル名] [--save save.json] [--wall 秒]
  npm run cbsim -- functions`;

function parseArgs(argv) {
  const pos = [];
  const opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const v = argv[i + 1];
      if (v === undefined || v.startsWith('--')) throw new Error(`${a} の値がない`);
      opt[a.slice(2)] = v;
      i++;
    } else pos.push(a);
  }
  return { pos, opt };
}

const toNum = (v, name) => {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) throw new Error(`--${name} は 0 以上の数: ${v}`);
  return n;
};

async function main() {
  const { pos, opt } = parseArgs(process.argv.slice(2));
  const cmd = pos[0];
  if (cmd === 'functions') {
    const sim = await loadSim();
    process.stdout.write(sim.functionsCatalog());
    return 0;
  }
  if (cmd !== 'run' || !pos[1]) {
    console.error(USAGE);
    return 2;
  }
  // npm run は website/ で動くので、相対のパスは呼んだ所 (INIT_CWD) から見る
  const base = process.env.INIT_CWD ?? process.cwd();
  const abs = p => path.resolve(base, p);
  const target = loadTarget(abs(pos[1]), opt.main);
  const script = opt.script ? readScript(abs(opt.script)) : {};
  const over = {};
  if (opt.until !== undefined) over.until = toNum(opt.until, 'until');
  if (opt.frames !== undefined) over.frames = toNum(opt.frames, 'frames');
  if (opt.seed !== undefined) over.seed = toNum(opt.seed, 'seed');
  if (opt.shots !== undefined) {
    over.shots = opt.shots.split(',').filter(Boolean).map(t => (/^f\d+$/.test(t) ? { frame: Number(t.slice(1)) } : toNum(t, 'shots')));
  }
  const saveJson = opt.save ? fs.readFileSync(abs(opt.save), 'utf8') : undefined;
  const r = await runSim({ target, script, over, saveJson, wallMs: opt.wall ? toNum(opt.wall, 'wall') * 1000 : undefined });
  const stem = path.basename(abs(pos[1])).replace(/\.py$/, '');
  const outDir = opt.out ? abs(opt.out) : path.join(OUT_ROOT, stem);
  const json = writeOut(outDir, r, target.mainName);

  // 画面には要点だけ (全部は result.json)
  console.log(`${json.status}${json.stopReason ? ` (${json.stopReason})` : ''}  ${json.ms} ms・${json.frames} フレーム・ヒープ ${json.heap.totalKb} KB の空きの最小 ${json.heap.minFreeKb ?? '-'} KB (GC の後 ${json.heap.minFreeAfterGcKb ?? '-'} KB)・${json.wallMs} ms かかった`);
  if (json.error) {
    console.log(`エラー: ${json.error.message}${json.error.line ? ` (main の ${json.error.line} 行)` : ''}${json.error.where ? ` [${json.error.where}]` : ''}`);
    if (json.error.hint) console.log(`ヒント: ${json.error.hint}`);
  }
  for (const n of json.notices) console.log(n);
  const out = json.stdout.trimEnd();
  if (out) console.log('--- print ---\n' + out.split('\n').slice(-20).join('\n'));
  const counts = Object.entries(json.soundCounts).sort((a, b) => b[1] - a[1]);
  if (counts.length) console.log(`音: ${counts.slice(0, 8).map(([k, n]) => `${k} x${n}`).join('・')}${counts.length > 8 ? ' ほか' : ''}`);
  if (json.missedShots.length) console.log(`撮れなかった: ${json.missedShots.join(', ')} (先に終わった)`);
  console.log(`-> ${path.relative(base, outDir) || '.'}/result.json と ${json.shots.length} 枚の PNG`);
  return json.status === 'error' ? 1 : 0;
}

let rc = 1;
try {
  rc = await main();
} catch (e) {
  console.error(`cbsim: ${e instanceof Error ? e.message : e}`);
  rc = 2;
} finally {
  await closeSim();
}
process.exit(rc);
