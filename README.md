# cb-1-sim

A simulator that runs MicroPython programs for cb-1 on your computer, without a browser and without the device.
It does **not** control a real cb-1: everything runs inside your computer.
It can be used from the command line, and from AI agents as an MCP server (`cb1-sim`).

It uses the same engine as CB Sandbox (MicroPython on WebAssembly, a 1MB heap, the device font and built-in assets),
and returns screenshots (PNG), print output, errors with the device's messages and hints, and the sounds played.
Made for AI agents that write and fix cb-1 games: write → run → look at the screen → fix.

Matches firmware 1.5.1. Needs Node.js 20 or later. Nothing else to install (no `npm install`).

## 日本語の概要

cb-1 の MicroPython のプログラムを、PC の中で動かすシミュレータです。**実機を操作するものではありません。**
コマンドから使えるほか、AI (Claude Code など) から MCP サーバー `cb1-sim` として使えます。
画面の PNG・`print` の出力・エラー (実機と同じ文言とヒント)・鳴らした音を返します。
速さ・音の聞こえ方・操作の手触りは、最後に実機で確かめてください。

## Install

```
git clone https://github.com/tktk19/cb-1-sim.git
```

## MCP server

Claude Code (use the full path to the cloned folder):

```
claude mcp add cb1-sim -- node /path/to/cb-1-sim/mcp.mjs
```

Other MCP clients:

```json
{ "mcpServers": { "cb1-sim": { "command": "node", "args": ["/path/to/cb-1-sim/mcp.mjs"] } } }
```

Tools: `run` (run a .py file, a project folder or code with a script of key presses; returns result JSON and screenshots)
and `functions` (the cb_* functions and constants). How to write scripts is in the description of `run`.

## Command line

```
node /path/to/cb-1-sim/cbsim.mjs run <main.py or project folder> [--script script.json] [--until 60000 | --frames 3000] [--shots 1000,f300] [--out folder]
node /path/to/cb-1-sim/cbsim.mjs functions
```

Results go to `cbsim-out/<name>/`: `result.json` and `shot_*.png`.

## Notes

- Time runs on a virtual clock tuned to the device's speed, so every run gives the same result. It is an estimate:
  check real speed, how sounds come across and how the controls feel on the device.
- Features that only work on the device (I2C, networking, WAV files on the SD card) print a notice and continue.
- This repository is generated from the cb-1 project; please report issues here, but changes are made upstream.

## License

- cb-1-sim itself: [PolyForm Noncommercial License 1.0.0](LICENSE.md).
  Personal, educational and evaluation use is free. For commercial use, please contact us.
- Third-party software and data (MicroPython, fonts, built-in assets) keep their own licenses:
  see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
