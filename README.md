# cb-1-sim

[![test](https://github.com/tktk19/cb-1-sim/actions/workflows/test.yml/badge.svg)](https://github.com/tktk19/cb-1-sim/actions/workflows/test.yml)

[English](#english) is below.

cb-1 の MicroPython のプログラムを、PC の中で動かすシミュレータです。\
ブラウザも実機も要りません。\
**実機を操作するものではありません**。\
すべて PC の中で動きます。\
コマンドから使えるほか、AI (Claude Code など) から MCP サーバー `cb1-sim` として使えます。

Web の CB Sandbox と同じエンジン (WebAssembly の MicroPython・ヒープ 1MB・実機と同じフォントと内蔵素材) で動かします。\
画面の PNG・`print` の出力・エラー (実機と同じ文言とヒント)・鳴らした音を返します。\
AI が cb-1 のゲームを「書く → 動かす → 画面を見る → 直す」をくり返せるように作りました。

ファーム 1.5.1 に合わせています。\
Node.js 22 以降が要ります。\
ほかに入れるものはありません (`npm install` も要りません)。

## 入れ方

```
git clone https://github.com/tktk19/cb-1-sim.git
```

## MCP サーバー

Claude Code (clone したフォルダを絶対パスで書きます):

```
claude mcp add cb1-sim -- node /path/to/cb-1-sim/mcp.mjs
```

ほかの MCP のクライアント:

```json
{ "mcpServers": { "cb1-sim": { "command": "node", "args": ["/path/to/cb-1-sim/mcp.mjs"] } } }
```

道具:

- `run`: .py のファイル・プロジェクトのフォルダ・コードを、キーを押す台本どおりに動かします。\
  結果の JSON と画面の PNG を返します。\
  台本の書き方は `run` の説明にあります。
- `functions`: `cb_*` の関数と定数の一覧。
- `assets`: 内蔵素材 (`cb_asset("…")` のドット絵・タイルセット) と内蔵の音 (`"@sfx/…"`・`"@bgm/…"`) の名前の一覧。
- `asset_image`: 内蔵素材の絵を、コマ・タイルの番号付きの PNG で返します。
- `mpy`: .py を .mpy (前もってコンパイルした形) にします。\
  実機のファームと同じ版の mpy-cross なので、そのまま実機の SD に置けます。

## コマンド

```
node /path/to/cb-1-sim/cbsim.mjs run <main.py かプロジェクトのフォルダ> [--script 台本.json] [--until 60000 | --frames 3000] [--shots 1000,f300] [--out フォルダ]
node /path/to/cb-1-sim/cbsim.mjs functions
node /path/to/cb-1-sim/cbsim.mjs assets [--pack ninja] [--category char] [--query slime] [--sounds]
node /path/to/cb-1-sim/cbsim.mjs asset-image ninja/char/samurai [--out samurai.png]
node /path/to/cb-1-sim/cbsim.mjs mpy <.py かフォルダ> [--out フォルダ]
```

`mpy` は、フォルダなら `src/*.py` を `lib/*.mpy` にします (`src/` がなければフォルダの `*.py` を同じフォルダに。\
`main.py` は除きます)。\
実機の import は 1 ファイル 64KB までなので、超えたものは NG と出ます。

結果は `cbsim-out/<名前>/` に `result.json` と `shot_*.png` で書きます。

## 気を付けること

- 時間は実機の速さに寄せた仮想の時計で進むので、何度動かしても同じ結果になります。\
  速さは見積もりです。\
  本当の速さ・音の聞こえ方・操作の手触りは、最後に実機で確かめてください。
- 実機でしか動かない機能 (I2C・通信・SD の WAV など) は、お知らせを出して何もせずに続けます。
- 自分の試し: `node tests/run.mjs` がいくつかのプログラムと MCP サーバーを動かし、結果 (出力・エラー・音・画面のハッシュ) が
  `tests/expected.json` と同じかを確かめます。\
  push のたびに Linux・Windows・macOS で動きます (上のバッジ)。
- このリポジトリは cb-1 のプロジェクトから作っています。\
  不具合はここに書いてください。\
  直すのは元のプロジェクトの側です。

## ライセンス

- cb-1-sim そのもの: [PolyForm Noncommercial License 1.0.0](LICENSE.md)。\
  個人・教育・試しの利用は無料です。\
  商用で使うときはご相談ください。
- ほかの人のソフトとデータ (MicroPython・フォント・内蔵素材) は、それぞれのライセンスのままです。\
  [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を見てください。

---

## English

A simulator that runs MicroPython programs for cb-1 on your computer, without a browser and without the device.
It does **not** control a real cb-1: everything runs inside your computer.
It can be used from the command line, and from AI agents as an MCP server (`cb1-sim`).

It uses the same engine as CB Sandbox (MicroPython on WebAssembly, a 1MB heap, the device font and built-in assets),
and returns screenshots (PNG), print output, errors with the device's messages and hints, and the sounds played.
Made for AI agents that write and fix cb-1 games: write → run → look at the screen → fix.

Matches firmware 1.5.1. Needs Node.js 22 or later. Nothing else to install (no `npm install`).

### Install

```
git clone https://github.com/tktk19/cb-1-sim.git
```

### MCP server

Claude Code (use the full path to the cloned folder):

```
claude mcp add cb1-sim -- node /path/to/cb-1-sim/mcp.mjs
```

Other MCP clients:

```json
{ "mcpServers": { "cb1-sim": { "command": "node", "args": ["/path/to/cb-1-sim/mcp.mjs"] } } }
```

Tools:

- `run`: run a .py file, a project folder or code with a script of key presses; returns result JSON and screenshots.
  How to write scripts is in the description of `run`.
- `functions`: the cb_* functions and constants.
- `assets`: the names of the built-in assets (`cb_asset("…")`: sprites and tilesets) and built-in sounds (`"@sfx/…"`, `"@bgm/…"`).
- `asset_image`: a built-in asset as a PNG, with frame / tile numbers.
- `mpy`: compile .py files to .mpy with the same mpy-cross version as the firmware, ready to copy to the device's SD card.

The tool descriptions and results are in Japanese.

### Command line

```
node /path/to/cb-1-sim/cbsim.mjs run <main.py or project folder> [--script script.json] [--until 60000 | --frames 3000] [--shots 1000,f300] [--out folder]
node /path/to/cb-1-sim/cbsim.mjs functions
node /path/to/cb-1-sim/cbsim.mjs assets [--pack ninja] [--category char] [--query slime] [--sounds]
node /path/to/cb-1-sim/cbsim.mjs asset-image ninja/char/samurai [--out samurai.png]
node /path/to/cb-1-sim/cbsim.mjs mpy <.py or folder> [--out folder]
```

For a folder, `mpy` compiles `src/*.py` to `lib/*.mpy` (without `src/`, the folder's `*.py` in place, except `main.py`).
The device imports files up to 64KB, so larger ones are reported as NG.

Results go to `cbsim-out/<name>/`: `result.json` and `shot_*.png`.

### Notes

- Time runs on a virtual clock tuned to the device's speed, so every run gives the same result. It is an estimate:
  check real speed, how sounds come across and how the controls feel on the device.
- Features that only work on the device (I2C, networking, WAV files on the SD card) print a notice and continue.
- Self test: `node tests/run.mjs` runs a few programs and the MCP server, and compares the results (output, errors, sounds,
  screenshot hashes) with `tests/expected.json`. It runs on every push on Linux, Windows and macOS (the badge above).
- This repository is generated from the cb-1 project; please report issues here, but changes are made upstream.

### License

- cb-1-sim itself: [PolyForm Noncommercial License 1.0.0](LICENSE.md).
  Personal, educational and evaluation use is free. For commercial use, please contact us.
- Third-party software and data (MicroPython, fonts, built-in assets) keep their own licenses:
  see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
