#!/usr/bin/env node
// cbsim の MCP サーバー (stdio)。AI (Claude Code など) が cb-1 の MicroPython のプログラムを CB Sandbox のエンジンで動かし、
// 画面の PNG・出力・エラー・鳴らした音を受け取って、直す → 確かめるを繰り返せるようにする。
//
//   node scripts/cbsim/mcp.mjs      (website/ で。npm run cbsim-mcp でも同じ)
//
// 道具: run (動かす)・functions (使える cb_* と定数の一覧)・assets (内蔵素材と内蔵の音の名前の一覧)・asset_image (内蔵素材の絵)。
// MCP の取り決め (JSON-RPC 2.0 を 1 行ずつ) は小さいので、SDK を使わずにここで書く。標準出力は MCP の通信だけに使う。
import path from 'node:path';
import readline from 'node:readline';
import { OUT_ROOT, assetImage, assetsText, firmwareVersion, inlineTarget, loadSim, loadTarget, readScript, resultJson, runSim, writeOut } from './core.mjs';
import { buildMpy, mpyJobs } from './mpy.mjs';

// 標準出力を汚さない (Vite などの console.log は標準エラーへ)
console.log = console.info = console.warn = console.debug = (...a) => process.stderr.write(a.map(String).join(' ') + '\n');

// 版はファームの版にそろえる (計画書 2.6.3)
const SERVER = { name: 'cb1-sim', version: firmwareVersion() ?? '0.0.0' };
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const MAX_IMAGES = 8;

const RUN_DESCRIPTION = `cb-1 (RP2350 の MicroPython 学習デバイス) のプログラムを、Web の CB Sandbox と同じエンジン (MicroPython の wasm・ヒープ 1MB・実機と同じフォントと内蔵素材) で、ブラウザなしに動かす。
時間は実機の速さに寄せた仮想の時計で、毎回同じ結果になる (乱数の種も固定)。結果は JSON (終わり方・エラーの文と行・print の出力・Sandbox では動かない機能のお知らせ・鳴らした音・ヒープ) と、撮った画面の PNG。

動かすもの: path (main.py などの .py ファイルか、プロジェクトのフォルダ) か、code (main.py の中身) と files (相対のパス → 中身の文字列)。
- .py ファイル: / で動かし、隣の lib/ と sprites/ を /lib・/sprites に置く (公式サンプルの形)。
- フォルダ: /projects/<名前>/ に丸ごと置いてそこで動かす (import は '' → <フォルダ>/lib → /lib。.mpy も読める)。動かすのは main (省略時 main.py か、一番上のただ 1 つの .py)。

台本 (script):
- until (ms) か frames (cb_frame の回数) まで動かす。どちらもなければ 10000ms。
- shots: 撮る時刻 [1000, {"frame": 300}]。最後の画面 (end) は必ず撮る。
- events: [{"frame": 30, "key": "B_A"}, {"frame": 100, "down": "K_RIGHT", "len": 60}, {"ms": 5000, "down": ["K_UP", "B_A"], "len_ms": 500}, {"frame": 400, "shot": "menu"}]
  - キーは定数の名前で書く (B_A・B_B・B_START・B_SELECT・K_UP・K_DOWN・K_LEFT・K_RIGHT・K_ESC・K_ENTER・K_SPACE)。文字は書かない。
  - key は押して離す (cb_get_key にも cb_key_pressed にも届く)。down は len フレーム (か len_ms) 押したまま。
  - frame N の入力は、N 回目の cb_frame() が返すフレームで押した瞬間になる。frame N の撮影は N フレーム目を描き終わった画面。
- seed (random の種)・touch [[始め ms, 終わり ms, x, y]]・adc {"26": 値}・input (cb_input に打つ文字)。
- auto: プログラムの中で動かす Python。def _sc_auto(): を書くと、cb_flip・cb_key_down・cb_get_key・cb_cls・cb_fill_rect などを呼ぶたびに呼ばれる。globals() でゲームの変数を見て (書き換えもできる: 無敵・出現率の強制・宝箱の前へ動かす)、次の道具を使う:
  sim_down(K_RIGHT, B_A) 押したままにするキー (引数なしで離す) / sim_touch(x, y) (引数なしで離す) / sim_shot('名前') 撮る / sim_log(...) 結果の logs に書く / sim_frame()・sim_clock() 今のフレーム・ms / sim_stop() 止める。
  assert で中身を確かめられる (外れると status が error になり、AssertionError の文が返る)。1 フレームに何度も呼ばれるので、sim_frame() で 1 フレーム 1 回にする:
    _sc_last = [-1]
    def _sc_auto():
        f = sim_frame()
        if f == _sc_last[0]: return
        _sc_last[0] = f
        g = globals()
        if 'player' in g and f % 60 == 0: sim_log('hp', g['player'].hp)

status: done (自分で終わった)・error (例外)・timeout (台本の終わりまでまだ動いていた。ふつうのゲームはこれ)・stopped (sim_stop)。
perf は重さの見積もり: 1 フレームの長さ (avgMs・p95Ms・maxMs、待った分は除く)・budgetMs (cb_frame の fps の 1 フレーム) を超えた数 overBudget・起動 startupMs・名前ごとの重さ totals (cb_* の関数・python・alloc・gc・file。perFrameMs は 1 フレームあたり)・重かったフレームの内訳 slowest。実機で測った 1 回の重さから出した目安で、1〜2 割ずれることがある。重いときは totals の上から減らす (全画面の cb_tilemap_draw・全画面が変わる cb_flip が重い)。
見た目・ロジック・エラーはここで確かめられるが、速さ・音の聞こえ方・手触り (押し心地・難しさ) は実機で確かめること。実機でしか動かない機能 (I2C・通信・SD の WAV など) はお知らせ (notices) を出して何もせずに続ける。`;

const TOOLS = [
  {
    name: 'run',
    description: RUN_DESCRIPTION,
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '.py ファイルかプロジェクトのフォルダのパス (絶対パスがよい。相対はこのサーバーを起動したフォルダから)' },
        main: { type: 'string', description: 'フォルダのとき動かすファイル (省略時 main.py)' },
        code: { type: 'string', description: 'path の代わりに main.py の中身を直接渡す' },
        files: { type: 'object', additionalProperties: { type: 'string' }, description: 'code と一緒に置くファイル (相対のパス → 中身の文字列。例 {"lib/util.py": "..."})' },
        script: { type: 'object', description: '台本 (説明を参照)。台本の JSON ファイルのパスの文字列でもよい' },
        until: { type: 'number', description: 'ここまで動かす (仮想の ms)。台本の until・frames より優先' },
        frames: { type: 'number', description: 'cb_frame() をここまで回したら止める' },
        seed: { type: 'number', description: 'random の種' },
        shots: { type: 'array', items: { anyOf: [{ type: 'number' }, { type: 'object', properties: { frame: { type: 'number' } } }] }, description: '撮る時刻 (ms か {"frame": n})。台本の shots に足す' },
        save: { type: 'string', description: 'cb_save / cb_load の始めの中身 (save.json の文字列)' },
        out: { type: 'string', description: 'result.json と PNG を書くフォルダ (省略時 cbsim-out/mcp/。リポジトリの中では website/.cbsim-out/mcp/)' },
        images: { type: 'string', enum: ['all', 'end', 'none'], description: `返す画像 (既定 all。多いときは最後の ${MAX_IMAGES} 枚)` },
      },
    },
  },
  {
    name: 'mpy',
    description: `.py を .mpy (前もってコンパイルした形) にして書く。実機のファームと同じ版の mpy-cross なので、そのまま実機の SD に置ける。
大きなプログラムは、ライブラリを .mpy にすると import が速く (64KB の .py は 7 秒・.mpy は 0.5 秒)、コンパイルのメモリも使わない。
path が .py なら隣に .mpy を、フォルダなら src/*.py を lib/*.mpy に (src/ がなければフォルダの *.py を同じフォルダに。main.py は除く)。out で書く先のフォルダを変えられる。
実機の import は 1 ファイル 64KB までなので、超えたものは NG と出る (ファイルを分ける)。構文の誤りは SyntaxError の文と行を返す。`,
    inputSchema: {
      type: 'object',
      required: ['path'],
      properties: {
        path: { type: 'string', description: '.py ファイルかフォルダのパス (絶対パスがよい)' },
        out: { type: 'string', description: '.mpy を書くフォルダ (省略時は上の決まり)' },
      },
    },
  },
  {
    name: 'functions',
    description: 'cb-1 の MicroPython で使える cb_* の関数 (引数・1 行の説明) と定数 (キー・色) の一覧。プログラムを書く前と、名前を確かめたいときに見る。',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'assets',
    description: `内蔵素材 (cb_asset("名前") で使うドット絵・タイルセット。約 2,000 個) と内蔵の音 ("@sfx/…" の効果音・"@bgm/…" の BGM) の名前の一覧。名前は当てずっぽうで書かず、ここで探す。
引数なし: パックごとの種類と数・音の数の見出し。pack と category (見出しの「種類」) で名前・大きさ・コマ数・コマの並びの注を返す。query は名前の一部で探す (パックをまたいで)。sounds=true で音の一覧。長いときは offset で続き。`,
    inputSchema: {
      type: 'object',
      properties: {
        pack: { type: 'string', description: 'パック (ninja・dungeon・tiny・shmup・space・sunny・cards・bit・car)' },
        category: { type: 'string', description: '種類 (char・monster・tiles など。見出しに出る名前)' },
        query: { type: 'string', description: '名前の一部 (例 "slime"・"tree")' },
        sounds: { type: 'boolean', description: 'true で内蔵の音の一覧 (query で絞れる)' },
        offset: { type: 'number', description: '一覧の何番目から (既定 0)' },
        limit: { type: 'number', description: '一覧の数 (既定 150、500 まで)' },
      },
    },
  },
  {
    name: 'asset_image',
    description: '内蔵素材を番号付きで並べた PNG を返す。スプライトはコマを並べ (下の数字が cb_sprite_draw のコマ)、タイルセットは元の絵の並びのまま (下の数字が cb_tilemap のマップに書くタイルの番号)。透明は市松。キャラの向きと歩くコマ・マップに使うタイルを、絵を見て選ぶのに使う。',
    inputSchema: {
      type: 'object',
      required: ['name'],
      properties: {
        name: { type: 'string', description: '素材の名前 (assets で探したもの。例 "ninja/char/samurai")' },
        from: { type: 'number', description: 'スプライトの最初のコマ (既定 0)' },
        count: { type: 'number', description: 'スプライトのコマの数 (既定 全部。256 まで)' },
        scale: { type: 'number', description: '拡大 1〜8 (既定は 1 コマが 32px くらい)' },
      },
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

async function callRun(a) {
  let target;
  if (a.path) target = loadTarget(path.resolve(a.path), a.main);
  else if (typeof a.code === 'string') target = inlineTarget(a.code, a.files ?? {});
  else throw new Error('path か code のどちらかを渡す');
  const script = typeof a.script === 'string' ? readScript(path.resolve(a.script)) : (a.script ?? {});
  const over = {};
  for (const k of ['until', 'frames', 'seed']) if (typeof a[k] === 'number') over[k] = a[k];
  if (Array.isArray(a.shots)) over.shots = a.shots;
  const r = await runSim({ target, script, over, saveJson: a.save });
  const outDir = a.out ? path.resolve(a.out) : path.join(OUT_ROOT, 'mcp');
  writeOut(outDir, r, target.mainName);
  const json = { ...resultJson(r, target.mainName), outDir };
  if (r.saveJson !== null) json.save = r.saveJson;
  const content = [{ type: 'text', text: JSON.stringify(json, null, 1) }];
  const mode = a.images ?? 'all';
  const pick = mode === 'none' ? [] : mode === 'end' ? r.shots.filter(s => s.label === 'end') : r.shots.slice(-MAX_IMAGES);
  for (const s of pick) {
    content.push({ type: 'text', text: `shot_${s.label}.png (${s.ms} ms・${s.frame} フレーム)` });
    content.push({ type: 'image', data: Buffer.from(s.png).toString('base64'), mimeType: 'image/png' });
  }
  return { content, isError: false };
}

async function callTool(name, args) {
  if (name === 'functions') {
    const sim = await loadSim();
    return { content: [{ type: 'text', text: sim.functionsCatalog() }], isError: false };
  }
  if (name === 'run') return await callRun(args ?? {});
  if (name === 'mpy') {
    const a = args ?? {};
    if (typeof a.path !== 'string' || !a.path) throw new Error('path に .py かフォルダを渡す');
    const r = await buildMpy(mpyJobs(path.resolve(a.path), typeof a.out === 'string' && a.out ? path.resolve(a.out) : undefined));
    return { content: [{ type: 'text', text: r.text }], isError: !r.ok };
  }
  if (name === 'assets') {
    const a = args ?? {};
    return { content: [{ type: 'text', text: await assetsText(a) }], isError: false };
  }
  if (name === 'asset_image') {
    const a = args ?? {};
    if (typeof a.name !== 'string' || !a.name) throw new Error('name に素材の名前を渡す (assets で探す)');
    const o = {};
    for (const k of ['from', 'count', 'scale']) if (typeof a[k] === 'number') o[k] = a[k];
    const r = await assetImage(a.name, o);
    return {
      content: [{ type: 'text', text: r.text }, { type: 'image', data: Buffer.from(r.png).toString('base64'), mimeType: 'image/png' }],
      isError: false,
    };
  }
  throw Object.assign(new Error(`知らない道具: ${name}`), { rpc: -32602 });
}

// エンジンは performance.now などを差し替えて動くので、1 本ずつ順に動かす
let queue = Promise.resolve();

async function handle(msg) {
  const { id, method, params } = msg;
  const isRequest = id !== undefined && id !== null;
  try {
    let result;
    switch (method) {
      case 'initialize': {
        const want = params?.protocolVersion;
        result = {
          protocolVersion: PROTOCOLS.includes(want) ? want : PROTOCOLS[1],
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER,
          instructions: 'cb-1 の MicroPython のプログラムを動かして画面・出力・エラーを見る。書く前に functions で関数の名前を、内蔵素材・内蔵の音は assets で名前を (絵は asset_image で) 確かめ、動かすときは run の説明の台本の書き方を見る。',
        };
        // 最初の run を待たせないよう、裏でエンジンを読んでおく
        loadSim().catch(e => process.stderr.write(`cbsim: ${e?.stack ?? e}\n`));
        break;
      }
      case 'ping':
        result = {};
        break;
      case 'tools/list':
        result = { tools: TOOLS };
        break;
      case 'tools/call': {
        const run = queue.then(() => callTool(params?.name, params?.arguments));
        queue = run.catch(() => {});
        try {
          result = await run;
        } catch (e) {
          if (e?.rpc) throw e;
          // 道具の中の失敗 (パスがない・台本の書き間違い) は、AI が読んで直せるように結果として返す
          result = { content: [{ type: 'text', text: `失敗: ${e instanceof Error ? e.message : e}` }], isError: true };
        }
        break;
      }
      default:
        if (!isRequest) return; // notifications/initialized など
        throw Object.assign(new Error(`Method not found: ${method}`), { rpc: -32601 });
    }
    if (isRequest) send({ jsonrpc: '2.0', id, result });
  } catch (e) {
    if (isRequest) send({ jsonrpc: '2.0', id, error: { code: e?.rpc ?? -32603, message: e instanceof Error ? e.message : String(e) } });
  }
}

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', line => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }
  for (const m of Array.isArray(msg) ? msg : [msg]) void handle(m);
});
rl.on('close', () => process.exit(0));
