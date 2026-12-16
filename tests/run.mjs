#!/usr/bin/env node
// cb-1-sim self test. Runs the cases in tests/cases/ (and a few generated ones) with this copy of cb-1-sim and
// compares the results (status, output, errors, sounds, screenshot hashes) with tests/expected.json.
// cb-1-sim runs on a virtual clock with a fixed random seed, so the same program gives the same result on every OS and Node version.
//
//   node tests/run.mjs            check (exit code 1 on a difference)
//   node tests/run.mjs --update   write tests/expected.json (done by the cb-1 project when it builds this package)
//
// Generated from the cb-1 project (website/scripts/cbsim/pkg/tests/). Do not edit here: changes are made upstream.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assetImage, assetsText, closeSim, inlineTarget, loadTarget, readScript, runSim } from '../core.mjs';
import { buildMpy, mpyJobs } from '../mpy.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const CASES = path.join(HERE, 'cases');
const EXPECTED = path.join(HERE, 'expected.json');
const update = process.argv.includes('--update');

const sha = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 16);

/** The parts of a result that must not change (no wall-clock time) */
function fingerprint(r) {
  return {
    status: r.status,
    stopReason: r.stopReason ?? null,
    error: r.error ? { message: r.error.message, line: r.error.line ?? null, source: r.error.source ?? null, hint: r.error.hint ?? null } : null,
    stdout: r.stdout,
    notices: r.notices,
    soundCounts: r.soundCounts,
    frames: r.frames,
    ms: r.ms,
    heap: r.heap,
    shots: r.shots.map(s => ({ label: s.label, ms: s.ms, frame: s.frame, png: sha(s.png) })),
  };
}

/** Checks that must hold even when writing expected.json (so a broken build is not recorded as expected) */
const MUST = {
  hello: f => f.status === 'done' && f.stdout === 'hello 3\n',
  error: f => f.status === 'error' && /ZeroDivisionError/.test(f.error?.message ?? '') && f.error.line === 3,   // the line that raised (inside average), as on the device
  sleep_us: f => f.status === 'done' && f.stdout === 'a True\nb True\n',
  sprite_keys: f => f.status === 'timeout' && f.frames >= 120 && f.shots.some(s => s.label === 'walking'),
  tilemap: f => f.status === 'done' && f.stdout === 'tile 41 150\n',
  sound: f => f.status === 'done' && Object.keys(f.soundCounts).length >= 3,
  big_code: f => f.status === 'done' && /^done \d+\n$/.test(f.stdout),
  bouncing_ball: f => !f.error && f.ms >= 1500,
  star_shooter: f => f.status === 'timeout' && !f.error && f.shots.length === 2,
  mpy: f => f.status === 'done' && f.stdout === 'mpy 42 True\n' && f.mpyOk,
};

/** src/*.py → lib/*.mpy with the bundled mpy-cross, then run a main.py that imports the .mpy (and gets a SyntaxError for a broken file) */
async function mpyCase() {
  const dir = path.join(ROOT, 'cbsim-out', 'selftest-mpy');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, 'src'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'src', 'calc.py'), 'def answer(a, b):\n    return a * b\n');
  fs.writeFileSync(path.join(dir, 'main.py'), 'import calc\nprint("mpy", calc.answer(6, 7), calc.__file__.endswith(".mpy"))\n');
  const built = await buildMpy(mpyJobs(dir));
  fs.rmSync(path.join(dir, 'src'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'bad.py'), 'def f(:\n  pass\n');
  const bad = await buildMpy(mpyJobs(path.join(dir, 'bad.py')));
  const f = fingerprint(await runSim({ target: loadTarget(dir), script: { until: 2000 } }));
  return {
    ...f,
    mpyOk: built.ok && built.results.length === 1 && !bad.ok && /SyntaxError/.test(bad.results[0].error ?? ''),
    mpy: sha(fs.readFileSync(path.join(dir, 'lib', 'calc.mpy'))),
  };
}

/** A 64KB main.py (the editor's limit). Until 2026-12-16 code over 32KB stopped the engine */
function bigCode() {
  const lines = ['total = 0'];
  for (let i = 0; lines.join('\n').length < 64000; i++) {
    lines.push(`def f${i}(a):`, `  s = "function number ${i} %d" % a`, '  return a + len(s)', `total += f${i}(${i})`);
  }
  lines.push('print("done", total)');
  return lines.join('\n') + '\n';
}

async function runCases() {
  const out = {};
  const names = fs.readdirSync(CASES).filter(f => f.endsWith('.py')).map(f => f.slice(0, -3)).sort();
  for (const name of names) {
    const scriptFile = path.join(CASES, `${name}.json`);
    const script = fs.existsSync(scriptFile) ? readScript(scriptFile) : { until: 3000 };
    const r = await runSim({ target: loadTarget(path.join(CASES, `${name}.py`)), script });
    out[name] = fingerprint(r);
  }
  out.big_code = fingerprint(await runSim({ target: inlineTarget(bigCode()), script: { until: 3000 } }));
  out.mpy = await mpyCase();
  return out;
}

async function assetCases() {
  const top = await assetsText();
  const chars = await assetsText({ pack: 'ninja', category: 'char', limit: 5 });
  const sounds = await assetsText({ sounds: true, query: 'battle' });
  const img = await assetImage('ninja/char/samurai');
  let unknown = '';
  try {
    await assetImage('ninja/char/samurrai');
  } catch (e) {
    unknown = String(e?.message ?? e);
  }
  return {
    overview: sha(top),
    ninjaChar: sha(chars),
    sounds: sha(sounds),
    samuraiPng: { size: `${img.width}x${img.height}`, png: sha(img.png) },
    unknownSuggests: unknown.includes('ninja/char/samurai'),
  };
}

/** The MCP server over stdio: initialize, list the tools and call each of them once */
function mcpCase() {
  return new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [path.join(ROOT, 'mcp.mjs')], { cwd: HERE, stdio: ['pipe', 'pipe', 'ignore'] });
    const got = new Map();
    let buf = '';
    const timer = setTimeout(() => {
      p.kill();
      reject(new Error('MCP server did not answer in 120 s'));
    }, 120000);
    p.stdout.on('data', d => {
      buf += d;
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i);
        buf = buf.slice(i + 1);
        if (!line.trim()) continue;
        const m = JSON.parse(line);
        got.set(m.id, m);
        if (got.size === 7) {
          clearTimeout(timer);
          p.stdin.end();
          const text = id => got.get(id)?.result?.content?.find(c => c.type === 'text')?.text ?? '';
          const img = got.get(6)?.result?.content?.find(c => c.type === 'image');
          const run = JSON.parse(text(3) || '{}');
          resolve({
            protocol: got.get(1)?.result?.protocolVersion ?? null,
            tools: (got.get(2)?.result?.tools ?? []).map(t => t.name),
            run: { status: run.status ?? null, stdout: run.stdout ?? null, images: got.get(3)?.result?.content?.filter(c => c.type === 'image').length ?? 0 },
            functionsHasAssetHint: text(4).includes('assets'),
            assets: sha(text(5)),
            assetImage: img ? sha(Buffer.from(img.data, 'base64')) : null,
            mpy: text(7).includes('ok ') && got.get(7)?.result?.isError === false,
          });
        }
      }
    });
    p.on('error', reject);
    const send = m => p.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
    send({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } });
    send({ method: 'notifications/initialized' });
    send({ id: 2, method: 'tools/list' });
    send({ id: 3, method: 'tools/call', params: { name: 'run', arguments: { code: 'cb_cls(C_BLUE)\nprint("mcp", 6 * 7)\n', until: 500, out: path.join(ROOT, 'cbsim-out', 'selftest-mcp') } } });
    send({ id: 4, method: 'tools/call', params: { name: 'functions', arguments: {} } });
    send({ id: 5, method: 'tools/call', params: { name: 'assets', arguments: { query: 'slime' } } });
    send({ id: 6, method: 'tools/call', params: { name: 'asset_image', arguments: { name: 'ninja/monster/slime' } } });
    const mpyDir = path.join(ROOT, 'cbsim-out', 'selftest-mcp-mpy');
    fs.mkdirSync(mpyDir, { recursive: true });
    fs.writeFileSync(path.join(mpyDir, 'm.py'), 'x = 1\n');
    send({ id: 7, method: 'tools/call', params: { name: 'mpy', arguments: { path: path.join(mpyDir, 'm.py') } } });
  });
}

function diff(a, b, at = '') {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) {
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => diff(a[k], b[k], at ? `${at}.${k}` : k));
  }
  return [`${at}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`];
}

async function main() {
  const t0 = Date.now();
  const actual = { runs: await runCases(), assets: await assetCases() };
  await closeSim();
  actual.mcp = await mcpCase();
  fs.rmSync(path.join(ROOT, 'cbsim-out'), { recursive: true, force: true });

  let bad = 0;
  for (const [name, ok] of Object.entries(MUST)) {
    if (!actual.runs[name] || !ok(actual.runs[name])) {
      console.log(`✗ ${name}: unexpected result ${JSON.stringify(actual.runs[name])}`);
      bad++;
    }
  }
  const mcpOk = actual.mcp.tools.join(',') === 'run,mpy,functions,assets,asset_image' && actual.mcp.run.status === 'done' &&
    actual.mcp.run.stdout === 'mcp 42\n' && actual.mcp.run.images === 1 && actual.mcp.functionsHasAssetHint && actual.mcp.assetImage && actual.mcp.mpy;
  if (!mcpOk) {
    console.log(`✗ mcp: unexpected result ${JSON.stringify(actual.mcp)}`);
    bad++;
  }
  if (!actual.assets.unknownSuggests) {
    console.log('✗ assets: no suggestion for a misspelled name');
    bad++;
  }
  if (bad) {
    console.log(`${bad} check(s) failed`);
    return 1;
  }

  if (update) {
    fs.writeFileSync(EXPECTED, JSON.stringify(actual, null, 1) + '\n');
    console.log(`wrote ${path.relative(ROOT, EXPECTED)} (${Object.keys(actual.runs).length} runs, ${Date.now() - t0} ms)`);
    return 0;
  }
  const expected = JSON.parse(fs.readFileSync(EXPECTED, 'utf8'));
  const lines = [];
  for (const group of ['runs', 'assets', 'mcp']) {
    const keys = group === 'runs' ? [...new Set([...Object.keys(expected.runs), ...Object.keys(actual.runs)])] : [null];
    for (const k of keys) {
      const d = k ? diff(actual.runs[k], expected.runs[k]) : diff(actual[group], expected[group]);
      const label = k ? `run ${k}` : group;
      if (d.length) {
        console.log(`✗ ${label}`);
        for (const x of d) console.log(`    ${x}`);
        lines.push(label);
      } else console.log(`✓ ${label}`);
    }
  }
  console.log(lines.length ? `${lines.length} difference(s) (${Date.now() - t0} ms)` : `all passed (${Date.now() - t0} ms, Node ${process.version}, ${process.platform})`);
  return lines.length ? 1 : 0;
}

process.exitCode = await main();
