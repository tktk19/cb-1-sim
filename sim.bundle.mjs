//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var error_hints_default = {
	_comment: [
		"エラーの解説 (Traceback の最後の行の下に出すヒントの行) の表。tools/make_error_hints.py が error_hints_data.h にする。",
		"上から順に見て、最初に合ったものを出す (くわしいものを上、型だけのもの (msg が空) を下に置く)。",
		"type: 例外の型 (Traceback の最後の行の ':' の前)。msg: メッセージの書き出し (前方一致)。'%' は「次の文字までの何でも」で、取り出した文字を ja / en の {1} {2} {3} に入れる。{0} はメッセージ全体。",
		"msg は文字列の配列にしてもよい (どれかに合えばよい)。when1: {1} がこの中のどれかのときだけ合う。",
		"Web の CB Sandbox (website/src/sandbox/errorHints.ts) もこの表をそのまま読む (照合の仕方は error_hints.cpp と同じ。直したら npx vitest run src/sandbox/errorHints.test.ts も見る)。",
		"メッセージの文は MicroPython の NORMAL の表記 (MICROPY_CONFIG_ROM_LEVEL = EXTRA_FEATURES)。実機の文は TestProjects/error_messages で確かめた (結果は result_2026-11-06.txt)。"
	],
	fullwidth: {
		"ja": "{3} 行目に全角の「{1}」があります。半角の {2} に直しましょう (日本語入力は Ctrl+Space で切り替え)。",
		"en": "Line {3} has a full-width \"{1}\". Replace it with a half-width {2} (Ctrl+Space switches Japanese input off).",
		"noLineJa": "全角の「{1}」が入っています。半角の {2} に直しましょう (日本語入力は Ctrl+Space で切り替え)。",
		"noLineEn": "There is a full-width \"{1}\". Replace it with a half-width {2} (Ctrl+Space switches Japanese input off).",
		"spaceJa": "空白",
		"spaceEn": "space"
	},
	hints: [
		{
			"type": "NameError",
			"msg": "local variable referenced before assignment",
			"ja": "関数の中で、値を入れる前の変数を使っています。外の変数を書き換えるなら、関数の始めに global 変数名 を書きます。",
			"en": "A variable is used inside the function before it gets a value. To change an outside variable, write global <name> at the top of the function."
		},
		{
			"type": "NameError",
			"msg": "name '%' isn't defined",
			"when1": [
				"Pin",
				"PWM",
				"ADC",
				"I2C",
				"SPI",
				"UART",
				"Timer",
				"SoftI2C",
				"SoftSPI"
			],
			"ja": "{1} は machine モジュールにあります。先頭に from machine import {1} を書きましょう。",
			"en": "{1} is in the machine module. Add from machine import {1} at the top."
		},
		{
			"type": "NameError",
			"msg": "name '%' isn't defined",
			"when1": [
				"time",
				"math",
				"random",
				"gc",
				"os",
				"sys",
				"json",
				"machine",
				"rp2",
				"asyncio",
				"struct",
				"re"
			],
			"ja": "{1} を使うには、先頭に import {1} を書きましょう。",
			"en": "Add import {1} at the top to use {1}."
		},
		{
			"type": "NameError",
			"msg": "name '%' isn't defined",
			"when1": [
				"true",
				"false",
				"none",
				"TRUE",
				"FALSE",
				"NONE"
			],
			"ja": "True・False・None は先頭だけ大文字で書きます。",
			"en": "Write True, False and None with only the first letter in uppercase."
		},
		{
			"type": "NameError",
			"msg": "name '%' isn't defined",
			"ja": "{1} という名前 (変数・関数) はまだありません。綴り (大文字・小文字)、値を入れる前に使っていないか、import を忘れていないかを確かめましょう。",
			"en": "There is no variable or function named {1} yet. Check the spelling (upper/lower case), that it gets a value before use, and any missing import."
		},
		{
			"type": "SyntaxError",
			"msg": "'break'/'continue' outside loop",
			"ja": "break・continue は for・while の中でだけ使えます。字下げがずれていないか確かめましょう。",
			"en": "break and continue only work inside for / while. Check the indentation."
		},
		{
			"type": "SyntaxError",
			"msg": "'return' outside function",
			"ja": "return は def の中でだけ使えます。字下げがずれていないか確かめましょう。",
			"en": "return only works inside a def. Check the indentation."
		},
		{
			"type": "SyntaxError",
			"msg": "can't assign to expression",
			"ja": "= の左には変数名を書きます。比べるときは == を使います (if x == 1:)。",
			"en": "The left side of = must be a variable name. Use == to compare (if x == 1:)."
		},
		{
			"type": "SyntaxError",
			"msg": "",
			"ja": "書き方の誤りです。この行か 1 つ前の行で、: の付け忘れ・かっこや \" の閉じ忘れ・: の次の行の字下げ忘れがないか確かめましょう。",
			"en": "Syntax mistake. Check this line and the one before for a missing :, an unclosed bracket or \", or a missing indent after a line ending with :."
		},
		{
			"type": "IndentationError",
			"msg": "unexpected indent",
			"ja": "行の頭に余分な空白があります。前の行と字下げをそろえましょう (下げるのは : で終わる行の次だけ)。",
			"en": "There are extra spaces at the start of the line. Line it up with the line above (indent only after a line ending with :)."
		},
		{
			"type": "IndentationError",
			"msg": "",
			"ja": "字下げの幅がそろっていません。同じかたまりの行は同じ数の空白で下げましょう (タブと空白を混ぜない)。",
			"en": "The indentation does not line up. Indent lines in the same block by the same number of spaces (do not mix tabs and spaces)."
		},
		{
			"type": "TypeError",
			"msg": [
				"unsupported types for %: 'str', 'int'",
				"unsupported types for %: 'int', 'str'",
				"unsupported types for %: 'str', 'float'",
				"unsupported types for %: 'float', 'str'"
			],
			"ja": "文字と数は計算できません。文字とつなげるなら str(数)、計算するなら int(文字) か float(文字) にしましょう。",
			"en": "Text and numbers cannot be combined. Use str(number) to join them as text, or int(text) / float(text) to calculate."
		},
		{
			"type": "TypeError",
			"msg": [
				"unsupported types for %: 'NoneType'",
				"unsupported types for %: '%', 'NoneType'",
				"unsupported type for %: 'NoneType'"
			],
			"ja": "値が None です。関数が return で値を返しているか、変数に値が入っているかを確かめましょう。",
			"en": "A value is None. Check that the function returns a value and that the variable has been set."
		},
		{
			"type": "TypeError",
			"msg": "unsupported types for %: '%', '%'",
			"ja": "{2} と {3} は、この計算 ({1}) ができない組み合わせです。int()・float()・str() で型をそろえましょう。",
			"en": "{2} and {3} cannot be used together in this operation ({1}). Convert them with int(), float() or str()."
		},
		{
			"type": "TypeError",
			"msg": "unsupported type for __hash__: '%'",
			"ja": "{1} は辞書のキー (や set の要素) にできません。タプルか文字にしましょう。",
			"en": "{1} cannot be a dict key (or a set item). Use a tuple or a string instead."
		},
		{
			"type": "TypeError",
			"msg": "unsupported type for %: '%'",
			"ja": "{2} には、この計算 ({1}) が使えません。",
			"en": "{2} does not support this operation ({1})."
		},
		{
			"type": "TypeError",
			"msg": "can't convert '%' object to % implicitly",
			"ja": "{1} を {2} に自動では変えられません。文字とつなげるなら str() で文字にしましょう。",
			"en": "{1} cannot be turned into {2} automatically. Use str() to join it with text."
		},
		{
			"type": "TypeError",
			"msg": ["can't convert % to int", "can't convert % to float"],
			"ja": "{1} は数にできません。数を渡すところに文字や None を渡していないか確かめましょう (文字なら int() で数にします)。",
			"en": "{1} cannot be turned into a number. Check that you are not passing text or None where a number is expected (use int() for text)."
		},
		{
			"type": "TypeError",
			"msg": "'%' object isn't callable",
			"ja": "{1} は関数ではないので、() を付けて呼べません。変数と関数の名前がかぶっていないか確かめましょう。",
			"en": "{1} is not a function, so it cannot be called with (). Check that a variable is not reusing a function's name."
		},
		{
			"type": "TypeError",
			"msg": ["function takes % positional arguments but % were given", "%() takes % positional arguments but % were given"],
			"ja": "引数の数が違います。x.append(…) のようなメソッドは、x の分が 1 つ多く数えられます。",
			"en": "Wrong number of arguments. For methods like x.append(...), x itself is counted as one extra."
		},
		{
			"type": "TypeError",
			"msg": "function missing % required positional arguments",
			"ja": "引数が {1} 個足りません。",
			"en": "{1} required argument(s) are missing."
		},
		{
			"type": "TypeError",
			"msg": "function missing required positional argument #%",
			"ja": "{1} 番目の引数がありません。",
			"en": "Argument #{1} is missing."
		},
		{
			"type": "TypeError",
			"msg": "function expected at most % arguments, got %",
			"ja": "引数が多すぎます (最大 {1} 個のところに {2} 個)。",
			"en": "Too many arguments (at most {1}, got {2})."
		},
		{
			"type": "TypeError",
			"msg": "unexpected keyword argument '%'",
			"ja": "{1}= という名前の引数はありません。綴りを確かめましょう。",
			"en": "There is no argument named {1}=. Check the spelling."
		},
		{
			"type": "TypeError",
			"msg": "'%' object isn't subscriptable",
			"ja": "{1} には [番号] が使えません。リスト・文字列・辞書かどうかを確かめましょう。",
			"en": "{1} cannot be indexed with [ ]. Check that it is a list, string or dict."
		},
		{
			"type": "TypeError",
			"msg": "'%' object isn't iterable",
			"ja": "{1} は for で回せません。回数で回すなら for i in range(n): と書きます。",
			"en": "{1} cannot be looped over. To repeat n times, write for i in range(n):."
		},
		{
			"type": "TypeError",
			"msg": "object of type '%' has no len()",
			"ja": "{1} には len() が使えません (使えるのはリスト・文字列・辞書など)。",
			"en": "len() does not work on {1} (it works on lists, strings, dicts, ...)."
		},
		{
			"type": "TypeError",
			"msg": "'%' object doesn't support item assignment",
			"ja": "{1} は中身を書き換えられません。文字列・タプルは新しく作り直します。",
			"en": "{1} cannot be changed in place. Build a new string / tuple instead."
		},
		{
			"type": "TypeError",
			"msg": "",
			"ja": "型 (数・文字・リストなど) の使い方の誤りです。print(type(x)) で型を確かめましょう。",
			"en": "A value has the wrong type (number, text, list, ...). Check it with print(type(x))."
		},
		{
			"type": "IndexError",
			"msg": "",
			"ja": "番号が範囲の外です。番号は 0 から始まり、最後は len() - 1 です。空のリストではないかも確かめましょう。",
			"en": "Index out of range. Indexes start at 0 and the last one is len() - 1. Also check that the list is not empty."
		},
		{
			"type": "KeyError",
			"msg": "",
			"ja": "辞書に {0} というキーがありません。d.get(キー) か if キー in d: で確かめてから使いましょう。",
			"en": "The dict has no key {0}. Check first with d.get(key) or if key in d:."
		},
		{
			"type": "ValueError",
			"msg": "invalid syntax for integer",
			"ja": "数でない文字を int() にしています。小数の文字なら float() を使います。",
			"en": "int() got text that is not a whole number. Use float() for decimals."
		},
		{
			"type": "ValueError",
			"msg": "invalid syntax for number",
			"ja": "数でない文字を数にしています。",
			"en": "Text that is not a number was converted to a number."
		},
		{
			"type": "ValueError",
			"msg": "too many values to unpack (expected %)",
			"ja": "左の変数は {1} 個ですが、右の値はもっと多いです。数をそろえましょう。",
			"en": "There are {1} variables on the left but more values on the right. Make the counts match."
		},
		{
			"type": "ValueError",
			"msg": "need more than % values to unpack",
			"ja": "右の値が {1} 個しかなく、左の変数の数に足りません。",
			"en": "Only {1} value(s) on the right, fewer than the variables on the left."
		},
		{
			"type": "ValueError",
			"msg": "object not in sequence",
			"ja": "その値はリストにありません。if x in リスト: で確かめてから remove・index を使いましょう。",
			"en": "The value is not in the list. Check with if x in list: before remove / index."
		},
		{
			"type": "ValueError",
			"msg": "unknown sfx name '%'",
			"ja": "{1} という効果音はありません。名前は coin・jump・shoot・laser・hit・explode・powerup・select・cancel・ok・error・gameover・warning・alarm・card_flip・card_deal・card_shuffle・chip・dice・win です。",
			"en": "There is no sound effect named {1}. Names: coin, jump, shoot, laser, hit, explode, powerup, select, cancel, ok, error, gameover, warning, alarm, card_flip, card_deal, card_shuffle, chip, dice, win."
		},
		{
			"type": "ValueError",
			"msg": "math domain error",
			"ja": "数学の関数に使えない値です (負の数の sqrt、0 以下の log など)。",
			"en": "The value is outside what the math function accepts (sqrt of a negative, log of 0 or less, ...)."
		},
		{
			"type": "ZeroDivisionError",
			"msg": "",
			"ja": "0 で割っています。割る数が 0 にならないよう、if で確かめましょう。",
			"en": "Division by zero. Use if to make sure the divisor is not 0."
		},
		{
			"type": "AttributeError",
			"msg": "'NoneType' object has no attribute '%'",
			"ja": "値が None なので .{1} が使えません。関数が値を返しているか、変数に値が入っているかを確かめましょう。",
			"en": "The value is None, so .{1} cannot be used. Check that the function returns a value and the variable is set."
		},
		{
			"type": "AttributeError",
			"msg": "module '%' has no attribute '%'",
			"ja": "{1} モジュールに {2} はありません。綴りを確かめましょう。",
			"en": "The {1} module has no {2}. Check the spelling."
		},
		{
			"type": "AttributeError",
			"msg": ["'%' object has no attribute '%'", "type object '%' has no attribute '%'"],
			"ja": "{1} には .{2} がありません。綴りと、変数に入っているものの型を確かめましょう。",
			"en": "{1} has no .{2}. Check the spelling and the type of the value."
		},
		{
			"type": "ImportError",
			"msg": ["no module named '%'", "module not found"],
			"ja": "そのモジュールはありません。名前の綴りと、自分のモジュールなら SD の /lib/ に置いたかを確かめましょう。",
			"en": "No such module. Check the spelling, and for your own modules that the file is in /lib/ on the SD card."
		},
		{
			"type": "ImportError",
			"msg": "can't import name %",
			"ja": "そのモジュールに {1} はありません。綴りを確かめましょう。",
			"en": "The module has no {1}. Check the spelling."
		},
		{
			"type": "MemoryError",
			"msg": "",
			"ja": "メモリ (ヒープ 1MB) が足りません。リスト・文字列がふくらみ続けていないか (ループで append し続けるなど) 確かめましょう。",
			"en": "Out of memory (1MB heap). Check that no list or string keeps growing (for example, append in a loop)."
		},
		{
			"type": "OSError",
			"msg": "Cannot open file '%'",
			"ja": "ファイル {1} を開けません。パスの綴りと、SD のどこに置いたかを確かめましょう。",
			"en": "Cannot open {1}. Check the path and where the file is on the SD card."
		},
		{
			"type": "OSError",
			"msg": "[Errno 2] ENOENT",
			"ja": "ファイルかフォルダがありません。パスの綴りを確かめましょう。open(..., \"w\") はフォルダまでは作らないので、先に os.mkdir() で作ります。",
			"en": "File or folder not found. Check the path. open(..., \"w\") does not create folders: make the folder first with os.mkdir()."
		},
		{
			"type": "OSError",
			"msg": "[Errno 17] EEXIST",
			"ja": "もうあります。os.mkdir() で作るフォルダがすでにあるときは、try: / except OSError: で無視できます。",
			"en": "It already exists. When the folder for os.mkdir() may already exist, ignore the error with try: / except OSError:."
		},
		{
			"type": "OSError",
			"msg": "[Errno 20] ENOTDIR",
			"ja": "フォルダではありません (ファイルの名前です)。os.listdir() にはフォルダのパスを渡します。",
			"en": "Not a folder (it is a file). Pass a folder path to os.listdir()."
		},
		{
			"type": "OSError",
			"msg": "[Errno 28] ENOSPC",
			"ja": "SD カードの空きがありません。",
			"en": "The SD card is full."
		},
		{
			"type": "OSError",
			"msg": ["[Errno 5] EIO", "[Errno 19] ENODEV"],
			"ja": "つないだ機器と通信できません。配線・電源・アドレスを確かめ、i2c.scan() でつながっているかを見ましょう。",
			"en": "Cannot talk to the device. Check the wiring, power and address, and see if i2c.scan() finds it."
		},
		{
			"type": "OSError",
			"msg": "[Errno 110] ETIMEDOUT",
			"ja": "機器が応答しません (時間切れ)。配線・電源と、I2C ならプルアップの抵抗を確かめましょう。",
			"en": "The device did not answer (timeout). Check the wiring, power and, for I2C, the pull-up resistors."
		},
		{
			"type": "RuntimeError",
			"msg": "maximum recursion depth exceeded",
			"ja": "関数が自分自身を呼び続けています。止まる条件 (if …: return) があるかを確かめましょう。",
			"en": "A function keeps calling itself. Check that it has a stop condition (if ...: return)."
		}
	]
};
//#endregion
//#region src/sandbox/errorHints.ts
var HINTS = error_hints_default.hints;
var FW = error_hints_default.fullwidth;
function dropDeviceIme(s) {
	return s.replace(/ \((?:日本語入力は )?Ctrl\+Space[^)]*\)/, "");
}
/** pat の '%' を「次の固定の文字まで何でも」として msg の書き出しと比べる (前方一致)。取り出した文字を返す */
function matchPattern(msg, pat) {
	const caps = [];
	let mi = 0;
	let pi = 0;
	while (pi < pat.length) {
		if (pat[pi] !== "%") {
			if (msg[mi] !== pat[pi]) return null;
			mi++;
			pi++;
			continue;
		}
		pi++;
		const next = pat.indexOf("%", pi);
		const lit = pat.slice(pi, next < 0 ? pat.length : next);
		let found;
		if (lit.length === 0) found = msg.length;
		else {
			found = msg.indexOf(lit, mi);
			if (found < 0) return null;
		}
		caps.push(msg.slice(mi, found));
		mi = found;
	}
	return caps;
}
/** 全角の文字を半角に直したもの。対象でなければ null */
function halfWidthOf(cp, prev) {
	if (cp === 12288) return " ";
	if (cp >= 65281 && cp <= 65374) return String.fromCharCode(cp - 65248);
	if (cp === 8220 || cp === 8221) return "\"";
	if (cp === 8216 || cp === 8217) return "'";
	if (cp === 12540 && !(prev >= 12352 && prev <= 12543)) return "-";
	return null;
}
/** 1 行から、文字列・コメントの外にある全角の文字を探す */
function findFullWidth(line) {
	let quote = "";
	let prev = 0;
	const chars = [...line];
	for (let i = 0; i < chars.length; i++) {
		const ch = chars[i];
		const cp = ch.codePointAt(0);
		if (quote) {
			if (ch === "\\") i++;
			else if (ch === quote) quote = "";
		} else if (ch === "#") break;
		else if (ch === "\"" || ch === "'") quote = ch;
		else {
			const half = halfWidthOf(cp, prev);
			if (half !== null) return {
				fw: ch,
				half
			};
		}
		prev = cp;
	}
	return null;
}
function fill(tpl, vals) {
	return tpl.replace(/\{(\d)\}/g, (m, k) => vals[k] ?? m);
}
/**
* Traceback の最後の行 ("NameError: name 'x' isn't defined" など) から解説を作る。
* srcLine: エラーのあったメインのコードの行 (わからなければ 0)。見つからなければ null
*/
function findErrorHint(lastLine, srcLine, code, lang) {
	const colon = lastLine.indexOf(":");
	const type = (colon >= 0 ? lastLine.slice(0, colon) : lastLine).trim();
	const msg = colon >= 0 ? lastLine.slice(colon + 1).trim() : "";
	if (!type || type.includes(" ")) return null;
	const en = lang === "en";
	const spaceWord = (half) => half === " " ? en ? FW.spaceEn : FW.spaceJa : half;
	if (type === "SyntaxError" || type === "IndentationError" || type === "NameError") {
		const lines = code.split("\n");
		for (let n = srcLine; n >= srcLine - 1 && n >= 1; n--) {
			const f = findFullWidth(lines[n - 1] ?? "");
			if (f) return dropDeviceIme(fill(en ? FW.en : FW.ja, {
				1: f.fw,
				2: spaceWord(f.half),
				3: String(n)
			}));
		}
	}
	if (type === "NameError") {
		const q1 = msg.indexOf("'");
		const q2 = msg.lastIndexOf("'");
		const f = q1 >= 0 && q2 > q1 ? findFullWidth(msg.slice(q1 + 1, q2)) : null;
		if (f) return dropDeviceIme(fill(en ? FW.noLineEn : FW.noLineJa, {
			1: f.fw,
			2: spaceWord(f.half)
		}));
	}
	for (const h of HINTS) {
		if (h.type !== type) continue;
		for (const pat of Array.isArray(h.msg) ? h.msg : [h.msg]) {
			const caps = matchPattern(msg, pat);
			if (!caps) continue;
			if (h.when1 && !h.when1.includes(caps[0] ?? "")) continue;
			return fill(en ? h.en : h.ja, {
				0: msg,
				1: caps[0] ?? "",
				2: caps[1] ?? "",
				3: caps[2] ?? ""
			});
		}
	}
	return null;
}
/** 出力の欄のエラーの文 (Traceback) から、メインのコードの行と最後の行を取り出す */
function parseTraceback(err) {
	const m = [...err.matchAll(/File "main\.py", line (\d+)/g)].pop();
	const lines = err.split("\n").map((s) => s.trimEnd()).filter((s) => s && !s.startsWith(" ") && !s.startsWith("Traceback"));
	return {
		line: m ? Number(m[1]) : null,
		last: lines.length ? lines[lines.length - 1] : null
	};
}
//#endregion
//#region src/sandbox/font.ts
/**
* 字のファイル (font12.bin.gz) を読む。gzip なら DecompressionStream で戻す (ブラウザ・Node のどちらでも動く)。
* 配信の途中で戻されて gzip でなくなっていても、そのまま読む
*/
async function loadFont(data) {
	const u8 = data instanceof Uint8Array ? data : new Uint8Array(data);
	if (u8[0] !== 31 || u8[1] !== 139) return parseFont(u8.slice().buffer);
	const stream = new Blob([u8.slice()]).stream().pipeThrough(new DecompressionStream("gzip"));
	return parseFont(await new Response(stream).arrayBuffer());
}
function parseFont(buf) {
	const u8 = new Uint8Array(buf);
	const dv = new DataView(buf);
	if (String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) !== "CBF1") throw new Error("bad font");
	const n = dv.getUint16(4, true);
	let p = 6;
	const ascii = u8.slice(p, p + 1235);
	p += 1235;
	const zen = /* @__PURE__ */ new Map();
	for (let i = 0; i < n; i++) zen.set(dv.getUint16(p + i * 2, true), i * 13);
	p += n * 2;
	const zenData = new Uint16Array(n * 13);
	for (let i = 0; i < n * 13; i++) zenData[i] = dv.getUint16(p + i * 2, true);
	return {
		ascii,
		zen,
		zenData
	};
}
/** 文字の幅 (実機と同じ: ASCII・半角カナは 6、ほかは 12) */
function charWidth(code) {
	return code >= 32 && code <= 126 || code >= 65377 && code <= 65439 ? 6 : 12;
}
/** 論理座標 → バッファの添字 */
function rotIndex(rot, x, y) {
	if (rot === 1) return x * 480 + (479 - y);
	if (rot === 3) return (319 - x) * 480 + y;
	return y * 480 + x;
}
/** 実際の座標 (液晶) → 論理座標 (タッチ) */
function rotToLogical(rot, px, py) {
	if (rot === 1) return {
		x: py,
		y: 479 - px
	};
	if (rot === 3) return {
		x: 319 - py,
		y: px
	};
	return {
		x: px,
		y: py
	};
}
/** Home のガジェットの窓 (cb_screen(2)。実機の HOME_GADGET_WIN と同じ位置・大きさ) */
var GADGET_WIN = {
	x: 240,
	y: 34,
	w: 240,
	h: 286
};
var Framebuffer = class {
	px = /* @__PURE__ */ new Uint16Array(153600);
	/** 前に送ってから描いたか */
	dirty = true;
	/** 描く向き (cb_screen の rotate。全画面だけ。通常画面の描画では 0 にしておく) */
	rot = 0;
	/** cb_screen(2) の窓に描く (座標の 0, 0 は窓の左上、窓の外には描かない)。向きは 0 だけ */
	gadget = false;
	/** 論理の幅・高さ (90 / 270 では 320 x 480、窓では 240 x 286) */
	get w() {
		return this.gadget ? GADGET_WIN.w : this.rot ? 320 : 480;
	}
	get h() {
		return this.gadget ? GADGET_WIN.h : this.rot ? 480 : 320;
	}
	/** 論理座標 → バッファの添字 (窓のずれと向きを入れる) */
	index(x, y) {
		return this.gadget ? (y + GADGET_WIN.y) * 480 + x + GADGET_WIN.x : rotIndex(this.rot, x, y);
	}
	setPixel(x, y, c) {
		if (x >= 0 && x < this.w && y >= 0 && y < this.h) {
			this.px[this.index(x, y)] = c;
			this.dirty = true;
		}
	}
	getPixel(x, y) {
		return x >= 0 && x < this.w && y >= 0 && y < this.h ? this.px[this.index(x, y)] : -1;
	}
	fillRect(x, y, w, h, c) {
		if (w <= 0 || h <= 0) return;
		const x0 = Math.max(0, x);
		const y0 = Math.max(0, y);
		const x1 = Math.min(this.w, x + w);
		const y1 = Math.min(this.h, y + h);
		if (x0 >= x1 || y0 >= y1) return;
		if (this.rot === 1) for (let xx = x0; xx < x1; xx++) this.px.fill(c, xx * 480 + (480 - y1), xx * 480 + (480 - y0));
		else if (this.rot === 3) for (let xx = x0; xx < x1; xx++) this.px.fill(c, (319 - xx) * 480 + y0, (319 - xx) * 480 + y1);
		else {
			const ox = this.gadget ? GADGET_WIN.x : 0, oy = this.gadget ? GADGET_WIN.y : 0;
			for (let yy = y0; yy < y1; yy++) this.px.fill(c, (yy + oy) * 480 + x0 + ox, (yy + oy) * 480 + x1 + ox);
		}
		this.dirty = true;
	}
	/** cb_roll: 物理の横の向きに絵を p ずらす (はみ出した分は反対側へ回り込む。実機の液晶のハードウェアスクロールと同じ) */
	rollCols(p) {
		const s = (p % 480 + 480) % 480;
		if (!s) return;
		const row = /* @__PURE__ */ new Uint16Array(480);
		for (let y = 0; y < 320; y++) {
			const o = y * 480;
			row.set(this.px.subarray(o, o + 480));
			this.px.set(row.subarray(480 - s), o);
			this.px.set(row.subarray(0, 480 - s), o + s);
		}
		this.dirty = true;
	}
	clear(c) {
		if (this.gadget) this.fillRect(0, 0, this.w, this.h, c);
		else this.px.fill(c);
		this.dirty = true;
	}
	drawRect(x, y, w, h, c) {
		this.fillRect(x, y, w, 1, c);
		this.fillRect(x, y + h - 1, w, 1, c);
		this.fillRect(x, y, 1, h, c);
		this.fillRect(x + w - 1, y, 1, h, c);
	}
	line(x0, y0, x1, y1, c) {
		const steep = Math.abs(y1 - y0) > Math.abs(x1 - x0);
		if (steep) [x0, y0, x1, y1] = [
			y0,
			x0,
			y1,
			x1
		];
		if (x0 > x1) [x0, x1, y0, y1] = [
			x1,
			x0,
			y1,
			y0
		];
		const dx = x1 - x0;
		const dy = Math.abs(y1 - y0);
		let err = Math.trunc(dx / 2);
		const ystep = y0 < y1 ? 1 : -1;
		let y = y0;
		const lim = 4 * Math.max(480, 320);
		for (let x = x0; x <= x1; x++) {
			if (x > lim) break;
			if (x >= -1920) {
				if (steep) this.setPixel(y, x, c);
				else this.setPixel(x, y, c);
			}
			err -= dy;
			if (err < 0) {
				y += ystep;
				err += dx;
			}
		}
	}
	circle(x0, y0, r, c) {
		let f = 1 - r;
		let ddx = 1;
		let ddy = -2 * r;
		let x = 0;
		let y = r;
		this.setPixel(x0, y0 + r, c);
		this.setPixel(x0, y0 - r, c);
		this.setPixel(x0 + r, y0, c);
		this.setPixel(x0 - r, y0, c);
		while (x < y) {
			if (f >= 0) {
				y--;
				ddy += 2;
				f += ddy;
			}
			x++;
			ddx += 2;
			f += ddx;
			for (const [a, b] of [[x, y], [y, x]]) {
				this.setPixel(x0 + a, y0 + b, c);
				this.setPixel(x0 - a, y0 + b, c);
				this.setPixel(x0 + a, y0 - b, c);
				this.setPixel(x0 - a, y0 - b, c);
			}
		}
	}
	fillCircle(x0, y0, r, c) {
		this.fillRect(x0, y0 - r, 1, 2 * r + 1, c);
		let f = 1 - r;
		let ddx = 1;
		let ddy = -2 * r;
		let x = 0;
		let y = r;
		let px = x;
		let py = y;
		while (x < y) {
			if (f >= 0) {
				y--;
				ddy += 2;
				f += ddy;
			}
			x++;
			ddx += 2;
			f += ddx;
			if (x < y + 1) {
				this.fillRect(x0 + x, y0 - y, 1, 2 * y + 1, c);
				this.fillRect(x0 - x, y0 - y, 1, 2 * y + 1, c);
			}
			if (y !== py) {
				this.fillRect(x0 + py, y0 - px, 1, 2 * px + 1, c);
				this.fillRect(x0 - py, y0 - px, 1, 2 * px + 1, c);
				py = y;
			}
			px = x;
		}
	}
	triangle(x0, y0, x1, y1, x2, y2, c) {
		this.line(x0, y0, x1, y1, c);
		this.line(x1, y1, x2, y2, c);
		this.line(x2, y2, x0, y0, c);
	}
	/** 塗った三角 (Adafruit GFX の fillTriangle と同じ描き方: 上から 1 行ずつ横線で塗る) */
	fillTriangle(x0, y0, x1, y1, x2, y2, c) {
		if (y0 > y1) [y0, y1, x0, x1] = [
			y1,
			y0,
			x1,
			x0
		];
		if (y1 > y2) [y1, y2, x1, x2] = [
			y2,
			y1,
			x2,
			x1
		];
		if (y0 > y1) [y0, y1, x0, x1] = [
			y1,
			y0,
			x1,
			x0
		];
		const hline = (a, b, y) => {
			if (a > b) [a, b] = [b, a];
			this.fillRect(a, y, b - a + 1, 1, c);
		};
		if (y0 === y2) {
			hline(Math.min(x0, x1, x2), Math.max(x0, x1, x2), y0);
			return;
		}
		const dx01 = x1 - x0, dy01 = y1 - y0, dx02 = x2 - x0, dy02 = y2 - y0, dx12 = x2 - x1, dy12 = y2 - y1;
		let sa = 0;
		let sb = 0;
		const last = y1 === y2 ? y1 : y1 - 1;
		let y = y0;
		for (; y <= last; y++) {
			hline(x0 + Math.trunc(sa / dy01), x0 + Math.trunc(sb / dy02), y);
			sa += dx01;
			sb += dx02;
		}
		sa = dx12 * (y - y1);
		sb = dx02 * (y - y0);
		for (; y <= y2; y++) {
			hline(x1 + Math.trunc(sa / dy12), x0 + Math.trunc(sb / dy02), y);
			sa += dx12;
			sb += dx02;
		}
	}
	/** 字を描く (size 倍、bg があれば字の枠を塗る)。改行で x に戻る */
	text(font, x, y, s, color, size, bg) {
		let cx = x;
		let cy = y;
		for (const ch of s) {
			if (ch === "\n") {
				cx = x;
				cy += 13 * size;
				continue;
			}
			const code = ch.codePointAt(0) ?? 63;
			const adv = charWidth(code) * size;
			if (bg !== null) this.fillRect(cx, cy, adv, 13 * size, bg);
			if (code >= 32 && code <= 126) {
				const base = (code - 32) * 13;
				for (let ry = 0; ry < 13; ry++) {
					const bits = font.ascii[base + ry];
					if (!bits) continue;
					for (let rx = 0; rx < 6; rx++) if (bits & 128 >> rx) this.fillRect(cx + rx * size, cy + ry * size, size, size, color);
				}
			} else if (charWidth(code) === 12) {
				const base = font.zen.get(code) ?? font.zen.get(9633);
				if (base !== void 0) for (let ry = 0; ry < 13; ry++) {
					const bits = font.zenData[base + ry];
					if (!bits) continue;
					for (let rx = 0; rx < 12; rx++) if (bits & 32768 >> rx) this.fillRect(cx + rx * size, cy + ry * size, size, size, color);
				}
			}
			cx += adv;
		}
	}
	/** 絵 (幅 w、透明は TRANSPARENT) を (x, y) に描く */
	blit(img, w, h, x, y) {
		const x0 = Math.max(0, x);
		const y0 = Math.max(0, y);
		const x1 = Math.min(this.w, x + w);
		const y1 = Math.min(this.h, y + h);
		if (x0 >= x1 || y0 >= y1) return;
		const rot = this.rot;
		const ox = this.gadget ? GADGET_WIN.x : 0, oy = this.gadget ? GADGET_WIN.y : 0;
		for (let yy = y0; yy < y1; yy++) {
			const row = (yy - y) * w - x;
			const out = (yy + oy) * 480 + ox;
			for (let xx = x0; xx < x1; xx++) {
				const v = img[row + xx];
				if (v !== -1) this.px[rot ? rotIndex(rot, xx, yy) : out + xx] = v;
			}
		}
		this.dirty = true;
	}
	/** RGBA に変える (canvas の ImageData へ) */
	toRGBA(out) {
		pixelsToRGBA(this.px, out);
	}
};
/** RGB565 の並びを RGBA (1 点 4 バイト) にする */
function pixelsToRGBA(px, out) {
	for (let i = 0, o = 0; i < px.length; i++, o += 4) {
		const c = px[i];
		out[o] = R5[c >> 11];
		out[o + 1] = G6[c >> 5 & 63];
		out[o + 2] = R5[c & 31];
		out[o + 3] = 255;
	}
}
var R5 = Uint8Array.from({ length: 32 }, (_, i) => Math.floor(i * 255 / 31));
var G6 = Uint8Array.from({ length: 64 }, (_, i) => Math.floor(i * 255 / 63));
/** CBS (実機の cb_sprite の形) を読む。形が違えば ValueError の文を throw */
function decodeCbs(b) {
	if (b.length < 8 || b[0] !== 67 || b[1] !== 83) throw new Error("not sprite data");
	let fmt;
	let w;
	let h;
	let n;
	let head;
	if (b[2] === 1) [fmt, w, h, n, head] = [
		b[3],
		b[4],
		b[5],
		b[6],
		8
	];
	else [fmt, w, h, n, head] = [
		b[3],
		b[4] | b[5] << 8,
		b[6] | b[7] << 8,
		b[8],
		12
	];
	if (!w || !h || !n) throw new Error("bad sprite size");
	const frames = [];
	if (fmt === 16) {
		let p = head;
		for (let f = 0; f < n; f++) {
			const img = new Int32Array(w * h);
			for (let i = 0; i < w * h; i++, p += 2) {
				const c = b[p] | b[p + 1] << 8;
				img[i] = c === 63519 ? -1 : c;
			}
			frames.push(img);
		}
		if (p > b.length) throw new Error("sprite data too short");
		return {
			w,
			h,
			frames
		};
	}
	if (fmt !== 4 && fmt !== 8) throw new Error("bad sprite format");
	const ncol = fmt === 4 ? 16 : 256;
	const pal = [];
	for (let i = 0; i < ncol; i++) pal.push(b[head + i * 2] | b[head + i * 2 + 1] << 8);
	let p = head + ncol * 2;
	const rb = fmt === 4 ? w + 1 >> 1 : w;
	if (p + rb * h * n > b.length) throw new Error("sprite data too short");
	for (let f = 0; f < n; f++) {
		const img = new Int32Array(w * h);
		for (let y = 0; y < h; y++) {
			for (let x = 0; x < w; x++) {
				let v = fmt === 4 ? b[p + (x >> 1)] : b[p + x];
				if (fmt === 4) v = x & 1 ? v & 15 : v >> 4;
				img[y * w + x] = v ? pal[v] : -1;
			}
			p += rb;
		}
		frames.push(img);
	}
	return {
		w,
		h,
		frames
	};
}
/** コマ frame を反転・2 倍した絵 (flags 8 = SP_WHITE: 透明でない所を白に) */
function spriteImage(s, frame, flags) {
	const n = s.frames.length;
	const src = s.frames[(frame % n + n) % n];
	const k = flags & 4 ? 2 : 1;
	const w = s.w * k;
	const h = s.h * k;
	const img = new Int32Array(w * h);
	for (let y = 0; y < h; y++) {
		let sy = Math.floor(y / k);
		if (flags & 2) sy = s.h - 1 - sy;
		for (let x = 0; x < w; x++) {
			let sx = Math.floor(x / k);
			if (flags & 1) sx = s.w - 1 - sx;
			const v = src[sy * s.w + sx];
			img[y * w + x] = flags & 8 && v !== -1 ? 65535 : v;
		}
	}
	return {
		img,
		w,
		h
	};
}
/** 回転・拡大した絵 (中心 (cx, cy) に置く)。最近傍で、外は透明 */
function rotatedImage(src, angleDeg, scale) {
	const a = Math.round(angleDeg) * Math.PI / 180;
	const cos = Math.cos(a);
	const sin = Math.sin(a);
	const sw = src.w * scale;
	const sh = src.h * scale;
	const w = Math.max(1, Math.ceil(Math.abs(sw * cos) + Math.abs(sh * sin)));
	const h = Math.max(1, Math.ceil(Math.abs(sw * sin) + Math.abs(sh * cos)));
	const img = new Int32Array(w * h).fill(-1);
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const dx = x + .5 - w / 2;
		const dy = y + .5 - h / 2;
		const ux = (dx * cos + dy * sin) / scale + src.w / 2;
		const uy = (-dx * sin + dy * cos) / scale + src.h / 2;
		const ix = Math.floor(ux);
		const iy = Math.floor(uy);
		if (ix >= 0 && iy >= 0 && ix < src.w && iy < src.h) img[y * w + x] = src.img[iy * src.w + ix];
	}
	return {
		img,
		w,
		h
	};
}
//#endregion
//#region ../Arduino/CircuitBoy/py_modules/cb_gadget.py?raw
var cb_gadget_default = "# cb_gadget: Home のガジェットの窓 (cb_screen(2)、240 x 286) の見た目の部品\n# カード・大きな数字・小さなグラフ・状態の行を、cb_* の描画の組み合わせで描く。\n# 本体のフラッシュに入っていて、SD に置かなくても import できる (正はこのファイル。tools/make_py_modules.py で\n# py_modules_data.h を作り直す。CB Sandbox は website/src/sandbox/engine.ts が /lib に置く)\n#\n#   import cb_gadget\n#   cb_screen(2)\n#   while True:\n#       cb_gadget.card(\"室温\", \"24.5\", \"°C\", note=\"Grove (A/D)\")\n#       cb_gadget.status(\"センサー OK\")\n#       cb_flip()\n#       cb_frame(1)\n\nW = 240\nH = 286  # GADGET_H (2026-12-09 に 264 から。右下の 24 x 20 には [ガジェット切替] が重なる)\n\n# 色 (RGB565)。書き換えてよい (gadget.ACCENT = C_ORANGE など)\nBG = 0x0842       # 窓の地\nCARD = 0x18E3     # カードの面\nLINE = 0x39E7     # 枠・区切り\nTEXT = 0xFFFF     # 文字\nSUB = 0xA514      # 小さい文字\nACCENT = 0x05FF   # 値 (水色)\nOK = 0x07E0       # 状態の点 (よい)\nNG = 0xF800       # 状態の点 (よくない)\n\n_g = {}\n\n\ndef init(g=None):\n  # 本体の cb_* と色の定数をこのモジュールで使えるようにする (モジュールからは cb_* が見えないため)。\n  # import したときに __main__ (プログラムのグローバル) から自動で取るので、ふつうは呼ばなくてよい\n  if g is None:\n    import __main__\n    g = {}\n    for k in dir(__main__):\n      g[k] = getattr(__main__, k)\n  for k in g:\n    if k[:3] == 'cb_' or k[:2] == 'C_' or k in ('GADGET_W', 'GADGET_H'):\n      _g[k] = g[k]\n  globals().update(_g)\n\n\ninit()\n\n\ndef text_w(s, size=1):\n  # cb_text で描いたときの幅 (半角 6 ドット・全角 12 ドット × size)\n  n = 0\n  for ch in str(s):\n    n += 6 if ord(ch) < 0x80 else 12\n  return n * size\n\n\ndef _round_box(x, y, w, h, fill, line):\n  # 角を 1 ドット落とした四角\n  cb_fill_rect(x + 1, y, w - 2, h, fill)\n  cb_fill_rect(x, y + 1, w, h - 2, fill)\n  cb_draw_line(x + 2, y, x + w - 3, y, line)\n  cb_draw_line(x + 2, y + h - 1, x + w - 3, y + h - 1, line)\n  cb_draw_line(x, y + 2, x, y + h - 3, line)\n  cb_draw_line(x + w - 1, y + 2, x + w - 1, y + h - 3, line)\n  cb_draw_pixel(x + 1, y + 1, line)\n  cb_draw_pixel(x + w - 2, y + 1, line)\n  cb_draw_pixel(x + 1, y + h - 2, line)\n  cb_draw_pixel(x + w - 2, y + h - 2, line)\n\n\ndef card(title, value, unit='', note='', color=None, y=8, h=None):\n  # 題名・大きな値・単位・下の説明のカード。h を省くと窓の下の状態の行の上まで\n  if color is None:\n    color = ACCENT\n  if h is None:\n    h = H - 8 - y - 26\n  cb_fill_rect(0, y - 8 if y >= 8 else 0, W, h + 16, BG)\n  _round_box(8, y, W - 16, h, CARD, LINE)\n  cb_text(18, y + 10, str(title), SUB)\n  v = str(value)\n  u = str(unit)\n  # 値が入る大きさを選ぶ (5 → 4 → 3 → 2 倍)\n  size = 5\n  while size > 2 and text_w(v, size) + (text_w(u, 2) + 4 if u else 0) > W - 40:\n    size -= 1\n  vw = text_w(v, size)\n  uw = text_w(u, 2) + 4 if u else 0\n  x = (W - vw - uw) // 2\n  vy = y + (h - 13 * size) // 2\n  cb_text(x, vy, v, color, size)\n  if u:\n    cb_text(x + vw + 4, vy + 13 * size - 26, u, SUB, 2)\n  if note:\n    cb_text(18, y + h - 22, str(note), SUB)\n\n\ndef big(x, y, text, color=None, size=4):\n  # 大きな文字 (時計・温度など)。x が None なら真ん中\n  if color is None:\n    color = TEXT\n  t = str(text)\n  if x is None:\n    x = (W - text_w(t, size)) // 2\n  cb_text(x, y, t, color, size)\n\n\ndef spark(x, y, w, h, values, color=None):\n  # 小さな線のグラフ (最近の値の並び)。いちばん小さい値を下、大きい値を上にする\n  if color is None:\n    color = ACCENT\n  cb_fill_rect(x, y, w, h, CARD)\n  cb_draw_rect(x, y, w, h, LINE)\n  n = len(values)\n  if n < 2:\n    return\n  lo = min(values)\n  hi = max(values)\n  span = (hi - lo) or 1\n  px = None\n  py = None\n  for i in range(n):\n    xx = x + 2 + (w - 5) * i // (n - 1)\n    yy = y + h - 3 - int((values[i] - lo) * (h - 6) / span)\n    if px is not None:\n      cb_draw_line(px, py, xx, yy, color)\n    px = xx\n    py = yy\n\n\ndef status(text, ok=True):\n  # 窓のいちばん下の状態の行 (点と文字)\n  y = H - 20\n  cb_fill_rect(0, y - 2, W, 22, BG)\n  cb_draw_line(0, y - 2, W - 1, y - 2, LINE)\n  cb_fill_circle(12, y + 8, 4, OK if ok else NG)\n  cb_text(22, y + 2, str(text), SUB)\n";
//#endregion
//#region src/sandbox/codec.ts
/**
* float だと分かる数 (3.0 を int の 3 と分けたいときだけ使う。cb_save / cb_load)。
* decodeValues は keepFloat を付けたときだけ作り、encodeValue は整数の値でも float ('d') で返す
*/
var PyFloat = class {
	value;
	constructor(value) {
		this.value = value;
	}
};
/** 戻り値だけに使う: Python のヒープの外に置く bytes (cb_asset。実機もフラッシュの bytes を返しヒープを使わない) */
var ExternalBytes = class {
	data;
	constructor(data) {
		this.data = data;
	}
};
var decoder = new TextDecoder();
var encoder$1 = new TextEncoder();
/** u8[start, end) を並べた値の列に戻す (keepFloat: float を PyFloat にする) */
function decodeValues(u8, start, end, keepFloat = false) {
	const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
	let p = start;
	const one = () => {
		const tag = u8[p++];
		switch (tag) {
			case 78: return null;
			case 84: return true;
			case 70: return false;
			case 105: {
				const v = dv.getInt32(p, true);
				p += 4;
				return v;
			}
			case 100: {
				const v = dv.getFloat64(p, true);
				p += 8;
				return keepFloat ? new PyFloat(v) : v;
			}
			case 115:
			case 98: {
				const n = dv.getUint32(p, true);
				p += 4;
				const bytes = u8.slice(p, p + n);
				p += n;
				return tag === 115 ? decoder.decode(bytes) : bytes;
			}
			case 108:
			case 116: {
				const n = dv.getUint32(p, true);
				p += 4;
				const a = [];
				for (let i = 0; i < n; i++) a.push(one());
				return a;
			}
			default: throw new Error("bad tag " + tag);
		}
	};
	const out = [];
	while (p < end) out.push(one());
	return out;
}
/** 値 1 つを並べる (undefined は None) */
function encodeValue(v) {
	const parts = [];
	const u32 = (n) => {
		const b = /* @__PURE__ */ new Uint8Array(4);
		new DataView(b.buffer).setUint32(0, n, true);
		return b;
	};
	const put = (x) => {
		if (x === null || x === void 0) parts.push(Uint8Array.of(78));
		else if (x === true) parts.push(Uint8Array.of(84));
		else if (x === false) parts.push(Uint8Array.of(70));
		else if (typeof x === "number") {
			if (Number.isInteger(x) && x >= -2147483648 && x <= 2147483647) {
				const b = /* @__PURE__ */ new Uint8Array(5);
				b[0] = 105;
				new DataView(b.buffer).setInt32(1, x, true);
				parts.push(b);
			} else {
				const b = /* @__PURE__ */ new Uint8Array(9);
				b[0] = 100;
				new DataView(b.buffer).setFloat64(1, x, true);
				parts.push(b);
			}
		} else if (typeof x === "string") {
			const s = encoder$1.encode(x);
			parts.push(Uint8Array.of(115), u32(s.length), s);
		} else if (x instanceof Uint8Array) parts.push(Uint8Array.of(98), u32(x.length), x);
		else if (x instanceof PyFloat) {
			const b = /* @__PURE__ */ new Uint8Array(9);
			b[0] = 100;
			new DataView(b.buffer).setFloat64(1, x.value, true);
			parts.push(b);
		} else if (x instanceof ExternalBytes) parts.push(Uint8Array.of(88), u32(x.data.length), x.data);
		else {
			parts.push(Uint8Array.of(108), u32(x.length));
			x.forEach(put);
		}
	};
	put(v);
	const len = parts.reduce((a, b) => a + b.length, 0);
	const out = new Uint8Array(len);
	let o = 0;
	for (const b of parts) {
		out.set(b, o);
		o += b.length;
	}
	return out;
}
/** Python に投げる例外 (JS の handler が throw する) */
var PyError = class extends Error {
	pyType;
	constructor(pyType, message) {
		super(message);
		this.pyType = pyType;
	}
};
/** 例外を C に返す形 ('E' + 種類 + '\n' + 文) */
function encodeError(e) {
	const type = e instanceof PyError ? e.pyType : "RuntimeError";
	const msg = e instanceof Error ? e.message : String(e);
	return encoder$1.encode("E" + type + "\n" + msg);
}
//#endregion
//#region src/sandbox/saveData.ts
var SAVE_MAX_BYTES = 4096;
var encoder = new TextEncoder();
var byteLength = (s) => encoder.encode(s).length;
/** MicroPython の json.dumps に寄せた float の書き方 (単精度なので 8 桁。整数の値は 3.0) */
function formatFloat(v) {
	const s = String(Number.parseFloat(v.toPrecision(8)));
	return /[.eE]/.test(s) || !Number.isFinite(v) ? s : s + ".0";
}
/** 保存の並び → save.json の中身 (MicroPython の json.dumps と同じ区切り ", " / ": ") */
function toSaveJson(entries) {
	const v = (e) => typeof e.value === "number" ? e.float ? formatFloat(e.value) : String(Math.trunc(e.value)) : JSON.stringify(e.value);
	return "{" + entries.map((e) => JSON.stringify(e.key) + ": " + v(e)).join(", ") + "}";
}
/**
* save.json の中身 → 保存の並び。実機と同じく、壊れている・辞書でないときは空。
* 値が int・float・str・bool でないもの (配列など) は実機では読めるが cb_save では書けないので、ここでは捨てる
*/
function parseSaveJson(text) {
	if (!text) return [];
	const floats = /* @__PURE__ */ new Set();
	let obj;
	try {
		obj = JSON.parse(text, function(key, value, ctx) {
			if (this !== null && typeof this === "object" && typeof value === "number" && ctx?.source && /[.eE]/.test(ctx.source)) floats.add(key);
			return value;
		});
	} catch {
		return [];
	}
	if (obj === null || typeof obj !== "object" || Array.isArray(obj)) return [];
	const out = [];
	for (const [key, value] of Object.entries(obj)) if (typeof value === "number") out.push({
		key,
		value,
		float: floats.has(key) || !Number.isInteger(value)
	});
	else if (typeof value === "string" || typeof value === "boolean") out.push({
		key,
		value,
		float: false
	});
	return out;
}
/** 値を 1 つ入れる (同じキーは置き換え)。新しい並びを返す */
function putEntry(entries, e) {
	const i = entries.findIndex((x) => x.key === e.key);
	if (i < 0) return [...entries, e];
	const next = entries.slice();
	next[i] = e;
	return next;
}
var INT_CONSTANTS = {
	C_BLACK: 0,
	C_WHITE: 65535,
	C_RED: 63488,
	C_GREEN: 2016,
	C_BLUE: 31,
	C_CYAN: 2047,
	C_MAGENTA: 63519,
	C_YELLOW: 65504,
	C_ORANGE: 64800,
	C_PURPLE: 30735,
	C_LGREY: 50712,
	C_LIGHTGREY: 50712,
	C_GRAY: 31727,
	C_GREY: 31727,
	C_DGREY: 14823,
	C_DARKGREY: 14823,
	C_BG: 2114,
	C_NAVY: 16,
	C_DBLUE: 272,
	C_DARKBLUE: 272,
	C_DARKGREEN: 992,
	COLOR_BLACK: 0,
	COLOR_WHITE: 65535,
	COLOR_RED: 63488,
	COLOR_GREEN: 2016,
	COLOR_BLUE: 31,
	COLOR_CYAN: 2047,
	COLOR_MAGENTA: 63519,
	COLOR_YELLOW: 65504,
	COLOR_ORANGE: 64800,
	COLOR_DARKBLUE: 272,
	COLOR_LIGHTGREY: 50712,
	TOUCH_DOWN: 1,
	TOUCH_UP: 2,
	SWIPE_LEFT: 3,
	SWIPE_RIGHT: 4,
	SWIPE_UP: 5,
	SWIPE_DOWN: 6,
	SP_FLIP_X: 1,
	SP_FLIP_Y: 2,
	SP_X2: 4,
	SP_WHITE: 8,
	GADGET_W: 240,
	GADGET_H: 286
};
var STR_CONSTANTS = {
	K_UP: "",
	K_DOWN: "",
	K_LEFT: "",
	K_RIGHT: "",
	K_ESC: "\x1B",
	K_ENTER: "\r",
	K_SPACE: " ",
	B_UP: "",
	B_DOWN: "",
	B_LEFT: "",
	B_RIGHT: "",
	B_A: "x",
	B_B: "z",
	B_START: "\r",
	B_SELECT: "\x1B"
};
/** JS 側で待つ (Python を止めて画面の入力などを待つ) 関数。_cb.acall で呼ぶ */
var ASYNC_FUNCTIONS = /* @__PURE__ */ new Set([
	"cb_input",
	"cb_flip",
	"cb_asset",
	"cb_frame",
	"cb_play_wav",
	"cb_play_midi",
	"cb_sound"
]);
/** 4 番目の引数 (text) を str() にして渡す関数 */
var TEXT_ARG_FUNCTIONS = /* @__PURE__ */ new Set(["cb_text", "cb_set_text"]);
/** キーワード引数を受け付ける関数 (実機の MP_DEFINE_CONST_FUN_OBJ_KW) */
var KW_FUNCTIONS = /* @__PURE__ */ new Set(["cb_http_server"]);
var KW_SOUND_WRAPPERS = [
	[
		"cb_play_wav",
		"path=None, background=True, loop=False, gain=1.0, start=0",
		"path, background, loop, gain, start"
	],
	[
		"cb_play_midi",
		"path=None, loop=False",
		"path, loop"
	],
	[
		"cb_sound_play",
		"id, gain=1.0, pan=0, loop=False",
		"id, gain, pan, loop"
	]
];
function pyStr(s) {
	return "'" + [...s].map((ch) => {
		const c = ch.codePointAt(0) ?? 0;
		return c < 32 || c === 39 || c === 92 ? "\\x" + c.toString(16).padStart(2, "0") : ch;
	}).join("") + "'";
}
/** __main__ で最初に動かす Python (cb_* の名前の一覧を受け取る) */
function makePrelude(functionNames) {
	const lines = ["import _cb"];
	for (const name of functionNames) {
		const flags = (ASYNC_FUNCTIONS.has(name) ? 1 : 0) | (TEXT_ARG_FUNCTIONS.has(name) ? 2 : 0) | (KW_FUNCTIONS.has(name) ? 4 : 0);
		lines.push(`${name} = _cb.fn(${pyStr(name)}, ${flags})`);
	}
	if (functionNames.includes("cb_screen")) lines.push("def _cb_kw(f):", "  def cb_screen(mode=1, color=0, rotate=0):", "    return f(mode, color, rotate)", "  return cb_screen", "cb_screen = _cb_kw(cb_screen)", "del _cb_kw");
	if (functionNames.includes("cb_camera")) lines.push("def _cb_kw(f):", "  def cb_camera(x=None, y=None, roll=True):", "    return f(x, y, roll)", "  return cb_camera", "cb_camera = _cb_kw(cb_camera)", "del _cb_kw");
	for (const [name, params, args] of KW_SOUND_WRAPPERS) {
		if (!functionNames.includes(name)) continue;
		lines.push("def _cb_kw(f):", `  def ${name}(${params}):`, `    return f(${args})`, `  return ${name}`, `${name} = _cb_kw(${name})`, "del _cb_kw");
	}
	if (functionNames.includes("cb_sprite") && functionNames.includes("cb_tilemap")) lines.push("def _cb_kw(fs, ft):", "  def _read(path):", "    with open(path, 'rb') as fh:", "      d = fh.read()", "    if len(d) > 65536:", "      raise OSError(\"file too large (64KB max): '%s'\" % path)", "    return d", "  def cb_sprite(id, data):", "    return fs(id, _read(data) if isinstance(data, str) else data)", "  def cb_tilemap(id, data, tiles_or_cols, rows=None):", "    if rows is None:", "      return ft(id, data, tiles_or_cols)", "    return ft(id, _read(data) if isinstance(data, str) else data, tiles_or_cols, rows)", "  return cb_sprite, cb_tilemap", "cb_sprite, cb_tilemap = _cb_kw(cb_sprite, cb_tilemap)", "del _cb_kw");
	for (const [k, v] of Object.entries(INT_CONSTANTS)) lines.push(`${k} = ${v}`);
	for (const [k, v] of Object.entries(STR_CONSTANTS)) lines.push(`${k} = ${pyStr(v)}`);
	lines.push("del _cb");
	return lines.join("\n") + "\n";
}
var NOTE_FREQS = [
	[
		33,
		35,
		37,
		39,
		41,
		44,
		46,
		49,
		52,
		55,
		58,
		62
	],
	[
		65,
		69,
		73,
		78,
		82,
		87,
		92,
		98,
		104,
		110,
		117,
		123
	],
	[
		131,
		139,
		147,
		156,
		165,
		175,
		185,
		196,
		208,
		220,
		233,
		247
	],
	[
		262,
		277,
		294,
		311,
		330,
		349,
		370,
		392,
		415,
		440,
		466,
		494
	],
	[
		523,
		554,
		587,
		622,
		659,
		698,
		740,
		784,
		831,
		880,
		932,
		988
	],
	[
		1047,
		1109,
		1175,
		1245,
		1319,
		1397,
		1480,
		1568,
		1661,
		1760,
		1865,
		1976
	],
	[
		2093,
		2217,
		2349,
		2489,
		2637,
		2794,
		2960,
		3136,
		3322,
		3520,
		3729,
		3951
	],
	[
		4186,
		4435,
		4699,
		4978,
		5274,
		5588,
		5920,
		6272,
		6645,
		7040,
		7459,
		7902
	]
];
var NOTE_INDEX = {
	C: 0,
	D: 2,
	E: 4,
	F: 5,
	G: 7,
	A: 9,
	B: 11
};
var NOTE_NAMES = [
	"C",
	"C#",
	"D",
	"D#",
	"E",
	"F",
	"F#",
	"G",
	"G#",
	"A",
	"A#",
	"B"
];
function parseMml(mml) {
	const notes = [];
	const rests = [];
	const ignored = /* @__PURE__ */ new Set();
	const truncated = mml.length > 511;
	const s = mml.slice(0, 511).toUpperCase();
	let tempo = 120, octave = 4, defLen = 4, t = 0, i = 0;
	const num = () => {
		let v = 0;
		while (i < s.length && s[i] >= "0" && s[i] <= "9") v = v * 10 + Number(s[i++]);
		return v;
	};
	while (i < s.length) {
		const start = i;
		const c = s[i++];
		if (" 	\r\n|".includes(c)) continue;
		if (c === "T") {
			const v = num();
			if (v >= 32 && v <= 255) tempo = v;
			continue;
		}
		if (c === "O") {
			const v = num();
			if (v >= 1 && v <= 8) octave = v;
			continue;
		}
		if (c === ">") {
			if (octave < 8) octave++;
			continue;
		}
		if (c === "<") {
			if (octave > 1) octave--;
			continue;
		}
		if (c === "L") {
			const v = num();
			if (v >= 1 && v <= 64) defLen = v;
			continue;
		}
		const isRest = c === "R";
		if (!isRest && !(c in NOTE_INDEX)) {
			ignored.add(mml[start]);
			continue;
		}
		let note = isRest ? 0 : NOTE_INDEX[c];
		if (!isRest && i < s.length) {
			if (s[i] === "+" || s[i] === "#") {
				note++;
				i++;
			} else if (s[i] === "-") {
				note--;
				i++;
			}
		}
		let len = num();
		if (len <= 0 || len > 64) len = defLen;
		let noteMs = Math.floor(Math.floor(24e4 / tempo) / len);
		while (i < s.length && s[i] === ".") {
			noteMs += Math.floor(noteMs / 2);
			i++;
		}
		if (isRest) rests.push({
			startMs: t,
			lengthMs: noteMs,
			src: [start, i]
		});
		else {
			let oct = octave;
			if (note < 0) {
				note += 12;
				if (oct > 1) oct--;
			} else if (note >= 12) {
				note -= 12;
				if (oct < 8) oct++;
			}
			let gap = noteMs > 50 ? Math.floor(noteMs / 8) : 5;
			if (gap > 25) gap = 25;
			notes.push({
				freq: NOTE_FREQS[oct - 1][note],
				pitch: (oct - 1) * 12 + note,
				name: `${NOTE_NAMES[note]}${oct}`,
				startMs: t,
				gateMs: noteMs > gap ? noteMs - gap : noteMs,
				lengthMs: noteMs,
				src: [start, i]
			});
		}
		t += noteMs;
	}
	return {
		notes,
		rests,
		totalMs: t,
		ignored: [...ignored],
		truncated
	};
}
//#endregion
//#region src/sandbox/sfxData.ts
var T = (ms, f) => [
	ms,
	f,
	f,
	100,
	100,
	0,
	0,
	0
];
var R = (ms) => [
	ms,
	0,
	0,
	0,
	0,
	0,
	0,
	0
];
var SHUF = (gap) => [[
	10,
	4500,
	3e3,
	90,
	30,
	2,
	0,
	0
], R(gap)];
var DICE = (gap) => [[
	6,
	4200,
	3500,
	100,
	40,
	2,
	0,
	0
], R(gap)];
var SFX = {
	coin: [T(50, 1976), [
		250,
		2637,
		2637,
		90,
		0,
		0,
		0,
		0
	]],
	jump: [[
		150,
		500,
		1500,
		100,
		60,
		1,
		0,
		0
	]],
	shoot: [[
		80,
		1500,
		600,
		100,
		30,
		1,
		0,
		0
	]],
	laser: [[
		250,
		2500,
		400,
		100,
		40,
		1,
		15,
		40
	]],
	hit: [[
		60,
		2e3,
		1e3,
		100,
		0,
		2,
		0,
		0
	]],
	explode: [[
		600,
		2500,
		300,
		100,
		0,
		3,
		0,
		0
	]],
	powerup: [
		T(50, 1047),
		T(50, 1319),
		T(50, 1568),
		T(50, 2093),
		T(50, 1319),
		T(50, 1568),
		T(50, 2093),
		[
			200,
			2637,
			2637,
			100,
			0,
			0,
			3,
			25
		]
	],
	select: [T(20, 2e3)],
	cancel: [
		T(70, 1200),
		R(10),
		[
			110,
			800,
			800,
			100,
			0,
			0,
			0,
			0
		]
	],
	ok: [
		T(60, 1e3),
		R(10),
		[
			120,
			1500,
			1500,
			100,
			0,
			0,
			0,
			0
		]
	],
	error: [
		T(120, 400),
		R(60),
		[
			180,
			400,
			400,
			100,
			0,
			0,
			0,
			0
		]
	],
	gameover: [
		T(200, 784),
		T(200, 698),
		T(200, 659),
		[
			450,
			587,
			587,
			100,
			0,
			0,
			4,
			6
		]
	],
	warning: [
		T(130, 1e3),
		T(130, 1300),
		T(130, 1e3),
		T(130, 1300),
		T(130, 1e3),
		T(130, 1300)
	],
	alarm: [
		[
			400,
			800,
			2500,
			100,
			100,
			0,
			0,
			0
		],
		[
			400,
			2500,
			800,
			100,
			100,
			0,
			0,
			0
		],
		[
			400,
			800,
			2500,
			100,
			100,
			0,
			0,
			0
		],
		[
			400,
			2500,
			800,
			100,
			100,
			0,
			0,
			0
		]
	],
	card_flip: [
		[
			15,
			5e3,
			4e3,
			100,
			60,
			2,
			0,
			0
		],
		R(10),
		[
			25,
			3500,
			2500,
			70,
			0,
			2,
			0,
			0
		]
	],
	card_deal: [[
		80,
		5e3,
		1500,
		80,
		0,
		3,
		0,
		0
	]],
	card_shuffle: [
		...SHUF(30),
		...SHUF(22),
		...SHUF(45),
		...SHUF(18),
		...SHUF(35),
		...SHUF(25),
		...SHUF(50),
		...SHUF(20),
		...SHUF(40),
		...SHUF(28)
	],
	chip: [
		[
			6,
			4e3,
			4e3,
			100,
			0,
			2,
			0,
			0
		],
		R(60),
		[
			6,
			4200,
			4200,
			80,
			0,
			2,
			0,
			0
		]
	],
	dice: [
		...DICE(35),
		...DICE(40),
		...DICE(50),
		...DICE(60),
		...DICE(80),
		...DICE(110),
		...DICE(150),
		[
			25,
			3800,
			2500,
			100,
			0,
			2,
			0,
			0
		]
	],
	win: [
		T(80, 1047),
		T(80, 1319),
		T(80, 1568),
		T(80, 2093),
		R(40),
		[
			500,
			2093,
			2093,
			100,
			0,
			0,
			3,
			20
		]
	]
};
//#endregion
//#region src/midiSynth.ts
/** GM の 8 番ずつの 16 系統 (midi.cpp の kInst と同じ順・同じ値) */
var MIDI_INSTRUMENTS = [
	{
		wave: "rich",
		aMs: 2,
		dMs: 700,
		sus: 0,
		rMs: 250,
		gain: 150
	},
	{
		wave: "bell",
		aMs: 2,
		dMs: 500,
		sus: 0,
		rMs: 300,
		gain: 150
	},
	{
		wave: "square",
		aMs: 6,
		dMs: 0,
		sus: 255,
		rMs: 60,
		gain: 80
	},
	{
		wave: "pulse",
		aMs: 2,
		dMs: 600,
		sus: 60,
		rMs: 150,
		gain: 110
	},
	{
		wave: "saw",
		aMs: 2,
		dMs: 250,
		sus: 190,
		rMs: 80,
		gain: 130
	},
	{
		wave: "saw",
		aMs: 80,
		dMs: 0,
		sus: 220,
		rMs: 300,
		gain: 100
	},
	{
		wave: "saw",
		aMs: 120,
		dMs: 0,
		sus: 200,
		rMs: 400,
		gain: 100
	},
	{
		wave: "square",
		aMs: 30,
		dMs: 200,
		sus: 200,
		rMs: 100,
		gain: 85
	},
	{
		wave: "pulse",
		aMs: 20,
		dMs: 100,
		sus: 220,
		rMs: 80,
		gain: 100
	},
	{
		wave: "soft",
		aMs: 40,
		dMs: 0,
		sus: 230,
		rMs: 120,
		gain: 190
	},
	{
		wave: "square",
		aMs: 5,
		dMs: 100,
		sus: 200,
		rMs: 80,
		gain: 80
	},
	{
		wave: "soft",
		aMs: 200,
		dMs: 0,
		sus: 220,
		rMs: 500,
		gain: 190
	},
	{
		wave: "saw",
		aMs: 50,
		dMs: 300,
		sus: 120,
		rMs: 300,
		gain: 100
	},
	{
		wave: "pulse",
		aMs: 2,
		dMs: 350,
		sus: 80,
		rMs: 200,
		gain: 110
	},
	{
		wave: "rich",
		aMs: 1,
		dMs: 200,
		sus: 0,
		rMs: 100,
		gain: 150
	},
	{
		wave: "noise",
		aMs: 10,
		dMs: 300,
		sus: 0,
		rMs: 200,
		gain: 90
	}
];
/** 太鼓 (チャンネル 9) の音 (midi.cpp の drumFor() と同じ) */
function drumFor(note) {
	switch (note) {
		case 35:
		case 36: return {
			wave: "saw",
			f0: 320,
			f1: 90,
			sweepMs: 60,
			noise: 45,
			decayMs: 240
		};
		case 38:
		case 40: return {
			wave: "tri",
			f0: 220,
			f1: 170,
			sweepMs: 30,
			noise: 180,
			decayMs: 170
		};
		case 37:
		case 39: return {
			wave: "tri",
			f0: 800,
			f1: 600,
			sweepMs: 20,
			noise: 230,
			decayMs: 70
		};
		case 42:
		case 44: return {
			wave: "tri",
			f0: 6e3,
			f1: 6e3,
			sweepMs: 1,
			noise: 255,
			decayMs: 45
		};
		case 46: return {
			wave: "tri",
			f0: 6e3,
			f1: 6e3,
			sweepMs: 1,
			noise: 255,
			decayMs: 260
		};
		case 49:
		case 57: return {
			wave: "tri",
			f0: 5e3,
			f1: 5e3,
			sweepMs: 1,
			noise: 255,
			decayMs: 750
		};
		case 51:
		case 59: return {
			wave: "tri",
			f0: 5e3,
			f1: 5e3,
			sweepMs: 1,
			noise: 220,
			decayMs: 420
		};
		case 41:
		case 43:
		case 45:
		case 47:
		case 48:
		case 50: {
			const f = 90 + (note - 41) * 14;
			return {
				wave: "rich",
				f0: f,
				f1: Math.floor(f * 7 / 10),
				sweepMs: 120,
				noise: 20,
				decayMs: 320
			};
		}
		default: return {
			wave: "tri",
			f0: 400,
			f1: 300,
			sweepMs: 40,
			noise: 150,
			decayMs: 110
		};
	}
}
/** 音を離してから消えるまで [ms] (cb_is_playing の見込み用) */
function releaseMs(prog, ch, note) {
	if (ch === 9) return drumFor(note).decayMs;
	const i = MIDI_INSTRUMENTS[prog >> 3 & 15];
	return i.sus ? i.rMs : Math.max(i.rMs, i.aMs + i.dMs);
}
//#endregion
//#region src/sandbox/pins.ts
var ALLOWED_PINS = /* @__PURE__ */ new Set([
	0,
	1,
	2,
	3,
	6,
	7,
	8,
	9,
	26,
	27
]);
/** 予約ピンのエラーの後ろに付ける、使えるピンの案内 */
var ALLOWED_PINS_JA = "利用可能ピン: GP0-3, GP6-9, GP26-27";
var ALLOWED_PINS_EN = "Allowed: GP0-3, GP6-9, GP26-27";
function isAllowedUserPin(pin) {
	return ALLOWED_PINS.has(pin);
}
function reservedPinName(pin) {
	if (pin === 4 || pin === 5) return "Internal I2C0 (Touch/INA226)";
	if (pin === 10 || pin === 29) return "I/O coprocessor SWD (RP2354A)";
	if (pin === 11) return "I/O coprocessor RUN (RP2354A)";
	if (pin === 12) return "Overcurrent Alert (INA226)";
	if (pin === 13) return "System reserved (GP13)";
	if (pin === 19) return "PSRAM (CS1)";
	if (pin >= 14 && pin <= 18 || pin >= 20 && pin <= 23) return "TFT/SD/Touch (SPI0)";
	if (pin === 24 || pin === 25) return "I/O coprocessor link (RP2354A)";
	if (pin === 28) return "Overcurrent Alert 5V (INA226)";
	return "System Reserved";
}
//#endregion
//#region src/sandbox/precheck.ts
var isWord = (c) => c !== void 0 && /[A-Za-z0-9_]/.test(c);
/** 問題があれば実機と同じ文 (複数行) を返す */
function checkScriptSecurity(code, lang) {
	const ja = lang === "ja";
	let i = 0;
	let line = 1;
	let inComment = false;
	let inString = "";
	let inTriple = false;
	const n = code.length;
	const tokenAt = (word) => code.startsWith(word, i) && !isWord(code[i - 1]) && !isWord(code[i + word.length]);
	const skipSpaces = (p) => {
		while (code[p] === " " || code[p] === "	") p++;
		return p;
	};
	/** word( の後の数字だけの引数 (式なら null) */
	const literalArg = (word) => {
		let p = skipSpaces(i + word.length);
		if (code[p] !== "(") return null;
		p = skipSpaces(p + 1);
		const m = /^\d+/.exec(code.slice(p, p + 6));
		if (!m) return null;
		const after = skipSpaces(p + m[0].length);
		return code[after] === "," || code[after] === ")" ? Number(m[0]) : null;
	};
	while (i < n) {
		const c = code[i];
		if (c === "\n") {
			line++;
			inComment = false;
			i++;
			continue;
		}
		if (c === "\r") {
			if (code[i + 1] !== "\n") {
				line++;
				inComment = false;
			}
			i++;
			continue;
		}
		if (inComment) {
			i++;
			continue;
		}
		if (!inString && (c === "\"" || c === "'")) {
			if (code[i + 1] === c && code[i + 2] === c) {
				inTriple = true;
				inString = c;
				i += 3;
			} else {
				inTriple = false;
				inString = c;
				i++;
			}
			continue;
		}
		if (inString) {
			if (c === "\\" && i + 1 < n) {
				i += 2;
				continue;
			}
			if (inTriple ? c === inString && code[i + 1] === inString && code[i + 2] === inString : c === inString) {
				i += inTriple ? 3 : 1;
				inString = "";
				inTriple = false;
				continue;
			}
			i++;
			continue;
		}
		if (c === "#") {
			inComment = true;
			i++;
			continue;
		}
		if (tokenAt("input") && code[skipSpaces(i + 5)] === "(") return ja ? `エラー (行 ${line}):\n  input() は利用できません。\n  cb_input() か cb_get_key() を使ってください。\n` : `Blocked (Line ${line}):\n  input() is forbidden! (Causes freeze)\n  Use cb_input() or cb_get_key() instead.\n`;
		if (tokenAt("Pin") || tokenAt("PWM")) {
			const pin = literalArg("Pin");
			if (pin !== null && !isAllowedUserPin(pin)) return ja ? `セキュリティエラー (行 ${line}):\n  GP${pin} は ${reservedPinName(pin)} です！\n  ${ALLOWED_PINS_JA}\n` : `Security Blocked (Line ${line}):\n  GP${pin} is ${reservedPinName(pin)}!\n  ${ALLOWED_PINS_EN}\n`;
		}
		if (tokenAt("ADC")) {
			const v = literalArg("ADC");
			if (v === 28 || v === 2) return ja ? `セキュリティエラー (行 ${line}):\n  ADC ${v} は 5V 給電の過電流監視ピン (GP28) です！\n  利用可能ADC: GP26(A0), GP27(A1)\n` : `Security Blocked (Line ${line}):\n  ADC ${v} is the 5V overcurrent alert (GP28)!\n  Allowed ADC: GP26(A0), GP27(A1)\n`;
		}
		for (const bus of ["I2C", "SPI"]) if (tokenAt(bus)) {
			let p = skipSpaces(i + bus.length);
			if (code[p] === "(") {
				p = skipSpaces(p + 1);
				if (code[p] === "0") return ja ? `セキュリティエラー (行 ${line}):\n  ${bus}(0) はシステム予約バスです！\n  ユーザー端子で ${bus}(1) を使用してください。\n` : `Security Blocked (Line ${line}):\n  ${bus}(0) is reserved by System!\n  Use ${bus}(1) with user pins instead.\n`;
			}
		}
		i++;
	}
	return null;
}
//#endregion
//#region src/sandbox/profiler.ts
/** Python の命令・関数 (VM のフック) */
var PROF_PYTHON = "python";
/** オブジェクトの確保 (描きかけと重なって重くなった分も) */
var PROF_ALLOC = "alloc";
/** import・open() の SD とコンパイル */
var PROF_FILE = "file";
/** time.sleep などで待った分 (フレームの重さには入れない) */
var PROF_SLEEP = "sleep";
var SLOWEST = 5;
var TOP_PARTS = 6;
var r2 = (x) => Math.round(x * 100) / 100;
var FrameProfiler = class {
	cur = /* @__PURE__ */ new Map();
	total = /* @__PURE__ */ new Map();
	frameMs = [];
	slow = [];
	lastEnd = null;
	startup = 0;
	budget = null;
	gcCount = 0;
	gcMs = 0;
	mutedMs = 0;
	/** 数えない間 (sim が自分で呼ぶ gc.collect() など) */
	muted = false;
	add(name, ms, calls = 0) {
		if (this.muted) {
			this.mutedMs += ms;
			return;
		}
		if (ms <= 0 && calls === 0) return;
		if (name === "gc") {
			this.gcCount++;
			this.gcMs += ms;
		}
		const e = this.cur.get(name);
		if (e) {
			e.calls += calls;
			e.ms += ms;
		} else this.cur.set(name, {
			calls,
			ms
		});
	}
	/** cb_frame() に入った (待つ前)。t は今の実機の時間 (ms) */
	frameStart(t, frame, budgetMs) {
		this.budget = budgetMs;
		if (this.lastEnd === null) {
			this.startup = t;
			this.cur.clear();
			this.mutedMs = 0;
			return;
		}
		const sleep = this.cur.get("sleep")?.ms ?? 0;
		const work = Math.max(0, t - this.lastEnd - this.mutedMs - sleep);
		this.cur.delete(PROF_SLEEP);
		let known = 0;
		for (const [name, e] of this.cur) {
			known += e.ms;
			const t2 = this.total.get(name);
			if (t2) {
				t2.calls += e.calls;
				t2.ms += e.ms;
			} else this.total.set(name, { ...e });
		}
		this.frameMs.push(work);
		if (this.slow.length < SLOWEST || work > this.slow[this.slow.length - 1].ms) {
			const parts = [...this.cur].map(([name, e]) => ({
				name,
				calls: e.calls,
				ms: r2(e.ms)
			}));
			if (work - known > .05) parts.push({
				name: "other",
				calls: 0,
				ms: r2(work - known)
			});
			parts.sort((a, b) => b.ms - a.ms);
			this.slow.push({
				frame,
				ms: r2(work),
				parts: parts.slice(0, TOP_PARTS)
			});
			this.slow.sort((a, b) => b.ms - a.ms);
			if (this.slow.length > SLOWEST) this.slow.pop();
		}
		this.cur.clear();
		this.mutedMs = 0;
	}
	/** cb_frame() の待ちが終わった */
	frameEnd(t) {
		this.lastEnd = t;
		this.cur.clear();
		this.mutedMs = 0;
	}
	report() {
		const n = this.frameMs.length;
		const sorted = this.frameMs.toSorted((a, b) => a - b);
		const sum = this.frameMs.reduce((a, b) => a + b, 0);
		const totals = [...n ? this.total : this.cur].map(([name, e]) => ({
			name,
			calls: e.calls,
			ms: r2(e.ms),
			perFrameMs: n ? r2(e.ms / n) : r2(e.ms)
		})).filter((e) => e.name !== PROF_SLEEP).sort((a, b) => b.ms - a.ms);
		return {
			frames: n,
			budgetMs: this.budget === null ? null : r2(this.budget),
			avgMs: n ? r2(sum / n) : null,
			p95Ms: n ? r2(sorted[Math.min(n - 1, Math.floor(n * .95))]) : null,
			maxMs: n ? r2(sorted[n - 1]) : null,
			overBudget: this.budget === null ? 0 : this.frameMs.filter((ms) => ms > this.budget + .5).length,
			startupMs: Math.round(this.startup),
			totals,
			slowest: this.slow,
			gc: {
				count: this.gcCount,
				ms: r2(this.gcMs)
			}
		};
	}
};
//#endregion
//#region src/builtinAssetsData/ninja.ts
var ninja_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$8 });
var ASSETS$8;
var init_ninja = __esmMin((() => {
	ASSETS$8 = [
		{
			"name": "ninja/char/samurai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 0,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/shaman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 3628,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/demon-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 7256,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/inspector",
			"pack": "ninja",
			"kind": "sprite",
			"off": 10884,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/egg-boy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 14512,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/pig",
			"pack": "ninja",
			"kind": "sprite",
			"off": 18140,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 21768,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/mask-frog",
			"pack": "ninja",
			"kind": "sprite",
			"off": 25396,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-blue2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 29024,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-masked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 32652,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/camouflage-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 36280,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 39908,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/villager5",
			"pack": "ninja",
			"kind": "sprite",
			"off": 43536,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/villager4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 47164,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/lion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 50792,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/knight-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 54420,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/caveman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 58048,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/villager",
			"pack": "ninja",
			"kind": "sprite",
			"off": 61676,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/sorcerer-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 65304,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 68932,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/villager3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 72560,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/robot-grey",
			"pack": "ninja",
			"kind": "sprite",
			"off": 76188,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/mask-gold-racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 79816,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/villager2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 83444,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/tengu",
			"pack": "ninja",
			"kind": "sprite",
			"off": 87072,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 90700,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/skeleton",
			"pack": "ninja",
			"kind": "sprite",
			"off": 94328,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/sultan2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 97956,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-thunder",
			"pack": "ninja",
			"kind": "sprite",
			"off": 101584,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-red2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 105212,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/demon-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 108840,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/old-man2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 112468,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/shaman-lion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 116096,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/fighter-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 119724,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/red-gladiator",
			"pack": "ninja",
			"kind": "sprite",
			"off": 123352,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/samurai-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 126980,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/master",
			"pack": "ninja",
			"kind": "sprite",
			"off": 130608,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/monkey-boxer-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 134236,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/eskimo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 137864,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/princess",
			"pack": "ninja",
			"kind": "sprite",
			"off": 141492,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-bomb",
			"pack": "ninja",
			"kind": "sprite",
			"off": 145120,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/tengu2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 148748,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/vampire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 152376,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 156004,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/robot-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 159632,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/man-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 163260,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/egg-girl",
			"pack": "ninja",
			"kind": "sprite",
			"off": 166888,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/monkey-boxer-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 170516,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 174144,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/lion-boy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 177772,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/fighter-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 181400,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/village6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 185028,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/cave-lion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 188656,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/monk2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 192284,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/skeleton-demon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 195912,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/cavegirl2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 199540,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-mage-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 203168,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/gold-statue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 206796,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/camouflage-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 210424,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/sultan",
			"pack": "ninja",
			"kind": "sprite",
			"off": 214052,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/woman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 217680,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/gladiator-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 221308,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 224936,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/cave-lion2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 228564,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/old-man3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 232192,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/spirit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 235820,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/flam",
			"pack": "ninja",
			"kind": "sprite",
			"off": 239448,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/statue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 243076,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/monk",
			"pack": "ninja",
			"kind": "sprite",
			"off": 246704,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/boy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 250332,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-fire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 253960,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/child",
			"pack": "ninja",
			"kind": "sprite",
			"off": 257588,
			"len": 1064,
			"w": 16,
			"h": 16,
			"frames": 8,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/green-pig",
			"pack": "ninja",
			"kind": "sprite",
			"off": 258652,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/noble",
			"pack": "ninja",
			"kind": "sprite",
			"off": 262280,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/sorcerer-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 265908,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/old-woman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 269536,
			"len": 1064,
			"w": 16,
			"h": 16,
			"frames": 8,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/lion-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 270600,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/cavegirl",
			"pack": "ninja",
			"kind": "sprite",
			"off": 274228,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/red-ninja3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 277856,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-mage-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 281484,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/robot-camouflage",
			"pack": "ninja",
			"kind": "sprite",
			"off": 285112,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/villager6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 288740,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/caveman2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 292368,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/lion-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 295996,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/knight",
			"pack": "ninja",
			"kind": "sprite",
			"off": 299624,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/old-man",
			"pack": "ninja",
			"kind": "sprite",
			"off": 303252,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/mask-racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 306880,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-leaf",
			"pack": "ninja",
			"kind": "sprite",
			"off": 310508,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/hunter",
			"pack": "ninja",
			"kind": "sprite",
			"off": 314136,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/ninja-eskimo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 317764,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/char/monkey",
			"pack": "ninja",
			"kind": "sprite",
			"off": 321392,
			"len": 3628,
			"w": 16,
			"h": 16,
			"frames": 28,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 歩く・4 攻撃・5 ジャンプ・6 その他)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 walk, 4 attack, 5 jump, 6 other)"]
		},
		{
			"name": "ninja/face/old-woman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 325020,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/skeleton-demon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 325782,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/cave-lion2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 326544,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/robot-camouflage",
			"pack": "ninja",
			"kind": "sprite",
			"off": 327306,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/demon-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 328068,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-thunder",
			"pack": "ninja",
			"kind": "sprite",
			"off": 328830,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/villager2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 329592,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/hunter",
			"pack": "ninja",
			"kind": "sprite",
			"off": 330354,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/cavegirl2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 331116,
			"len": 762,
			"w": 37,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/village6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 331878,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/lion-boy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 332640,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/mask-gold-racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 333402,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/green-pig",
			"pack": "ninja",
			"kind": "sprite",
			"off": 334164,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/boy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 334926,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-leaf",
			"pack": "ninja",
			"kind": "sprite",
			"off": 335688,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 336450,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 337212,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/knight-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 337974,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/caveman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 338736,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/mask-racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 339498,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/camouflage-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 340260,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-masked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 341022,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/old-man",
			"pack": "ninja",
			"kind": "sprite",
			"off": 341784,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/egg-girl",
			"pack": "ninja",
			"kind": "sprite",
			"off": 342546,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/demon-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 343308,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/egg-boy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 344070,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/flam",
			"pack": "ninja",
			"kind": "sprite",
			"off": 344832,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/old-man2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 345594,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/monkey",
			"pack": "ninja",
			"kind": "sprite",
			"off": 346356,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/inspector",
			"pack": "ninja",
			"kind": "sprite",
			"off": 347118,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/child",
			"pack": "ninja",
			"kind": "sprite",
			"off": 347880,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 348642,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/woman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 349404,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/monkey-boxer-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 350166,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/vampire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 350928,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/spirit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 351690,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/gold-statue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 352452,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/samurai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 353214,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 353976,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/villager5",
			"pack": "ninja",
			"kind": "sprite",
			"off": 354738,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/monk2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 355500,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 356262,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/robot-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 357024,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-fire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 357786,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/eskimo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 358548,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/statue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 359310,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/villager4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 360072,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/samurai-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 360834,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-mage-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 361596,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-bomb",
			"pack": "ninja",
			"kind": "sprite",
			"off": 362358,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/camouflage-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 363120,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/cavegirl",
			"pack": "ninja",
			"kind": "sprite",
			"off": 363882,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/cave-lion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 364644,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/pig",
			"pack": "ninja",
			"kind": "sprite",
			"off": 365406,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/skeleton",
			"pack": "ninja",
			"kind": "sprite",
			"off": 366168,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/villager",
			"pack": "ninja",
			"kind": "sprite",
			"off": 366930,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/samurai-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 367692,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/robot-grey",
			"pack": "ninja",
			"kind": "sprite",
			"off": 368454,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/villager6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 369216,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/sorcerer-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 369978,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/master",
			"pack": "ninja",
			"kind": "sprite",
			"off": 370740,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/noble",
			"pack": "ninja",
			"kind": "sprite",
			"off": 371502,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/lion-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 372264,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 373026,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/sultan",
			"pack": "ninja",
			"kind": "sprite",
			"off": 373788,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/fighter-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 374550,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/red-gladiator",
			"pack": "ninja",
			"kind": "sprite",
			"off": 375312,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/shaman",
			"pack": "ninja",
			"kind": "sprite",
			"off": 376074,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/knight",
			"pack": "ninja",
			"kind": "sprite",
			"off": 376836,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/old-man3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 377598,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/tengu",
			"pack": "ninja",
			"kind": "sprite",
			"off": 378360,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-blue2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 379122,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/fighter-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 379884,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/caveman2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 380646,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/mask-frog",
			"pack": "ninja",
			"kind": "sprite",
			"off": 381408,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-eskimo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 382170,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/villager3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 382932,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/sorcerer-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 383694,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-red2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 384456,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/sultan2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 385218,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 385980,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/shaman-lion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 386742,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/ninja-mage-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 387504,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/princess",
			"pack": "ninja",
			"kind": "sprite",
			"off": 388266,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/tengu2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 389028,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/lion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 389790,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/red-ninja3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 390552,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/gladiator-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 391314,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/monk",
			"pack": "ninja",
			"kind": "sprite",
			"off": 392076,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/monkey-boxer-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 392838,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/face/lion-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 393600,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster/beast2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 394362,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/beast",
			"pack": "ninja",
			"kind": "sprite",
			"off": 396450,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/eye2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 398538,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/eye",
			"pack": "ninja",
			"kind": "sprite",
			"off": 400626,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/larva2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 402714,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/larva",
			"pack": "ninja",
			"kind": "sprite",
			"off": 404802,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/lizard2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 406890,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/lizard",
			"pack": "ninja",
			"kind": "sprite",
			"off": 408978,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mole2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 411066,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mole",
			"pack": "ninja",
			"kind": "sprite",
			"off": 413154,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mollusc2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 415242,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mollusc",
			"pack": "ninja",
			"kind": "sprite",
			"off": 417330,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mushroom2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 419418,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mushroom",
			"pack": "ninja",
			"kind": "sprite",
			"off": 421506,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/owl2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 423594,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/owl",
			"pack": "ninja",
			"kind": "sprite",
			"off": 425682,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/reptile2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 427770,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/reptile",
			"pack": "ninja",
			"kind": "sprite",
			"off": 429858,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/slime2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 431946,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/slime3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 434034,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/slime4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 436122,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/slime",
			"pack": "ninja",
			"kind": "sprite",
			"off": 438210,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/snake2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 440298,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/snake3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 442386,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/snake4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 444474,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/snake",
			"pack": "ninja",
			"kind": "sprite",
			"off": 446562,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/bamboo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 448650,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/cyclope2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 450738,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/spider-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 452826,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/blue-bat",
			"pack": "ninja",
			"kind": "sprite",
			"off": 454914,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/skull-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 457002,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/bear",
			"pack": "ninja",
			"kind": "sprite",
			"off": 459090,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/bamboo-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 461178,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/grey-trex",
			"pack": "ninja",
			"kind": "sprite",
			"off": 463266,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/spider-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 465354,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mouse-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 467442,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/spirit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 469530,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/axolot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 471618,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/kappa-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 473706,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/fish",
			"pack": "ninja",
			"kind": "sprite",
			"off": 475794,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/octopus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 477882,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/spirit2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 479970,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/green-octopus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 482058,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/heart-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 484146,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/dragon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 486234,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/panda",
			"pack": "ninja",
			"kind": "sprite",
			"off": 488322,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/fish-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 490410,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/yellows-bat",
			"pack": "ninja",
			"kind": "sprite",
			"off": 492498,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/flam2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 494586,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/lantern-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 496674,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/butterfly",
			"pack": "ninja",
			"kind": "sprite",
			"off": 498762,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/octopus2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 500850,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/trex",
			"pack": "ninja",
			"kind": "sprite",
			"off": 502938,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 505026,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/cyclope",
			"pack": "ninja",
			"kind": "sprite",
			"off": 507114,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/red-octopus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 509202,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/gold-racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 511290,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/axolot-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 513378,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/flam",
			"pack": "ninja",
			"kind": "sprite",
			"off": 515466,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/lantern-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 517554,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/mouse",
			"pack": "ninja",
			"kind": "sprite",
			"off": 519642,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/skull",
			"pack": "ninja",
			"kind": "sprite",
			"off": 521730,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/kappa-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 523818,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/dragon-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 525906,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/butterfly-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 527994,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster/heart-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 530082,
			"len": 2088,
			"w": 16,
			"h": 16,
			"frames": 16,
			"fmt": 4,
			"cols": 4,
			"note": ["16x16。コマ = 段 x 4 + 向き (向き 0 下・1 上・2 左・3 右。段 0〜3 動く)", "16x16. frame = row x 4 + direction (0 down, 1 up, 2 left, 3 right; rows 0-3 move)"]
		},
		{
			"name": "ninja/monster-face/spider-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 532170,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/skull",
			"pack": "ninja",
			"kind": "sprite",
			"off": 532932,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/gold-racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 533694,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/slime3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 534456,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/cyclope",
			"pack": "ninja",
			"kind": "sprite",
			"off": 535218,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 535980,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/larva2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 536742,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/bamboo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 537504,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mole",
			"pack": "ninja",
			"kind": "sprite",
			"off": 538266,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mollusc2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 539028,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/snake3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 539790,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/spirit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 540552,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/eye2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 541314,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/lizard2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 542076,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/octopus2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 542838,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/green-octopus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 543600,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/reptile",
			"pack": "ninja",
			"kind": "sprite",
			"off": 544362,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mollusc",
			"pack": "ninja",
			"kind": "sprite",
			"off": 545124,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/slime",
			"pack": "ninja",
			"kind": "sprite",
			"off": 545886,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/owl2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 546648,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/heart-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 547410,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/bamboo-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 548172,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/larva",
			"pack": "ninja",
			"kind": "sprite",
			"off": 548934,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/spider-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 549696,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/heart-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 550458,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/fish-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 551220,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/snake",
			"pack": "ninja",
			"kind": "sprite",
			"off": 551982,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/snake4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 552744,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/butterfly",
			"pack": "ninja",
			"kind": "sprite",
			"off": 553506,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/blue-bat",
			"pack": "ninja",
			"kind": "sprite",
			"off": 554268,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/fish",
			"pack": "ninja",
			"kind": "sprite",
			"off": 555030,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/spirit2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 555792,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/eye",
			"pack": "ninja",
			"kind": "sprite",
			"off": 556554,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/lizard",
			"pack": "ninja",
			"kind": "sprite",
			"off": 557316,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/cyclope2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 558078,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/red-octopus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 558840,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/beast",
			"pack": "ninja",
			"kind": "sprite",
			"off": 559602,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/axolot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 560364,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/kappa-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 561126,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/bear",
			"pack": "ninja",
			"kind": "sprite",
			"off": 561888,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/kappa-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 562650,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/lantern-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 563412,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/panda",
			"pack": "ninja",
			"kind": "sprite",
			"off": 564174,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/slime2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 564936,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/beast2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 565698,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mole2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 566460,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/skull-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 567222,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/flam",
			"pack": "ninja",
			"kind": "sprite",
			"off": 567984,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/lantern-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 568746,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/octopus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 569508,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/flam2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 570270,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/butterfly-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 571032,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/grey-trex",
			"pack": "ninja",
			"kind": "sprite",
			"off": 571794,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/snake2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 572556,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mouse",
			"pack": "ninja",
			"kind": "sprite",
			"off": 573318,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/axolot-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 574080,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/reptile2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 574842,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mouse-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 575604,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/trex",
			"pack": "ninja",
			"kind": "sprite",
			"off": 576366,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mushroom",
			"pack": "ninja",
			"kind": "sprite",
			"off": 577128,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/yellows-bat",
			"pack": "ninja",
			"kind": "sprite",
			"off": 577890,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/dragon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 578652,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/dragon-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 579414,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/owl",
			"pack": "ninja",
			"kind": "sprite",
			"off": 580176,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/mushroom2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 580938,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/monster-face/slime4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 581700,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss/giant-bamboo-attack",
			"pack": "ninja",
			"kind": "sprite",
			"off": 582462,
			"len": 9650,
			"w": 62,
			"h": 62,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-frog-attack",
			"pack": "ninja",
			"kind": "sprite",
			"off": 592112,
			"len": 2440,
			"w": 40,
			"h": 40,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/boss/squid-green-attack",
			"pack": "ninja",
			"kind": "sprite",
			"off": 594552,
			"len": 18056,
			"w": 76,
			"h": 79,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-racoon-attack",
			"pack": "ninja",
			"kind": "sprite",
			"off": 612608,
			"len": 7240,
			"w": 60,
			"h": 60,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/boss/squid-green-attack-loop",
			"pack": "ninja",
			"kind": "sprite",
			"off": 619848,
			"len": 12052,
			"w": 76,
			"h": 79,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/boss/dragon-blue-body1",
			"pack": "ninja",
			"kind": "sprite",
			"off": 631900,
			"len": 472,
			"w": 31,
			"h": 27,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/boss/dragon-blue-body2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 632372,
			"len": 472,
			"w": 31,
			"h": 27,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/boss/dragon-blue-body-end",
			"pack": "ninja",
			"kind": "sprite",
			"off": 632844,
			"len": 640,
			"w": 29,
			"h": 40,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-bamboo-charge",
			"pack": "ninja",
			"kind": "sprite",
			"off": 633484,
			"len": 5806,
			"w": 62,
			"h": 62,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-racoon-charge",
			"pack": "ninja",
			"kind": "sprite",
			"off": 639290,
			"len": 3640,
			"w": 60,
			"h": 60,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-frog-charge",
			"pack": "ninja",
			"kind": "sprite",
			"off": 642930,
			"len": 5640,
			"w": 40,
			"h": 40,
			"frames": 7,
			"fmt": 4
		},
		{
			"name": "ninja/boss/dragon-blue-head",
			"pack": "ninja",
			"kind": "sprite",
			"off": 648570,
			"len": 1052,
			"w": 44,
			"h": 46,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/boss/demon-cyclop-hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 649622,
			"len": 3790,
			"w": 50,
			"h": 50,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-bamboo-hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 653412,
			"len": 7728,
			"w": 62,
			"h": 62,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-frog-hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 661140,
			"len": 2440,
			"w": 40,
			"h": 40,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-spirit-hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 663580,
			"len": 3790,
			"w": 50,
			"h": 50,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/boss/squid-green-hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 667370,
			"len": 12052,
			"w": 76,
			"h": 79,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-flam-hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 679422,
			"len": 3790,
			"w": 50,
			"h": 50,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-slime-hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 683212,
			"len": 8100,
			"w": 62,
			"h": 52,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-frog-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 691312,
			"len": 4040,
			"w": 40,
			"h": 40,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-flam-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 695352,
			"len": 6290,
			"w": 50,
			"h": 50,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-racoon-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 701642,
			"len": 10840,
			"w": 60,
			"h": 60,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/boss/demon-cyclop-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 712482,
			"len": 6290,
			"w": 50,
			"h": 50,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-slime-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 718772,
			"len": 8100,
			"w": 62,
			"h": 52,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-bamboo-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 726872,
			"len": 11572,
			"w": 62,
			"h": 62,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/boss/squid-green-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 738444,
			"len": 12052,
			"w": 76,
			"h": 79,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-spirit-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 750496,
			"len": 6290,
			"w": 50,
			"h": 50,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-frog-jump",
			"pack": "ninja",
			"kind": "sprite",
			"off": 756786,
			"len": 4840,
			"w": 40,
			"h": 40,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-slime-jump",
			"pack": "ninja",
			"kind": "sprite",
			"off": 761626,
			"len": 20996,
			"w": 62,
			"h": 52,
			"frames": 13,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-racoon-jump",
			"pack": "ninja",
			"kind": "sprite",
			"off": 782622,
			"len": 9040,
			"w": 60,
			"h": 60,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/squid-green-shoot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 791662,
			"len": 15054,
			"w": 76,
			"h": 79,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/boss/demon-cyclop-sprite",
			"pack": "ninja",
			"kind": "sprite",
			"off": 806716,
			"len": 667,
			"w": 37,
			"h": 33,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-racoon-sprite",
			"pack": "ninja",
			"kind": "sprite",
			"off": 807383,
			"len": 1440,
			"w": 55,
			"h": 50,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/boss/giant-bamboo-walk",
			"pack": "ninja",
			"kind": "sprite",
			"off": 808823,
			"len": 23104,
			"w": 62,
			"h": 62,
			"frames": 12,
			"fmt": 4
		},
		{
			"name": "ninja/boss/squid-green-walk",
			"pack": "ninja",
			"kind": "sprite",
			"off": 831927,
			"len": 12052,
			"w": 76,
			"h": 79,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/boss/demon-cyclop-walk",
			"pack": "ninja",
			"kind": "sprite",
			"off": 843979,
			"len": 7540,
			"w": 50,
			"h": 50,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/boss/dragon-blue-wing",
			"pack": "ninja",
			"kind": "sprite",
			"off": 851519,
			"len": 1693,
			"w": 57,
			"h": 57,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/boss-face/giant-slime",
			"pack": "ninja",
			"kind": "sprite",
			"off": 853212,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/squid-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 853974,
			"len": 743,
			"w": 38,
			"h": 37,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/giant-flam",
			"pack": "ninja",
			"kind": "sprite",
			"off": 854717,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/demon-cyclop",
			"pack": "ninja",
			"kind": "sprite",
			"off": 855479,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/giant-bamboo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 856241,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/giant-racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 857003,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/dragon-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 857765,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/giant-frog",
			"pack": "ninja",
			"kind": "sprite",
			"off": 858527,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/boss-face/giant-spirit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 859289,
			"len": 762,
			"w": 38,
			"h": 38,
			"frames": 1,
			"fmt": 4,
			"note": ["顔 (会話の窓に出す 38x38 前後)", "Face (about 38x38, for dialog boxes)"]
		},
		{
			"name": "ninja/animal/donkey-grey-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 860051,
			"len": 424,
			"w": 23,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lioness-llioness2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 860475,
			"len": 408,
			"w": 32,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lioness-llioness",
			"pack": "ninja",
			"kind": "sprite",
			"off": 860883,
			"len": 408,
			"w": 32,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-cub-2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 861291,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 861587,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog",
			"pack": "ninja",
			"kind": "sprite",
			"off": 861883,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/frog",
			"pack": "ninja",
			"kind": "sprite",
			"off": 862179,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat",
			"pack": "ninja",
			"kind": "sprite",
			"off": 862475,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 862771,
			"len": 346,
			"w": 18,
			"h": 17,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat-cyclop",
			"pack": "ninja",
			"kind": "sprite",
			"off": 863117,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 863413,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/hyena",
			"pack": "ninja",
			"kind": "sprite",
			"off": 863709,
			"len": 222,
			"w": 14,
			"h": 13,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-cub",
			"pack": "ninja",
			"kind": "sprite",
			"off": 863931,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/hamster",
			"pack": "ninja",
			"kind": "sprite",
			"off": 864227,
			"len": 280,
			"w": 15,
			"h": 15,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 864507,
			"len": 414,
			"w": 22,
			"h": 17,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 864921,
			"len": 414,
			"w": 21,
			"h": 17,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 865335,
			"len": 328,
			"w": 18,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 865663,
			"len": 310,
			"w": 17,
			"h": 15,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/racoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 865973,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/wild-boar",
			"pack": "ninja",
			"kind": "sprite",
			"off": 866269,
			"len": 328,
			"w": 17,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/chicken-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 866597,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/monkey-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 866893,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/pig-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 867189,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog-yellow-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 867485,
			"len": 414,
			"w": 21,
			"h": 17,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/horse-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 867899,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/horse-black-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 868195,
			"len": 424,
			"w": 23,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/parrot-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 868619,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/monkey-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 868915,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/horse-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 869211,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog-orange-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 869507,
			"len": 328,
			"w": 18,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/hyena-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 869835,
			"len": 222,
			"w": 14,
			"h": 13,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/hamster-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 870057,
			"len": 248,
			"w": 15,
			"h": 13,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/chicken-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 870305,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/horse-brown-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 870601,
			"len": 424,
			"w": 23,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/chicken-cute",
			"pack": "ninja",
			"kind": "sprite",
			"off": 871025,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/hamster-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 871321,
			"len": 264,
			"w": 15,
			"h": 14,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat-orange-faceset",
			"pack": "ninja",
			"kind": "sprite",
			"off": 871585,
			"len": 414,
			"w": 22,
			"h": 17,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat-white-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 871999,
			"len": 310,
			"w": 17,
			"h": 15,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/hamster-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 872309,
			"len": 280,
			"w": 15,
			"h": 15,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/wild-boar-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 872589,
			"len": 328,
			"w": 17,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/donkey-grey",
			"pack": "ninja",
			"kind": "sprite",
			"off": 872917,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/monkey-grey",
			"pack": "ninja",
			"kind": "sprite",
			"off": 873213,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lioness-lioness2-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 873509,
			"len": 520,
			"w": 30,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lioness-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 874029,
			"len": 520,
			"w": 30,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 874549,
			"len": 408,
			"w": 32,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-orange-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 874957,
			"len": 520,
			"w": 30,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/pig-pink",
			"pack": "ninja",
			"kind": "sprite",
			"off": 875477,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/parrot-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 875773,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 876069,
			"len": 408,
			"w": 32,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/animal/fish-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 876477,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/pig-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 876773,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-red-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 877069,
			"len": 520,
			"w": 30,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/dog-black-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 877589,
			"len": 346,
			"w": 18,
			"h": 17,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/fish-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 877935,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/chicken-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 878231,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 878527,
			"len": 408,
			"w": 32,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cow-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 878935,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cow-white-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 879231,
			"len": 424,
			"w": 24,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-white-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 879655,
			"len": 520,
			"w": 30,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/cat-black-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 880175,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 880471,
			"len": 408,
			"w": 32,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/animal/fish-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 880879,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/animal/lion-yellow-side",
			"pack": "ninja",
			"kind": "sprite",
			"off": 881175,
			"len": 520,
			"w": 30,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-arrow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 881695,
			"len": 75,
			"w": 13,
			"h": 5,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-bamboo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 881770,
			"len": 760,
			"w": 32,
			"h": 15,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-big-energy-ball",
			"pack": "ninja",
			"kind": "sprite",
			"off": 882530,
			"len": 1192,
			"w": 24,
			"h": 24,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-big-kunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 883722,
			"len": 229,
			"w": 5,
			"h": 9,
			"frames": 7,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-big-shuriken",
			"pack": "ninja",
			"kind": "sprite",
			"off": 883951,
			"len": 592,
			"w": 23,
			"h": 23,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-canon-ball",
			"pack": "ninja",
			"kind": "sprite",
			"off": 884543,
			"len": 680,
			"w": 16,
			"h": 16,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-clouds",
			"pack": "ninja",
			"kind": "sprite",
			"off": 885223,
			"len": 1480,
			"w": 20,
			"h": 36,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-energy-ball",
			"pack": "ninja",
			"kind": "sprite",
			"off": 886703,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-fire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 887255,
			"len": 616,
			"w": 16,
			"h": 12,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-fireball",
			"pack": "ninja",
			"kind": "sprite",
			"off": 887871,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-grass",
			"pack": "ninja",
			"kind": "sprite",
			"off": 888423,
			"len": 508,
			"w": 24,
			"h": 13,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-ice-spike",
			"pack": "ninja",
			"kind": "sprite",
			"off": 888931,
			"len": 760,
			"w": 18,
			"h": 10,
			"frames": 8,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-kunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 889691,
			"len": 75,
			"w": 2,
			"h": 5,
			"frames": 7,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-leaf",
			"pack": "ninja",
			"kind": "sprite",
			"off": 889766,
			"len": 292,
			"w": 12,
			"h": 7,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-leaf-pink",
			"pack": "ninja",
			"kind": "sprite",
			"off": 890058,
			"len": 292,
			"w": 12,
			"h": 7,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-plant-spike",
			"pack": "ninja",
			"kind": "sprite",
			"off": 890350,
			"len": 1e3,
			"w": 48,
			"h": 20,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-rain",
			"pack": "ninja",
			"kind": "sprite",
			"off": 891350,
			"len": 136,
			"w": 8,
			"h": 8,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-rain-on-floor",
			"pack": "ninja",
			"kind": "sprite",
			"off": 891486,
			"len": 136,
			"w": 6,
			"h": 8,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-rock",
			"pack": "ninja",
			"kind": "sprite",
			"off": 891622,
			"len": 680,
			"w": 16,
			"h": 16,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-rock-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 892302,
			"len": 680,
			"w": 16,
			"h": 16,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-shuriken",
			"pack": "ninja",
			"kind": "sprite",
			"off": 892982,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-shuriken-magic",
			"pack": "ninja",
			"kind": "sprite",
			"off": 893278,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-snow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 893574,
			"len": 264,
			"w": 8,
			"h": 8,
			"frames": 7,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-spark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 893838,
			"len": 320,
			"w": 10,
			"h": 8,
			"frames": 7,
			"fmt": 4
		},
		{
			"name": "ninja/fx/cut-double",
			"pack": "ninja",
			"kind": "sprite",
			"off": 894158,
			"len": 2600,
			"w": 32,
			"h": 32,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/explosion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 896758,
			"len": 7240,
			"w": 40,
			"h": 40,
			"frames": 9,
			"fmt": 4
		},
		{
			"name": "ninja/fx/smoke-circular",
			"pack": "ninja",
			"kind": "sprite",
			"off": 903998,
			"len": 1720,
			"w": 30,
			"h": 14,
			"frames": 8,
			"fmt": 4
		},
		{
			"name": "ninja/fx/water-pillar",
			"pack": "ninja",
			"kind": "sprite",
			"off": 905718,
			"len": 5575,
			"w": 30,
			"h": 41,
			"frames": 9,
			"fmt": 4
		},
		{
			"name": "ninja/fx/water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 911293,
			"len": 7300,
			"w": 44,
			"h": 33,
			"frames": 10,
			"fmt": 4
		},
		{
			"name": "ninja/fx/thunder",
			"pack": "ninja",
			"kind": "sprite",
			"off": 918593,
			"len": 2280,
			"w": 40,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/smoke",
			"pack": "ninja",
			"kind": "sprite",
			"off": 920873,
			"len": 3112,
			"w": 32,
			"h": 32,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-double-curved",
			"pack": "ninja",
			"kind": "sprite",
			"off": 923985,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/rock",
			"pack": "ninja",
			"kind": "sprite",
			"off": 926073,
			"len": 6340,
			"w": 30,
			"h": 30,
			"frames": 14,
			"fmt": 4
		},
		{
			"name": "ninja/fx/cut",
			"pack": "ninja",
			"kind": "sprite",
			"off": 932413,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/rock-spike",
			"pack": "ninja",
			"kind": "sprite",
			"off": 934501,
			"len": 13e3,
			"w": 54,
			"h": 48,
			"frames": 10,
			"fmt": 4
		},
		{
			"name": "ninja/fx/aura",
			"pack": "ninja",
			"kind": "sprite",
			"off": 947501,
			"len": 1600,
			"w": 25,
			"h": 24,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-curved",
			"pack": "ninja",
			"kind": "sprite",
			"off": 949101,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/claw-double",
			"pack": "ninja",
			"kind": "sprite",
			"off": 951189,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/ice",
			"pack": "ninja",
			"kind": "sprite",
			"off": 953277,
			"len": 5160,
			"w": 64,
			"h": 32,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/flam",
			"pack": "ninja",
			"kind": "sprite",
			"off": 958437,
			"len": 3160,
			"w": 25,
			"h": 30,
			"frames": 8,
			"fmt": 4
		},
		{
			"name": "ninja/fx/plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 961597,
			"len": 3400,
			"w": 30,
			"h": 28,
			"frames": 8,
			"fmt": 4
		},
		{
			"name": "ninja/fx/kunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 964997,
			"len": 19219,
			"w": 130,
			"h": 59,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/claw",
			"pack": "ninja",
			"kind": "sprite",
			"off": 984216,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/spark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 986304,
			"len": 4940,
			"w": 27,
			"h": 35,
			"frames": 10,
			"fmt": 4
		},
		{
			"name": "ninja/fx/spirit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 991244,
			"len": 2600,
			"w": 32,
			"h": 32,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/circular-slash",
			"pack": "ninja",
			"kind": "sprite",
			"off": 993844,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/boost",
			"pack": "ninja",
			"kind": "sprite",
			"off": 995932,
			"len": 7600,
			"w": 53,
			"h": 35,
			"frames": 8,
			"fmt": 4
		},
		{
			"name": "ninja/fx/shuriken",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1003532,
			"len": 18944,
			"w": 69,
			"h": 54,
			"frames": 10,
			"fmt": 4
		},
		{
			"name": "ninja/fx/cut-x",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1022476,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-arc",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1024564,
			"len": 3916,
			"w": 38,
			"h": 34,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/plant-b",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1028480,
			"len": 2770,
			"w": 30,
			"h": 26,
			"frames": 7,
			"fmt": 4
		},
		{
			"name": "ninja/fx/ice-b",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1031250,
			"len": 4648,
			"w": 32,
			"h": 32,
			"frames": 9,
			"fmt": 4
		},
		{
			"name": "ninja/fx/rock-b",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1035898,
			"len": 6340,
			"w": 30,
			"h": 30,
			"frames": 14,
			"fmt": 4
		},
		{
			"name": "ninja/fx/shield-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1042238,
			"len": 1912,
			"w": 24,
			"h": 26,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/spirit-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1044150,
			"len": 2600,
			"w": 32,
			"h": 32,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-circular",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1046750,
			"len": 10439,
			"w": 126,
			"h": 55,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/fx/spirit-double",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1057189,
			"len": 2600,
			"w": 32,
			"h": 32,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/ice-flake",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1059789,
			"len": 4648,
			"w": 32,
			"h": 32,
			"frames": 9,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-multi",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1064437,
			"len": 4180,
			"w": 45,
			"h": 30,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/circle-orange",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1068617,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/projectile-rock",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1070705,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-slash01",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1071257,
			"len": 2120,
			"w": 26,
			"h": 32,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-slash02",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1073377,
			"len": 9944,
			"w": 66,
			"h": 50,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/slash-slash03",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1083321,
			"len": 4912,
			"w": 57,
			"h": 42,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/circle-spark2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1088233,
			"len": 2600,
			"w": 32,
			"h": 32,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/fx/circle-spark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1090833,
			"len": 3112,
			"w": 32,
			"h": 32,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/circle-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1093945,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/fx/shield-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1096033,
			"len": 1912,
			"w": 24,
			"h": 26,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-vase",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1097945,
			"len": 628,
			"w": 14,
			"h": 14,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/fx/particle-wood",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1098573,
			"len": 808,
			"w": 16,
			"h": 16,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "ninja/food/beaf",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1099381,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/calamari",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1099549,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/cook",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1099717,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/dish",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1100045,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/fish",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1100373,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/fortune-cookie",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1100541,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/honey",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1100709,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/meat",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1100877,
			"len": 160,
			"w": 15,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/noodle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1101037,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/nut2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1101205,
			"len": 160,
			"w": 15,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/nut",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1101365,
			"len": 160,
			"w": 15,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/octopus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1101525,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/onigiri",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1101693,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed1",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1101861,
			"len": 72,
			"w": 8,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1101933,
			"len": 72,
			"w": 8,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102005,
			"len": 72,
			"w": 8,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed-big1",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102077,
			"len": 105,
			"w": 10,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed-big2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102182,
			"len": 105,
			"w": 10,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed-big3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102287,
			"len": 105,
			"w": 10,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed-large",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102392,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/seed-large-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102523,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/shrimp",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102654,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/sushi2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102822,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/sushi",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1102990,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/tea-leaf",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103158,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/food/yakitori",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103326,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/bow-arrow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103494,
			"len": 75,
			"w": 13,
			"h": 5,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/bow2-arrow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103569,
			"len": 75,
			"w": 13,
			"h": 5,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/club",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103644,
			"len": 96,
			"w": 8,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/fishing-rod",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103740,
			"len": 110,
			"w": 10,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/sai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103850,
			"len": 92,
			"w": 7,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/fork",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1103942,
			"len": 104,
			"w": 7,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/pickaxe",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104046,
			"len": 118,
			"w": 11,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/lance",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104164,
			"len": 109,
			"w": 6,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/magic-wand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104273,
			"len": 94,
			"w": 5,
			"h": 18,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/rapier",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104367,
			"len": 115,
			"w": 10,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/ninjaku",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104482,
			"len": 88,
			"w": 7,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/bow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104570,
			"len": 96,
			"w": 15,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/sword",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104666,
			"len": 91,
			"w": 6,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/sword2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104757,
			"len": 85,
			"w": 6,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/big-sword",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104842,
			"len": 104,
			"w": 7,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/axe-tool",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1104946,
			"len": 110,
			"w": 9,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/hammer",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105056,
			"len": 120,
			"w": 9,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/lance2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105176,
			"len": 124,
			"w": 7,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/axe",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105300,
			"len": 118,
			"w": 11,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/whip",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105418,
			"len": 105,
			"w": 9,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/katana",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105523,
			"len": 82,
			"w": 6,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/bow2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105605,
			"len": 96,
			"w": 15,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/book",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105701,
			"len": 85,
			"w": 9,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/stick",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105786,
			"len": 72,
			"w": 3,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/bone",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105858,
			"len": 88,
			"w": 7,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/axe-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1105946,
			"len": 88,
			"w": 11,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/bone-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106034,
			"len": 72,
			"w": 7,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/club-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106106,
			"len": 80,
			"w": 8,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/sword2-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106186,
			"len": 73,
			"w": 6,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/whip-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106259,
			"len": 68,
			"w": 3,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/big-sword-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106327,
			"len": 88,
			"w": 7,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/fork-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106415,
			"len": 88,
			"w": 7,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/rapier-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106503,
			"len": 95,
			"w": 9,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/ninjaku-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106598,
			"len": 64,
			"w": 3,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/hammer-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106662,
			"len": 85,
			"w": 9,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/sword-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106747,
			"len": 73,
			"w": 6,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/magic-wand-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106820,
			"len": 70,
			"w": 5,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/axe-tool-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106890,
			"len": 85,
			"w": 9,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/stick-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1106975,
			"len": 64,
			"w": 3,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/lance-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107039,
			"len": 88,
			"w": 6,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/pickaxe-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107127,
			"len": 88,
			"w": 11,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/katana-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107215,
			"len": 70,
			"w": 6,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/lance2-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107285,
			"len": 96,
			"w": 7,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/book-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107381,
			"len": 94,
			"w": 12,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/weapon/sai-in-hand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107475,
			"len": 72,
			"w": 7,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/anvil",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107547,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1107715,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1108043,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1108371,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1108699,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-ninja",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1109027,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-ninja-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1109355,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-ninja-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1109683,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-ninja-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1110011,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-ninja-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1110339,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-samurai-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1110667,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-samurai-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1110995,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-samurai-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1111323,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/armor-samurai-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1111651,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/arrow2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1111979,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/axe",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1112307,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bandage",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1112475,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bandage-blood",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1112803,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bandage-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1113131,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bandage-old",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1113459,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/belt",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1113787,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/belt-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1114115,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/belt-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1114443,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/belt-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1114771,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/belt-pouch",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1115099,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/belt-pouch-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1115427,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/belt-pouch-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1115755,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-darkness",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1116083,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-death",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1116411,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-fire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1116739,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-ice",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1117067,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-light",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1117395,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1117723,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-rock",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1118051,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-thunder",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1118379,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/book-wind",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1118707,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/boots",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1119035,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/boots-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1119363,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/boots-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1119691,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/boots-winged",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1120019,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bracelet-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1120347,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bracelet-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1120675,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bracelet-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1121003,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bracelet-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1121331,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/bracelet-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1121659,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/cape-damaged",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1121987,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/cape-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1122315,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/cape-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1122643,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/cape-patched",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1122971,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/cape-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1123299,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/cape-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1123627,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/earring-pearl-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1123955,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/earring-pearl-blue-double",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1124283,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/earring-pearl-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1124611,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/earring-pearl-red-double",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1124939,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/fez",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1125267,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/fez-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1125595,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/fez-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1125923,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-knight-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1126251,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-knight-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1126579,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-knight-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1126907,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-knight-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1127235,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-spike-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1127563,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-spike-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1127891,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-spike-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1128219,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gauntlet-spike-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1128547,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/geta-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1128875,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/geta-wood",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1129203,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/geta-wood-clear",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1129531,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/glasses",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1129859,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gloves",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1130187,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gloves-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1130515,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gloves-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1130843,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/gloves-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1131171,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hammer",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1131499,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1131667,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1131995,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-douli",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1132323,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-douli-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1132651,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-douli-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1132979,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-douli-dotted",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1133307,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-elf-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1133635,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-elf-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1133963,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-elf-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1134291,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-elf-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1134619,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-elf-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1134947,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-round-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1135275,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-round-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1135603,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-round-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1135931,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-round-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1136259,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-round-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1136587,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-top-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1136915,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-top-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1137243,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-top-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1137571,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-witch",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1137899,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-witch-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1138227,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-witch-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1138555,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hat-witch-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1138883,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/headband-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1139211,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/headband-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1139539,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/headband-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1139867,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/headband-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1140195,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-gladiator-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1140523,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-gladiator-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1140851,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-gladiator-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1141179,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-gladiator-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1141507,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-horn-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1141835,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-horn-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1142163,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-horn-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1142491,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-horn-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1142819,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-knight-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1143147,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-knight-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1143475,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-knight-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1143803,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-knight-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1144131,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-round-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1144459,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-round-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1144787,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-round-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1145115,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-round-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1145443,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-samurai-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1145771,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-samurai-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1146099,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-samurai-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1146427,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-samurai-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1146755,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-solid-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1147083,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-solid-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1147411,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-solid-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1147739,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-solid-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1148067,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-spike-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1148395,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-spike-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1148723,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-spike-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1149051,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/helmet-spike-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1149379,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hoe",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1149707,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1149875,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1150203,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1150531,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1150859,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-ninja-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1151187,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-ninja-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1151515,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-ninja-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1151843,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-ninja-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1152171,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-ninja-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1152499,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-ninja-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1152827,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-ninja-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1153155,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1153483,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-shinobi-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1153811,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-shinobi-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1154139,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-shinobi-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1154467,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-shinobi-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1154795,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-shinobi-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1155123,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-shinobi-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1155451,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-snow-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1155779,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-snow-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1156107,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-snow-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1156435,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-snow-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1156763,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-snow-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1157091,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-snow-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1157419,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1157747,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hood-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1158075,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/hook",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1158403,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/kimono-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1158731,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/kimono-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1159059,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/kimono-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1159387,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/kimono-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1159715,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/kimono-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1160043,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/kimono-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1160371,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/kunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1160699,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/magic-sword",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1161027,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mask-frog",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1161355,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mask-frog-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1161683,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mask-frog-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1162011,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mask-raccoon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1162339,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mask-raccoon-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1162667,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mask-wolf-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1162995,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mask-wolf-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1163323,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mitten",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1163651,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mitten-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1163979,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mitten-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1164307,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/mitten-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1164635,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1164963,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-jewel-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1165291,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-jewel-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1165619,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-jewel-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1165947,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-jewel-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1166275,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-jewel-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1166603,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-kunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1166931,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pendant-water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1167259,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pickaxe",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1167587,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pin-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1167755,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pin-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1168083,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pin-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1168411,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pin-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1168739,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/pin-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1169067,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/poncho-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1169395,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/poncho-damaged",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1169723,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/poncho-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1170051,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/poncho-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1170379,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/poncho-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1170707,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/repair",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1171035,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-jewel-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1171363,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-jewel-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1171691,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-jewel-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1172019,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-jewel-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1172347,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-jewel-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1172675,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-pearl-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1173003,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-pearl-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1173331,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-pearl-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1173659,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-pearl-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1173987,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-shuriken-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1174315,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-shuriken-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1174643,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-shuriken-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1174971,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-shurinken-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1175299,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-skull-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1175627,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-skull-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1175955,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-skull-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1176283,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-skull-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1176611,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-spike-bramble",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1176939,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-spike-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1177267,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-spike-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1177595,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/ring-spike-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1177923,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/scarf-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1178251,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/scarf-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1178579,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/scarf-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1178907,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/scarf-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1179235,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/scarf-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1179563,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/scythe",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1179891,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shield",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1180219,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1180547,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1180875,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1181203,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1181531,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-ninja",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1181859,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-ninja-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1182187,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-ninja-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1182515,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-ninja-leather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1182843,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-ninja-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1183171,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shoes-ninja-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1183499,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shovel",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1183827,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/shuriken2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1183995,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/sickle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1184323,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/sunglasses",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1184491,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/sword2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1184819,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/sword",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1185147,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1185475,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1185803,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1186131,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1186459,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-jewel-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1186787,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-jewel-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1187115,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-jewel-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1187443,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-jewel-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1187771,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-jewel-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1188099,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tiara-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1188427,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tunic",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1188755,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tunic-damaged",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1189083,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tunic-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1189411,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tunic-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1189739,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/tunic-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1190067,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/turban-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1190395,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/turban-dark",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1190723,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/turban-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1191051,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/turban-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1191379,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/equip/watering-can",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1191707,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/big-treasure-chest",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1191875,
			"len": 264,
			"w": 16,
			"h": 14,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/item/gold-coin",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1192139,
			"len": 68,
			"w": 7,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/gold-cup",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1192207,
			"len": 95,
			"w": 9,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/gold-key",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1192302,
			"len": 88,
			"w": 12,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/little-treasure-chest",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1192390,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/item/money",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1192686,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/silver-coin",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1193014,
			"len": 58,
			"w": 6,
			"h": 6,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/silver-cup",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1193072,
			"len": 95,
			"w": 9,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/silver-key",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1193167,
			"len": 88,
			"w": 12,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/coin2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1193255,
			"len": 240,
			"w": 10,
			"h": 10,
			"frames": 4,
			"fmt": 4,
			"note": ["回るコイン (4 コマ)", "Spinning coin (4 frames)"]
		},
		{
			"name": "ninja/item/alchemy-circle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1193495,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/arrow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1193823,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bag",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1193991,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bar-copper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1194159,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bar-gold",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1194319,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bar-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1194479,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bar-mithril",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1194639,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bar-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1194799,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bar-silver",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1194959,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bomb",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1195119,
			"len": 118,
			"w": 12,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/book",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1195237,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/branch",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1195405,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/bush",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1195573,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/caltrop",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1195901,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/clover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1196069,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/crate-dynamite",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1196397,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/crate-empty",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1196565,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/dice-4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1196725,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/dice-6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1196893,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/dice-8",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1197061,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/dice-20",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1197229,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/downgrade",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1197397,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/dynamite",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1197725,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/empty-pot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1197893,
			"len": 95,
			"w": 9,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/explosion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1197988,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/feather",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1198316,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/gem-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1198484,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/gem-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1198652,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/gem-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1198820,
			"len": 160,
			"w": 15,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/gem-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1198980,
			"len": 138,
			"w": 14,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/gourd",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1199118,
			"len": 138,
			"w": 14,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/grass",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1199256,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/heal",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1199424,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/heart",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1199752,
			"len": 80,
			"w": 9,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/hit",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1199832,
			"len": 168,
			"w": 15,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/hourglass",
			"pack": "ninja",
			"kind": "sprite",
			"off": 12e5,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/interact2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1200168,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/interact",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1200496,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/kunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1200664,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/letter2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1200832,
			"len": 82,
			"w": 12,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/letter3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1200914,
			"len": 82,
			"w": 12,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/letter",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1200996,
			"len": 94,
			"w": 12,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/life-pot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1201090,
			"len": 95,
			"w": 9,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/log",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1201185,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/medipack",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1201513,
			"len": 90,
			"w": 10,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/milk-pot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1201603,
			"len": 95,
			"w": 9,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/mirror",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1201698,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/money-bag",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1202026,
			"len": 145,
			"w": 14,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/moon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1202171,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/note",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1202499,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/pan-flute",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1202827,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/paper",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1202995,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1203323,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/pot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1203651,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/punch",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1203979,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/rock",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1204307,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/scroll",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1204475,
			"len": 138,
			"w": 14,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/scroll-empty",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1204613,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/scroll-fire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1204781,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/scroll-ice",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1204949,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/scroll-plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1205117,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/scroll-rock",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1205285,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/scroll-thunder",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1205453,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/shuriken",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1205621,
			"len": 160,
			"w": 15,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/skull",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1205781,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/stamp",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1206109,
			"len": 85,
			"w": 9,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/sun",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1206194,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/talk",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1206522,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/upgrade",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1206850,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/vision",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1207178,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1207506,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/water-canon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1207834,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/water-pot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1208162,
			"len": 95,
			"w": 9,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/item/resource-water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1208257,
			"len": 138,
			"w": 14,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-1",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1208395,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1208526,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1208657,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1208788,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-5",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1208919,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209050,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-7",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209181,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-8",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209312,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-9",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209443,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-10",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209574,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-11",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209705,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-12",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209836,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-13",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1209967,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-14",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1210098,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-15",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1210229,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-16",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1210360,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-17",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1210491,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-18",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1210622,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-19",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1210753,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-20",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1210884,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-21",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211015,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-22",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211146,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-23",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211277,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-24",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211408,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-25",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211539,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-26",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211670,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-27",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211801,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-28",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1211932,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-29",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212063,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/emote-30",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212194,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-0",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212325,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-1",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212456,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212587,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212718,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212849,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-5",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1212980,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1213111,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-7",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1213242,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-8",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1213373,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-9",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1213504,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-a",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1213635,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-alt",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1213766,
			"len": 170,
			"w": 20,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-b",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1213936,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-c",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1214067,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-ctrl",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1214198,
			"len": 209,
			"w": 26,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-d",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1214407,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-delete",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1214538,
			"len": 170,
			"w": 20,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-down",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1214708,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-e",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1214839,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-enter",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1214970,
			"len": 193,
			"w": 17,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-escape",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1215163,
			"len": 157,
			"w": 18,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f1",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1215320,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1215451,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1215582,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f4",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1215713,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f5",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1215844,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f6",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1215975,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f7",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1216106,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f8",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1216237,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f9",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1216368,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f10",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1216499,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f11",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1216630,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f12",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1216761,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-f",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1216892,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-g",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217023,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-h",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217154,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-i",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217285,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-j",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217416,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-k",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217547,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-l",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217678,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-left",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217809,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-m",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1217940,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-n",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218071,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-o",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218202,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-p",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218333,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-q",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218464,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-r",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218595,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-right",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218726,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-s",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218857,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-shift",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1218988,
			"len": 235,
			"w": 30,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-space",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1219223,
			"len": 261,
			"w": 33,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-t",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1219484,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-tab",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1219615,
			"len": 183,
			"w": 22,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-u",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1219798,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-up",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1219929,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-v",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1220060,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-w",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1220191,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-x",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1220322,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-y",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1220453,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/key-z",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1220584,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/heart-2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1220715,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4,
			"note": ["ハート (コマ 0 満タン 〜 空)", "Heart (frame 0 full to empty)"]
		},
		{
			"name": "ninja/ui/heart-3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1221267,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4,
			"note": ["ハート (コマ 0 満タン 〜 空)", "Heart (frame 0 full to empty)"]
		},
		{
			"name": "ninja/ui/heart",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1221819,
			"len": 680,
			"w": 16,
			"h": 16,
			"frames": 5,
			"fmt": 4,
			"note": ["ハート (コマ 0 満タン 〜 空)", "Heart (frame 0 full to empty)"]
		},
		{
			"name": "ninja/ui/spell-alchemy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1222499,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-alchemy-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1222827,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-ammokunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1223155,
			"len": 150,
			"w": 22,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-ammo-skill",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1223305,
			"len": 150,
			"w": 22,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-ammo-special",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1223455,
			"len": 100,
			"w": 11,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-amulet",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1223555,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-amulet-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1223883,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-armor",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1224211,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-armor-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1224539,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/ui-arrow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1224867,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-arrow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1224998,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-arrow-left",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1225326,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-arrow-left-hover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1225494,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-arrow-right",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1225662,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-arrow-right-hover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1225830,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-arrow-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1225998,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-attack-upgrade",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1226326,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-attack-upgrade-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1226654,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-background-bag",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1226982,
			"len": 1258,
			"w": 42,
			"h": 58,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-background-bamboo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1228240,
			"len": 992,
			"w": 34,
			"h": 56,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-background-bamboo",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1229232,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-background-bottle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1229784,
			"len": 1048,
			"w": 32,
			"h": 63,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-background-flask",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1230832,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-background-iron2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1231384,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-background-iron",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1231936,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-background-metal",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1232488,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-background-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1233040,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-background-scroll",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1233592,
			"len": 1298,
			"w": 38,
			"h": 66,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-background-wood",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1234890,
			"len": 992,
			"w": 34,
			"h": 56,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-background-wood",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1235882,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-darkness",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1236434,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-darkness-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1236762,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-death",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1237090,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-death-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1237418,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-fire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1237746,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-fire-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1238074,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-ice",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1238402,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-ice-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1238730,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-light",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1239058,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-light-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1239386,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1239714,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-plant-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1240042,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-rock",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1240370,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-rock-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1240698,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-thunder",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1241026,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-thunder-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1241354,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-wind",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1241682,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-book-wind-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1242010,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-boot",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1242338,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-boot-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1242666,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-checked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1242994,
			"len": 222,
			"w": 26,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-checked-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1243216,
			"len": 222,
			"w": 26,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1243438,
			"len": 104,
			"w": 16,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-hover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1243542,
			"len": 104,
			"w": 16,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-normal",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1243646,
			"len": 104,
			"w": 16,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-pressed",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1243750,
			"len": 104,
			"w": 16,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-unchecked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1243854,
			"len": 222,
			"w": 26,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-button-unchecked-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1244076,
			"len": 222,
			"w": 26,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-down",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1244298,
			"len": 193,
			"w": 17,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-lb",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1244491,
			"len": 139,
			"w": 17,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-left",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1244630,
			"len": 193,
			"w": 17,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-lt",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1244823,
			"len": 157,
			"w": 17,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-minus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1244980,
			"len": 75,
			"w": 14,
			"h": 5,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-plus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1245055,
			"len": 131,
			"w": 14,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-rb",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1245186,
			"len": 139,
			"w": 17,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-right",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1245325,
			"len": 193,
			"w": 17,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-rt",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1245518,
			"len": 157,
			"w": 17,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-button-up",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1245675,
			"len": 193,
			"w": 17,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-y-button-y",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1245868,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-camouflage",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1246028,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-camouflage-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1246356,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-checked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1246684,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-checked-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1246852,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-choice-box",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1247020,
			"len": 680,
			"w": 64,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-cook",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1247700,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-cook-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1248028,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-counter",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1248356,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-counter-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1248684,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-cut",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1249012,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-cut-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1249340,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-death",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1249668,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-death-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1249996,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-defense-upgrade",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1250324,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-defense-upgrade-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1250652,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-dialog-box",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1250980,
			"len": 8744,
			"w": 300,
			"h": 58,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-dialog-box-faceset",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1259724,
			"len": 8744,
			"w": 300,
			"h": 58,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-dialog-info",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1268468,
			"len": 684,
			"w": 80,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-dialogue-box-simple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1269152,
			"len": 9524,
			"w": 316,
			"h": 60,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-b-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1278676,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-x-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1278836,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-a-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1278996,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-y-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1279156,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-dish",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1279316,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-dish-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1279644,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-downgrade",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1279972,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-downgrade-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1280300,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-dpad",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1280628,
			"len": 152,
			"w": 15,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-dpad-down",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1280780,
			"len": 160,
			"w": 15,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-dpad-left",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1280940,
			"len": 152,
			"w": 16,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-dpad-right",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1281092,
			"len": 152,
			"w": 16,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-dpad-up",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1281244,
			"len": 168,
			"w": 15,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-explosion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1281412,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-explosion-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1281740,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-faceset-box",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1282068,
			"len": 1192,
			"w": 48,
			"h": 48,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-fireball",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1283260,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-fireball-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1283588,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-guard",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1283916,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-guard-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1284244,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-h-slidder-grabber",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1284572,
			"len": 117,
			"w": 13,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-h-slidder-grabber-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1284689,
			"len": 117,
			"w": 13,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-h-slidder-grabber-hover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1284806,
			"len": 117,
			"w": 13,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-harvest",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1284923,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-harvest-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1285251,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-heal",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1285579,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-heal-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1285907,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-helmet",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1286235,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-helmet-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1286563,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-hook",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1286891,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-hook-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1287219,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-a-hovered",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1287547,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-x-hovered",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1287707,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-b-hovered",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1287867,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-y-hovered",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1288027,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/input-icon-gamepad",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1288187,
			"len": 200,
			"w": 19,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-icon-heart",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1288387,
			"len": 124,
			"w": 14,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/input-icon-keyboard",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1288511,
			"len": 190,
			"w": 20,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/input-icon-mouse",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1288701,
			"len": 120,
			"w": 9,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-a-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1288821,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-x-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1288981,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-b-idle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1289141,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-interact",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1289301,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-interact-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1289629,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-inventory-cell",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1289957,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-joystick-left",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1290125,
			"len": 184,
			"w": 15,
			"h": 18,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-joystick-left-pressed",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1290309,
			"len": 216,
			"w": 15,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-joystick-right",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1290525,
			"len": 184,
			"w": 15,
			"h": 18,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-joystick-right-pressed",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1290709,
			"len": 216,
			"w": 15,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-kunai",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1290925,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-kunai-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1291253,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-life-bar-mini-progress",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1291581,
			"len": 76,
			"w": 18,
			"h": 4,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-life-bar-mini-under",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1291657,
			"len": 76,
			"w": 18,
			"h": 4,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-luck-upgrade",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1291733,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-luck-upgrade-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1292061,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-magic-weapon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1292389,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-magic-weapon-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1292717,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-mine",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1293045,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-mine-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1293373,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-mist",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1293701,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-mist-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1294029,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-money",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1294357,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-money-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1294685,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-moon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1295013,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-moon-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1295341,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/mouse-mouse",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1295669,
			"len": 200,
			"w": 15,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/mouse-mouse-button-left",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1295869,
			"len": 200,
			"w": 15,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/mouse-mouse-button-middle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1296069,
			"len": 200,
			"w": 15,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/mouse-mouse-button-right",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1296269,
			"len": 200,
			"w": 15,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/mouse-mouse-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1296469,
			"len": 200,
			"w": 15,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/mouse-mouse-wheel-down",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1296669,
			"len": 200,
			"w": 15,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/mouse-mouse-wheel-up",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1296869,
			"len": 232,
			"w": 15,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-necromancy",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1297101,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-necromancy-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1297429,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-bg",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1297757,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-bg-2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1297925,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-focus",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1298093,
			"len": 72,
			"w": 8,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-panel",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1298165,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-panel-2",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1298333,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-panel-3",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1298501,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-panel-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1298669,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-nine-path-panel-interior",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1298837,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-no-button",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1299005,
			"len": 248,
			"w": 26,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-orb-darkness",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1299253,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-orb-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1299581,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-orb-fire",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1299909,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-orb-light",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1300237,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-orb-plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1300565,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-orb-water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1300893,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-over",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1301221,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-permutation",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1301773,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-permutation-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1302101,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1302429,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-plant-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1302757,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-potion",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1303085,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-potion-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1303413,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-b-pressed",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1303741,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-a-pressed",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1303901,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-y-pressed",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1304061,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/button-x-pressed",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1304221,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-progress-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1304381,
			"len": 282,
			"w": 22,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-progress-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1304663,
			"len": 282,
			"w": 22,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-progress-health",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1304945,
			"len": 282,
			"w": 22,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-progress-health",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1305227,
			"len": 480,
			"w": 22,
			"h": 40,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-progress-mana",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1305707,
			"len": 282,
			"w": 22,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-progress-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1305989,
			"len": 282,
			"w": 22,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-rectangle-progress-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1306271,
			"len": 480,
			"w": 22,
			"h": 40,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-progress-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1306751,
			"len": 282,
			"w": 22,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/receptacle-sphere-progress-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1307033,
			"len": 282,
			"w": 22,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-punch",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1307315,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-punch-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1307643,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-radio-checked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1307971,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-radio-checked-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1308139,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-radio-unchecked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1308307,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-radio-unchecked-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1308475,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-rain",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1308643,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-rain-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1308971,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-repair",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1309299,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-repair-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1309627,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-ring",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1309955,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-ring-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1310283,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-rock-spike",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1310611,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-rock-spike-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1310939,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-scroll",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1311267,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-scroll-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1311595,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-select",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1311923,
			"len": 157,
			"w": 26,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-shuriken",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1312080,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/items-and-weapon-shuriken-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1312408,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-sing",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1312736,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-sing-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1313064,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-slider-progress",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1313392,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-slider-progress-hover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1313560,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-snow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1313728,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-snow-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1314056,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/gamepad-start",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1314384,
			"len": 157,
			"w": 26,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-sun",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1314541,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/meteo-sun-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1314869,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-tab",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1315197,
			"len": 136,
			"w": 16,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-tab-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1315333,
			"len": 136,
			"w": 16,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-tab-hover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1315469,
			"len": 136,
			"w": 16,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-tab-selected",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1315605,
			"len": 136,
			"w": 16,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-tab-unselected",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1315741,
			"len": 136,
			"w": 16,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-talk",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1315877,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-talk-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1316205,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-unchecked",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1316533,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-unchecked-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1316701,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-upgrade",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1316869,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-upgrade-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1317197,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-v-slidder-grabber",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1317525,
			"len": 118,
			"w": 11,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-v-slidder-grabber-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1317643,
			"len": 118,
			"w": 11,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/theme-wood-v-slidder-grabber-hover",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1317761,
			"len": 118,
			"w": 11,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-vision",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1317879,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-vision-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1318207,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-water",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1318535,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-water-canon",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1318863,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/spell-water-canon-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1319191,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/job-and-action-water-disabled",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1319519,
			"len": 328,
			"w": 24,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/ui/dialog-yes-button",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1319847,
			"len": 248,
			"w": 26,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/deco/waterfall-bottom-sheet",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1320095,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-black",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1320519,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-blue",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1321071,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-brown",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1321623,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-gray",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1322175,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-green",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1322727,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-red",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1323279,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-white",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1323831,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flag-yellow",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1324383,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/conveyor-belt-left",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1324935,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/deco/conveyor-belt-middle",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1325231,
			"len": 296,
			"w": 8,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/waterfall-middle-sheet",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1325527,
			"len": 680,
			"w": 16,
			"h": 16,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/deco/mill-propeller-a",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1326207,
			"len": 8232,
			"w": 64,
			"h": 64,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/mill-propeller-b",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1334439,
			"len": 8232,
			"w": 64,
			"h": 64,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/quick-sand",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1342671,
			"len": 4136,
			"w": 32,
			"h": 32,
			"frames": 8,
			"fmt": 4
		},
		{
			"name": "ninja/deco/conveyor-belt-right",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1346807,
			"len": 296,
			"w": 16,
			"h": 16,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/deco/plant",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1347103,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/flower",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1347655,
			"len": 120,
			"w": 10,
			"h": 8,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "ninja/deco/water-ripples",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1347775,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/water-ripples-purple",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1348327,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "ninja/deco/waterfall-top-sheet",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1348879,
			"len": 680,
			"w": 16,
			"h": 16,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "ninja/deco/water-mill-watermill-a",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1349559,
			"len": 1876,
			"w": 34,
			"h": 36,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/deco/water-mill-watermill-b",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1351435,
			"len": 1876,
			"w": 34,
			"h": 36,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "ninja/vehicle/boat",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1353311,
			"len": 1324,
			"w": 80,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/vehicle/crane",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1354635,
			"len": 652,
			"w": 33,
			"h": 36,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/vehicle/fish-net",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1355287,
			"len": 465,
			"w": 33,
			"h": 25,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/vehicle/fish-net-full",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1355752,
			"len": 465,
			"w": 33,
			"h": 25,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/vehicle/sail",
			"pack": "ninja",
			"kind": "sprite",
			"off": 1356217,
			"len": 685,
			"w": 30,
			"h": 43,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "ninja/tiles-field",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1356902,
			"len": 65292,
			"w": 16,
			"h": 16,
			"frames": 253,
			"fmt": 8,
			"note": ["屋外 (家・木・岩・池・砂地・草地・畑)", "Outdoor (houses, trees, rocks, pond, sand, grass, fields)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 28,
				"rows": 18,
				"cells": [
					0,
					1,
					1,
					2,
					3,
					4,
					4,
					5,
					0,
					1,
					1,
					2,
					6,
					7,
					8,
					9,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					15,
					16,
					17,
					11,
					11,
					18,
					19,
					20,
					20,
					21,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					100,
					101,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					255,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					255,
					119,
					129,
					130,
					131,
					123,
					132,
					133,
					134,
					135,
					136,
					72,
					73,
					72,
					74,
					75,
					73,
					76,
					77,
					76,
					78,
					79,
					77,
					80,
					81,
					82,
					83,
					84,
					255,
					137,
					138,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					91,
					93,
					94,
					92,
					95,
					96,
					97,
					98,
					99,
					255,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					173,
					174,
					175,
					176,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					176,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					232,
					237,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					238,
					239,
					240,
					241,
					242,
					243,
					244,
					245,
					150,
					246,
					247,
					248,
					249,
					151,
					250,
					251,
					252
				]
			}
		},
		{
			"name": "ninja/tiles-dungeon",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1422194,
			"len": 63244,
			"w": 16,
			"h": 16,
			"frames": 245,
			"fmt": 8,
			"note": ["屋内・ダンジョン (4 色の床と壁・家具)", "Indoor / dungeon (floors and walls in 4 colors, furniture)"],
			"tiles": {
				"col0": 0,
				"row0": 30,
				"cols": 28,
				"rows": 10,
				"cells": [
					0,
					1,
					1,
					2,
					1,
					3,
					4,
					5,
					6,
					6,
					7,
					6,
					8,
					9,
					10,
					11,
					11,
					12,
					11,
					13,
					14,
					15,
					16,
					17,
					18,
					17,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					21,
					49,
					50,
					51,
					52,
					26,
					53,
					28,
					54,
					55,
					56,
					57,
					33,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					21,
					73,
					74,
					75,
					76,
					26,
					24,
					28,
					77,
					78,
					79,
					80,
					33,
					31,
					81,
					82,
					83,
					84,
					85,
					86,
					38,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					68,
					146,
					147,
					148,
					149,
					123,
					150,
					151,
					152,
					153,
					154,
					155,
					130,
					156,
					157,
					158,
					159,
					160,
					161,
					137,
					162,
					163,
					164,
					165,
					166,
					167,
					144,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					255,
					255,
					255,
					255,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					255,
					255,
					255,
					255,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243,
					244,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/elements",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1485438,
			"len": 2604,
			"w": 16,
			"h": 16,
			"frames": 20,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 9,
				"rows": 3,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					255,
					255,
					16,
					17,
					255,
					255,
					255,
					18,
					19,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/pipes",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1488042,
			"len": 5420,
			"w": 16,
			"h": 16,
			"frames": 42,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 15,
				"rows": 3,
				"cells": [
					0,
					1,
					2,
					3,
					255,
					4,
					5,
					6,
					7,
					255,
					8,
					9,
					10,
					11,
					255,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41
				]
			}
		},
		{
			"name": "ninja/tiles/bed",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1493462,
			"len": 31756,
			"w": 16,
			"h": 16,
			"frames": 122,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 14,
				"rows": 12,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					255,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					255,
					26,
					27,
					28,
					29,
					30,
					31,
					255,
					32,
					33,
					255,
					255,
					255,
					255,
					255,
					34,
					35,
					36,
					37,
					38,
					39,
					255,
					34,
					35,
					36,
					40,
					41,
					42,
					255,
					43,
					44,
					45,
					46,
					47,
					48,
					255,
					49,
					50,
					45,
					51,
					52,
					53,
					255,
					54,
					55,
					56,
					57,
					255,
					255,
					255,
					58,
					59,
					60,
					61,
					255,
					255,
					255,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					255,
					96,
					97,
					98,
					99,
					100,
					101,
					255,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					116,
					117,
					118,
					119,
					120,
					121,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/camp",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1525218,
			"len": 42764,
			"w": 16,
			"h": 16,
			"frames": 165,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 23,
				"rows": 9,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					255,
					255,
					14,
					15,
					16,
					17,
					18,
					255,
					255,
					19,
					20,
					255,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					255,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					56,
					77,
					78,
					78,
					78,
					78,
					78,
					79,
					62,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					78,
					78,
					78,
					78,
					78,
					78,
					78,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					78,
					111,
					112,
					78,
					78,
					78,
					78,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					78,
					78,
					78,
					78,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					128,
					148,
					129,
					131,
					148,
					148,
					132,
					255,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					255,
					255,
					255,
					163,
					164,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/desert",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1567982,
			"len": 54284,
			"w": 16,
			"h": 16,
			"frames": 210,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 20,
				"rows": 12,
				"cells": [
					0,
					1,
					2,
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					3,
					4,
					7,
					8,
					9,
					6,
					10,
					11,
					12,
					255,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					255,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					38,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					255,
					255,
					255,
					61,
					40,
					41,
					38,
					62,
					63,
					41,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					82,
					83,
					84,
					255,
					255,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					255,
					111,
					112,
					255,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					255,
					74,
					77,
					255,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					255,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					145,
					148,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					164,
					167,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209
				]
			}
		},
		{
			"name": "ninja/tiles/dungeon",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1622266,
			"len": 6924,
			"w": 16,
			"h": 16,
			"frames": 25,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 4,
				"cells": [
					0,
					1,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					2,
					3,
					4,
					5,
					6,
					7,
					255,
					255,
					255,
					255,
					255,
					255,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					255,
					255,
					255,
					255,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/element",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1629190,
			"len": 37900,
			"w": 16,
			"h": 16,
			"frames": 146,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 16,
				"rows": 15,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					255,
					255,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					255,
					53,
					255,
					255,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					255,
					255,
					255,
					255,
					67,
					68,
					69,
					70,
					71,
					72,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					255,
					255,
					255,
					255,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					255,
					255,
					255,
					255,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					255,
					255,
					255,
					255,
					255,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					255,
					255,
					255,
					255,
					255,
					255,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					138,
					139,
					140,
					141,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					142,
					143,
					144,
					145,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/field",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1667090,
			"len": 8364,
			"w": 16,
			"h": 16,
			"frames": 65,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 5,
				"rows": 15,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					255,
					255,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					255,
					255,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					255,
					255,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					255,
					255,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/floor1",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1675454,
			"len": 61196,
			"w": 16,
			"h": 16,
			"frames": 237,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 22,
				"rows": 14,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					255,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					255,
					30,
					21,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					255,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					255,
					255,
					85,
					86,
					87,
					88,
					89,
					255,
					255,
					83,
					84,
					255,
					255,
					90,
					91,
					92,
					93,
					94,
					255,
					255,
					95,
					96,
					97,
					98,
					99,
					255,
					255,
					255,
					255,
					255,
					255,
					100,
					101,
					102,
					103,
					104,
					255,
					255,
					255,
					255,
					255,
					255,
					105,
					106,
					107,
					108,
					109,
					110,
					255,
					255,
					255,
					255,
					255,
					111,
					112,
					113,
					114,
					115,
					116,
					255,
					255,
					255,
					255,
					255,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					255,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					255,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					255,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					255,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					255,
					255,
					210,
					211,
					255,
					148,
					212,
					213,
					214,
					215,
					216,
					255,
					255,
					217,
					218,
					219,
					203,
					204,
					255,
					255,
					255,
					255,
					255,
					255,
					220,
					221,
					222,
					223,
					224,
					255,
					255,
					255,
					255,
					255,
					255,
					225,
					226,
					227,
					228,
					229,
					230,
					255,
					255,
					255,
					255,
					255,
					231,
					232,
					233,
					234,
					235,
					236,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/floor2",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1736650,
			"len": 27180,
			"w": 16,
			"h": 16,
			"frames": 212,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 14,
				"cols": 22,
				"rows": 12,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					255,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					255,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					255,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					255,
					21,
					86,
					87,
					88,
					89,
					90,
					255,
					255,
					91,
					92,
					255,
					31,
					93,
					94,
					95,
					96,
					97,
					255,
					255,
					98,
					99,
					100,
					101,
					102,
					255,
					255,
					255,
					255,
					255,
					255,
					103,
					104,
					105,
					106,
					107,
					255,
					255,
					255,
					255,
					255,
					255,
					108,
					109,
					110,
					111,
					112,
					113,
					255,
					255,
					255,
					255,
					255,
					114,
					115,
					116,
					117,
					118,
					119,
					255,
					255,
					255,
					255,
					255,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					255,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					255,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					255,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					255,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					255,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					255,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					21,
					255,
					255,
					255,
					202,
					203,
					204,
					205,
					206,
					255,
					255,
					255,
					255,
					255,
					255,
					207,
					208,
					209,
					210,
					211,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/floor-b",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1763830,
			"len": 6188,
			"w": 16,
			"h": 16,
			"frames": 48,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 11,
				"rows": 7,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					255,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					255,
					255,
					255,
					255,
					42,
					43,
					44,
					45,
					46,
					255,
					255,
					47,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/floor-detail",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1770018,
			"len": 8972,
			"w": 16,
			"h": 16,
			"frames": 33,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 16,
				"rows": 5,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/hole",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1778990,
			"len": 6060,
			"w": 16,
			"h": 16,
			"frames": 47,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 11,
				"rows": 5,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					255,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					255,
					255,
					255,
					255,
					42,
					43,
					44,
					45,
					46,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/house1",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1785050,
			"len": 62988,
			"w": 16,
			"h": 16,
			"frames": 244,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 33,
				"rows": 9,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					5,
					6,
					0,
					1,
					2,
					3,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					255,
					255,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					31,
					32,
					26,
					27,
					28,
					29,
					33,
					34,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					255,
					255,
					255,
					255,
					255,
					255,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					255,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					255,
					144,
					145,
					146,
					255,
					255,
					255,
					255,
					255,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					255,
					154,
					155,
					156,
					105,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					255,
					169,
					170,
					171,
					255,
					255,
					255,
					255,
					255,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					255,
					179,
					180,
					181,
					137,
					157,
					182,
					102,
					103,
					104,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					255,
					190,
					191,
					192,
					255,
					255,
					255,
					255,
					255,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					255,
					200,
					201,
					202,
					162,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					255,
					215,
					216,
					217,
					218,
					219,
					220,
					255,
					255,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					255,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					255,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243
				]
			}
		},
		{
			"name": "ninja/tiles/house2",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1848038,
			"len": 58124,
			"w": 16,
			"h": 16,
			"frames": 225,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 9,
				"cols": 33,
				"rows": 8,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					255,
					255,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					255,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					64,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					255,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					50,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					119,
					122,
					123,
					119,
					124,
					255,
					255,
					255,
					255,
					255,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					155,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					114,
					115,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					255,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					255,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224
				]
			}
		},
		{
			"name": "ninja/tiles/house3",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1906162,
			"len": 39436,
			"w": 16,
			"h": 16,
			"frames": 152,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 17,
				"cols": 33,
				"rows": 6,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					255,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					255,
					255,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					255,
					255,
					255,
					255,
					255,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					255,
					71,
					255,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					255,
					80,
					81,
					255,
					255,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					255,
					255,
					255,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					255,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					255,
					255,
					255,
					255,
					255,
					255,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					255,
					255,
					255,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					148,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					149,
					150,
					151,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/interior-floor1",
			"pack": "ninja",
			"kind": "tiles",
			"off": 1945598,
			"len": 61964,
			"w": 16,
			"h": 16,
			"frames": 240,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 22,
				"rows": 14,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					255,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					255,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					255,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					255,
					255,
					255,
					255,
					84,
					85,
					86,
					87,
					88,
					255,
					255,
					89,
					255,
					255,
					255,
					90,
					91,
					92,
					93,
					94,
					255,
					255,
					95,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					96,
					97,
					98,
					99,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					255,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					255,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					255,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					255,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					255,
					255,
					255,
					255,
					184,
					185,
					186,
					187,
					188,
					255,
					255,
					189,
					255,
					255,
					255,
					190,
					191,
					192,
					193,
					194,
					255,
					255,
					195,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					196,
					197,
					198,
					199,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					255,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					255,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					255,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/interior-floor2",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2007562,
			"len": 6956,
			"w": 16,
			"h": 16,
			"frames": 54,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 14,
				"cols": 22,
				"rows": 3,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					255,
					255,
					255,
					255,
					44,
					45,
					46,
					47,
					48,
					255,
					255,
					255,
					255,
					255,
					255,
					49,
					50,
					51,
					52,
					53,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/logic",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2014518,
			"len": 10284,
			"w": 16,
			"h": 16,
			"frames": 80,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 8,
				"rows": 10,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79
				]
			}
		},
		{
			"name": "ninja/tiles/nature1",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2024802,
			"len": 62732,
			"w": 16,
			"h": 16,
			"frames": 243,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 24,
				"rows": 15,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					14,
					15,
					255,
					255,
					255,
					255,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					255,
					255,
					255,
					255,
					255,
					36,
					37,
					255,
					255,
					38,
					39,
					255,
					255,
					40,
					41,
					255,
					255,
					42,
					43,
					255,
					255,
					44,
					45,
					255,
					255,
					44,
					45,
					255,
					2,
					46,
					47,
					3,
					0,
					48,
					49,
					1,
					50,
					51,
					52,
					53,
					12,
					54,
					55,
					13,
					14,
					56,
					57,
					15,
					14,
					56,
					57,
					15,
					18,
					58,
					59,
					19,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					35,
					255,
					4,
					5,
					255,
					255,
					8,
					9,
					255,
					255,
					8,
					9,
					255,
					255,
					79,
					80,
					255,
					255,
					81,
					82,
					255,
					255,
					255,
					255,
					255,
					4,
					83,
					84,
					5,
					8,
					85,
					86,
					9,
					8,
					87,
					88,
					9,
					89,
					90,
					91,
					80,
					92,
					93,
					94,
					82,
					255,
					255,
					255,
					255,
					20,
					95,
					96,
					21,
					24,
					97,
					98,
					25,
					26,
					99,
					100,
					27,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					255,
					255,
					255,
					255,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					255,
					117,
					118,
					119,
					255,
					120,
					121,
					255,
					122,
					123,
					255,
					255,
					255,
					255,
					255,
					255,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					255,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					255,
					255,
					255,
					255,
					255,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					255,
					255,
					155,
					156,
					157,
					158,
					159,
					255,
					160,
					161,
					255,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					255,
					255,
					172,
					173,
					255,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					255,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					255,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					255,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					255,
					218,
					219,
					220,
					221,
					222,
					255,
					255,
					255,
					255,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					255,
					234,
					235,
					255,
					236,
					237,
					238,
					239,
					240,
					255,
					241,
					242,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/nature2",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2087534,
			"len": 25868,
			"w": 16,
			"h": 16,
			"frames": 99,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 15,
				"cols": 24,
				"rows": 6,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					255,
					11,
					12,
					255,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					255,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					255,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					255,
					255,
					255,
					255,
					255,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					255,
					255,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					255,
					255,
					255,
					255,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					255,
					69,
					70,
					71,
					72,
					73,
					74,
					255,
					255,
					255,
					255,
					255,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/relief",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2113402,
			"len": 12588,
			"w": 16,
			"h": 16,
			"frames": 98,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 20,
				"rows": 12,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					43,
					44,
					45,
					46,
					47,
					48,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					92,
					93,
					94,
					95,
					96,
					97,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/relief-detail",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2125990,
			"len": 13580,
			"w": 16,
			"h": 16,
			"frames": 51,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 12,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					255,
					255,
					255,
					255,
					255,
					255,
					6,
					7,
					255,
					8,
					9,
					10,
					255,
					255,
					255,
					255,
					255,
					255,
					11,
					12,
					255,
					13,
					14,
					15,
					255,
					255,
					255,
					255,
					255,
					255,
					16,
					17,
					18,
					19,
					20,
					21,
					255,
					255,
					255,
					255,
					255,
					255,
					22,
					23,
					255,
					24,
					25,
					26,
					255,
					255,
					255,
					255,
					255,
					255,
					27,
					28,
					255,
					29,
					30,
					31,
					255,
					255,
					255,
					255,
					255,
					255,
					32,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					33,
					34,
					35,
					36,
					37,
					38,
					255,
					255,
					255,
					255,
					255,
					255,
					39,
					40,
					41,
					42,
					43,
					44,
					255,
					255,
					255,
					255,
					255,
					255,
					45,
					46,
					47,
					48,
					49,
					50,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/temple1",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2139570,
			"len": 30892,
			"w": 16,
			"h": 16,
			"frames": 241,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 20,
				"rows": 14,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					255,
					255,
					11,
					12,
					13,
					14,
					15,
					255,
					255,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					11,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					15,
					34,
					35,
					36,
					255,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					30,
					45,
					46,
					47,
					48,
					49,
					8,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					85,
					86,
					87,
					88,
					89,
					90,
					255,
					255,
					255,
					255,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					102,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					116,
					117,
					118,
					116,
					119,
					120,
					121,
					122,
					123,
					21,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					255,
					157,
					255,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					255,
					168,
					169,
					255,
					255,
					255,
					125,
					255,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					112,
					113,
					114,
					180,
					146,
					255,
					255,
					255,
					144,
					255,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					255,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					240,
					220
				]
			}
		},
		{
			"name": "ninja/tiles/temple2",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2170462,
			"len": 2476,
			"w": 16,
			"h": 16,
			"frames": 19,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 14,
				"cols": 20,
				"rows": 1,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/towers",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2172938,
			"len": 29708,
			"w": 16,
			"h": 16,
			"frames": 114,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 24,
				"rows": 6,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					12,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					83,
					9,
					10,
					11,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113
				]
			}
		},
		{
			"name": "ninja/tiles/village-abandoned",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2202646,
			"len": 57356,
			"w": 16,
			"h": 16,
			"frames": 222,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 20,
				"rows": 12,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					255,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					255,
					118,
					119,
					255,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					120,
					136,
					137,
					121,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					255,
					118,
					119,
					255,
					120,
					121,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					120,
					136,
					137,
					121,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					188,
					204,
					205,
					189,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221
				]
			}
		},
		{
			"name": "ninja/tiles/volcan",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2260002,
			"len": 5804,
			"w": 16,
			"h": 16,
			"frames": 45,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 5,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					7,
					14,
					15,
					16,
					17,
					7,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					7,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					7,
					36,
					37,
					38,
					255,
					255,
					255,
					255,
					255,
					39,
					40,
					41,
					42,
					43,
					44,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/volcano",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2265806,
			"len": 25388,
			"w": 16,
			"h": 16,
			"frames": 198,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 32,
				"rows": 17,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					255,
					255,
					255,
					255,
					255,
					52,
					53,
					54,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					55,
					56,
					57,
					58,
					59,
					60,
					255,
					255,
					255,
					255,
					255,
					255,
					61,
					62,
					63,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					255,
					255,
					74,
					75,
					76,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					255,
					255,
					87,
					88,
					89,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					100,
					101,
					102,
					101,
					103,
					104,
					105,
					106,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					107,
					108,
					109,
					110,
					111,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					255,
					119,
					120,
					114,
					121,
					122,
					123,
					124,
					255,
					125,
					126,
					127,
					128,
					122,
					123,
					124,
					255,
					119,
					129,
					127,
					130,
					122,
					123,
					124,
					255,
					131,
					103,
					103,
					132,
					133,
					134,
					135,
					255,
					136,
					103,
					103,
					137,
					138,
					139,
					140,
					255,
					141,
					103,
					103,
					142,
					138,
					139,
					140,
					255,
					143,
					103,
					103,
					144,
					138,
					139,
					140,
					255,
					145,
					146,
					147,
					148,
					255,
					149,
					255,
					255,
					150,
					151,
					152,
					153,
					255,
					154,
					255,
					255,
					150,
					155,
					156,
					153,
					255,
					154,
					255,
					255,
					150,
					157,
					158,
					153,
					255,
					154,
					255,
					255,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					255,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					255,
					166,
					167,
					168,
					173,
					170,
					171,
					172,
					255,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					255,
					255,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					255,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					255,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					255,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					255,
					188,
					255,
					255,
					189,
					190,
					191,
					255,
					255,
					192,
					255,
					255,
					193,
					194,
					195,
					255,
					255,
					192,
					255,
					255,
					193,
					194,
					195,
					255,
					255,
					192,
					255,
					255,
					193,
					194,
					195,
					255,
					255,
					255,
					255,
					255,
					255,
					196,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					197,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					197,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					197,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/wall-simple",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2291194,
			"len": 21772,
			"w": 16,
			"h": 16,
			"frames": 83,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 10,
				"rows": 11,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					255,
					11,
					12,
					13,
					14,
					255,
					15,
					16,
					17,
					18,
					255,
					19,
					20,
					21,
					22,
					255,
					23,
					24,
					25,
					26,
					255,
					255,
					255,
					27,
					28,
					255,
					255,
					255,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					40,
					40,
					40,
					40,
					40,
					40,
					40,
					40,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					255,
					62,
					63,
					64,
					65,
					255,
					66,
					67,
					68,
					69,
					255,
					255,
					255,
					70,
					71,
					255,
					255,
					255,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82
				]
			}
		},
		{
			"name": "ninja/tiles/water1",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2312966,
			"len": 64012,
			"w": 16,
			"h": 16,
			"frames": 248,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 28,
				"rows": 16,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					255,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					255,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					255,
					36,
					255,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					255,
					47,
					48,
					255,
					255,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					255,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					255,
					255,
					255,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					255,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					97,
					98,
					99,
					100,
					101,
					255,
					255,
					102,
					255,
					255,
					255,
					255,
					255,
					103,
					104,
					105,
					106,
					107,
					255,
					255,
					108,
					255,
					255,
					255,
					109,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					110,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					255,
					255,
					255,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					255,
					255,
					255,
					255,
					255,
					131,
					27,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					255,
					255,
					255,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					255,
					255,
					255,
					255,
					255,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					255,
					255,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					255,
					255,
					255,
					255,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					255,
					255,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					194,
					195,
					196,
					197,
					198,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					199,
					200,
					201,
					202,
					203,
					255,
					255,
					255,
					255,
					255,
					255,
					204,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					205,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224,
					225,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					237,
					238,
					239,
					240,
					241,
					242,
					243,
					244,
					245,
					246,
					247,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/water2",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2376978,
			"len": 1192,
			"w": 16,
			"h": 16,
			"frames": 9,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 16,
				"cols": 28,
				"rows": 1,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "ninja/tiles/world-map1",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2378170,
			"len": 60428,
			"w": 16,
			"h": 16,
			"frames": 234,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 30,
				"rows": 10,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					255,
					255,
					255,
					255,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					48,
					49,
					50,
					51,
					52,
					255,
					255,
					53,
					54,
					55,
					56,
					57,
					255,
					255,
					58,
					59,
					60,
					61,
					255,
					62,
					63,
					64,
					65,
					255,
					66,
					255,
					255,
					255,
					255,
					255,
					67,
					68,
					69,
					70,
					71,
					255,
					255,
					72,
					73,
					74,
					75,
					76,
					255,
					255,
					77,
					78,
					79,
					80,
					81,
					46,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					255,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					255,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					255,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					255,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					255,
					147,
					148,
					149,
					150,
					151,
					255,
					255,
					152,
					153,
					154,
					155,
					156,
					255,
					255,
					157,
					158,
					159,
					160,
					255,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					255,
					255,
					170,
					171,
					172,
					173,
					174,
					255,
					255,
					175,
					176,
					177,
					178,
					179,
					255,
					255,
					180,
					181,
					182,
					183,
					255,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					255,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					255,
					255,
					201,
					202,
					203,
					255,
					255,
					204,
					205,
					206,
					207,
					255,
					255,
					208,
					209,
					210,
					211,
					212,
					213,
					255,
					214,
					255,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					255,
					255,
					223,
					224,
					225,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					226,
					227,
					228,
					229,
					230,
					255,
					255,
					231,
					232,
					233
				]
			}
		},
		{
			"name": "ninja/tiles/world-map2",
			"pack": "ninja",
			"kind": "tiles",
			"off": 2438598,
			"len": 60428,
			"w": 16,
			"h": 16,
			"frames": 234,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 10,
				"cols": 30,
				"rows": 14,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					255,
					255,
					255,
					255,
					5,
					6,
					7,
					255,
					255,
					8,
					9,
					255,
					10,
					11,
					255,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					27,
					28,
					27,
					29,
					30,
					28,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					255,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					53,
					54,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					66,
					66,
					67,
					68,
					69,
					70,
					71,
					71,
					71,
					72,
					73,
					74,
					75,
					76,
					255,
					77,
					78,
					255,
					79,
					80,
					81,
					82,
					83,
					84,
					255,
					255,
					255,
					255,
					85,
					66,
					66,
					66,
					86,
					87,
					255,
					88,
					71,
					71,
					71,
					89,
					90,
					255,
					91,
					92,
					91,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					255,
					255,
					255,
					255,
					255,
					255,
					100,
					101,
					102,
					103,
					104,
					105,
					255,
					106,
					107,
					108,
					109,
					110,
					111,
					255,
					112,
					113,
					112,
					113,
					112,
					113,
					114,
					115,
					116,
					117,
					255,
					255,
					255,
					255,
					255,
					255,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					124,
					255,
					255,
					255,
					255,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					255,
					255,
					255,
					140,
					141,
					142,
					143,
					144,
					145,
					255,
					146,
					147,
					148,
					149,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					150,
					151,
					152,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					153,
					154,
					154,
					155,
					255,
					255,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					156,
					255,
					255,
					255,
					255,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					255,
					255,
					255,
					172,
					173,
					174,
					175,
					176,
					177,
					255,
					178,
					179,
					180,
					181,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					255,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					196,
					255,
					255,
					255,
					255,
					205,
					206,
					207,
					255,
					208,
					209,
					210,
					211,
					212,
					255,
					213,
					214,
					214,
					215,
					255,
					255,
					255,
					216,
					217,
					218,
					219,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					220,
					221,
					222,
					255,
					223,
					224,
					225,
					226,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					227,
					228,
					229,
					255,
					230,
					231,
					232,
					233,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/dungeon.ts
var dungeon_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$7 });
var ASSETS$7;
var init_dungeon = __esmMin((() => {
	ASSETS$7 = [
		{
			"name": "dungeon/weapon/anime-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 0,
			"len": 220,
			"w": 12,
			"h": 30,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/arrow",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 220,
			"len": 124,
			"w": 7,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/axe",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 344,
			"len": 145,
			"w": 9,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/baton-with-spikes",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 489,
			"len": 150,
			"w": 10,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/big-hammer",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 639,
			"len": 225,
			"w": 10,
			"h": 37,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/bow",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 864,
			"len": 222,
			"w": 14,
			"h": 26,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/bow-2",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 1086,
			"len": 222,
			"w": 14,
			"h": 26,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/cleaver",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 1308,
			"len": 135,
			"w": 9,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/double-axe",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 1443,
			"len": 232,
			"w": 16,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/duel-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 1675,
			"len": 190,
			"w": 9,
			"h": 30,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/golden-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 1865,
			"len": 150,
			"w": 10,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/green-magic-staff",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 2015,
			"len": 160,
			"w": 8,
			"h": 30,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/hammer",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 2175,
			"len": 160,
			"w": 10,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/katana",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 2335,
			"len": 127,
			"w": 6,
			"h": 29,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/knife",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 2462,
			"len": 79,
			"w": 6,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/knight-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 2541,
			"len": 185,
			"w": 10,
			"h": 29,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/lavish-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 2726,
			"len": 190,
			"w": 10,
			"h": 30,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/mace",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 2916,
			"len": 160,
			"w": 10,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/machete",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 3076,
			"len": 106,
			"w": 5,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/red-gem-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 3182,
			"len": 145,
			"w": 10,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/red-magic-staff",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 3327,
			"len": 160,
			"w": 8,
			"h": 30,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/regular-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 3487,
			"len": 145,
			"w": 10,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/rusty-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 3632,
			"len": 145,
			"w": 10,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/saw-sword",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 3777,
			"len": 165,
			"w": 10,
			"h": 25,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/spear",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 3942,
			"len": 130,
			"w": 6,
			"h": 30,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/throwing-axe",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 4072,
			"len": 110,
			"w": 10,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/weapon/waraxe",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 4182,
			"len": 178,
			"w": 12,
			"h": 23,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/bomb",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 4360,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/item/chest-empty-open",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 4784,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/item/chest-full-open",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 5208,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/item/chest-mimic-open",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 5632,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/item/coin",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 6056,
			"len": 124,
			"w": 6,
			"h": 7,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/item/crate",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 6180,
			"len": 232,
			"w": 16,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-big-blue",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 6412,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-big-green",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 6580,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-big-red",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 6748,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-big-yellow",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 6916,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-blue",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 7084,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-green",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 7252,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-red",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 7420,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/flask-yellow",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 7588,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/heart-empty",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 7756,
			"len": 124,
			"w": 13,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/heart-full",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 7880,
			"len": 124,
			"w": 13,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/heart-half",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 8004,
			"len": 124,
			"w": 13,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/item/skull",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 8128,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/button-blue-down",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 8296,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/button-blue-up",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 8464,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/button-red-down",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 8632,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/button-red-up",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 8800,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/column",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 8968,
			"len": 424,
			"w": 16,
			"h": 48,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/column-wall",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 9392,
			"len": 424,
			"w": 16,
			"h": 48,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/doors-frame-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 9816,
			"len": 296,
			"w": 16,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/doors-frame-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 10112,
			"len": 296,
			"w": 16,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/doors-frame-top",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 10408,
			"len": 296,
			"w": 32,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/doors-leaf-closed",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 10704,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/doors-leaf-open",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 11256,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/edge-down",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 11808,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-1",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 11976,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-2",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 12144,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-3",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 12312,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-4",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 12480,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-5",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 12648,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-6",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 12816,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-7",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 12984,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-8",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 13152,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-ladder",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 13320,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-spikes",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 13488,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/floor-stairs",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 14040,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/hole",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 14208,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/lever-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 14376,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/lever-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 14544,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-banner-blue",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 14712,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-banner-green",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 14880,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-banner-red",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 15048,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-banner-yellow",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 15216,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-bottom-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 15384,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-bottom-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 15552,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 15720,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-mid-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 15888,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-mid-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 16056,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 16224,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-top-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 16392,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-top-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 16560,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-tshape-bottom-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 16728,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-tshape-bottom-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 16896,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-tshape-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 17064,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-edge-tshape-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 17232,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-fountain-basin-blue",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 17400,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-fountain-basin-red",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 17824,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-fountain-mid-blue",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 18248,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-fountain-mid-red",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 18672,
			"len": 424,
			"w": 16,
			"h": 16,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-fountain-top-1",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 19096,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-fountain-top-2",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 19264,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-fountain-top-3",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 19432,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-goo",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 19600,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-goo-base",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 19768,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-hole-1",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 19936,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-hole-2",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 20104,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 20272,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-mid",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 20440,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-outer-front-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 20608,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-outer-front-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 20776,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-outer-mid-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 20944,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-outer-mid-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 21112,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-outer-top-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 21280,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-outer-top-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 21448,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 21616,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-top-left",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 21784,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-top-mid",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 21952,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/obj/wall-top-right",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 22120,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/angel-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 22288,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/angel-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 22840,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/big-demon-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 23392,
			"len": 2344,
			"w": 32,
			"h": 36,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/big-demon-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 25736,
			"len": 2344,
			"w": 32,
			"h": 36,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/big-zombie-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 28080,
			"len": 2344,
			"w": 32,
			"h": 36,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/big-zombie-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 30424,
			"len": 2344,
			"w": 32,
			"h": 36,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/chort-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 32768,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/chort-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 33544,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/doc-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 34320,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/doc-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 35096,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/dwarf-f-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 35872,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/dwarf-f-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 36136,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/dwarf-f-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 37072,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/dwarf-m-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 38008,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/dwarf-m-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 38272,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/dwarf-m-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 39208,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/elf-f-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 40144,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/elf-f-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 40408,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/elf-f-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 41344,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/elf-m-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 42280,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/elf-m-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 42544,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/elf-m-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 43480,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/goblin-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 44416,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/goblin-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 44968,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/ice-zombie",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 45520,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/imp-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 46072,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/imp-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 46624,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/knight-f-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 47176,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/knight-f-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 47440,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/knight-f-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 48376,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/knight-m-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 49312,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/knight-m-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 49576,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/knight-m-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 50512,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/lizard-f-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 51448,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/lizard-f-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 51712,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/lizard-f-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 52648,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/lizard-m-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 53584,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/lizard-m-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 53848,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/lizard-m-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 54784,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/masked-orc-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 55720,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/masked-orc-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 56496,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/muddy",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 57272,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/necromancer",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 57824,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/ogre-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 58600,
			"len": 2344,
			"w": 32,
			"h": 36,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/ogre-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 60944,
			"len": 2344,
			"w": 32,
			"h": 36,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/orc-shaman-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 63288,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/orc-shaman-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 64064,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/orc-warrior-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 64840,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/orc-warrior-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 65616,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/pumpkin-dude-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 66392,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/pumpkin-dude-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 67168,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/skelet-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 67944,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/skelet-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 68496,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/slug",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 69048,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/swampy",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 69824,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/tiny-slug",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 70376,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/tiny-zombie-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 70928,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/tiny-zombie-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 71480,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wizzard-f-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 72032,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wizzard-f-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 72296,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wizzard-f-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 73232,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wizzard-m-hit",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 74168,
			"len": 264,
			"w": 16,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wizzard-m-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 74432,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wizzard-m-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 75368,
			"len": 936,
			"w": 16,
			"h": 28,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wogol-idle",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 76304,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/wogol-run",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 77080,
			"len": 776,
			"w": 16,
			"h": 23,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/char/zombie",
			"pack": "dungeon",
			"kind": "sprite",
			"off": 77856,
			"len": 552,
			"w": 16,
			"h": 16,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "dungeon/floor",
			"pack": "dungeon",
			"kind": "tiles",
			"off": 78408,
			"len": 12044,
			"w": 16,
			"h": 16,
			"frames": 45,
			"fmt": 8,
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 7,
				"rows": 7,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					255,
					34,
					35,
					36,
					37,
					38,
					39,
					255,
					40,
					41,
					42,
					255,
					43,
					44,
					255
				]
			}
		},
		{
			"name": "dungeon/walls",
			"pack": "dungeon",
			"kind": "tiles",
			"off": 90452,
			"len": 5804,
			"w": 16,
			"h": 16,
			"frames": 45,
			"fmt": 4,
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 4,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					255,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					21,
					39,
					40,
					33,
					41,
					42,
					43,
					44
				]
			}
		},
		{
			"name": "dungeon/ext1",
			"pack": "dungeon",
			"kind": "tiles",
			"off": 96256,
			"len": 61196,
			"w": 16,
			"h": 16,
			"frames": 237,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 64,
				"rows": 6,
				"cells": [
					255,
					0,
					1,
					2,
					255,
					255,
					255,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					13,
					255,
					255,
					14,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					15,
					16,
					255,
					17,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					18,
					19,
					20,
					255,
					255,
					255,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					255,
					31,
					32,
					33,
					33,
					255,
					34,
					35,
					36,
					35,
					37,
					38,
					39,
					40,
					255,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					255,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					66,
					67,
					68,
					69,
					255,
					255,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					255,
					80,
					81,
					82,
					83,
					255,
					84,
					85,
					86,
					85,
					87,
					88,
					89,
					90,
					255,
					91,
					92,
					93,
					94,
					91,
					95,
					96,
					94,
					97,
					255,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					114,
					115,
					116,
					117,
					255,
					255,
					255,
					255,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					255,
					126,
					127,
					128,
					129,
					255,
					130,
					131,
					132,
					131,
					133,
					134,
					135,
					136,
					255,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					146,
					147,
					148,
					149,
					149,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					255,
					160,
					160,
					161,
					162,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					255,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					172,
					173,
					180,
					181,
					182,
					183,
					174,
					175,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					255,
					200,
					201,
					202,
					203,
					255,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					255,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					255,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "dungeon/ext2",
			"pack": "dungeon",
			"kind": "tiles",
			"off": 157452,
			"len": 62988,
			"w": 16,
			"h": 16,
			"frames": 244,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 6,
				"cols": 64,
				"rows": 8,
				"cells": [
					255,
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					255,
					16,
					17,
					18,
					19,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					29,
					30,
					31,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					32,
					33,
					34,
					35,
					36,
					37,
					255,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					255,
					47,
					48,
					49,
					50,
					255,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					255,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					255,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					84,
					255,
					255,
					85,
					86,
					87,
					255,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					255,
					97,
					98,
					99,
					100,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					101,
					102,
					103,
					103,
					103,
					104,
					105,
					103,
					106,
					255,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					255,
					132,
					133,
					134,
					135,
					255,
					136,
					137,
					138,
					137,
					139,
					140,
					141,
					140,
					255,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					255,
					160,
					161,
					162,
					162,
					255,
					255,
					255,
					255,
					255,
					163,
					164,
					163,
					255,
					255,
					165,
					166,
					167,
					167,
					167,
					168,
					169,
					170,
					171,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					255,
					181,
					182,
					183,
					255,
					255,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					255,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					201,
					202,
					203,
					204,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					162,
					205,
					206,
					255,
					255,
					255,
					255,
					255,
					255,
					163,
					164,
					163,
					255,
					255,
					207,
					208,
					255,
					209,
					207,
					210,
					211,
					212,
					213,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					255,
					255,
					221,
					222,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					223,
					224,
					225,
					226,
					255,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					255,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		},
		{
			"name": "dungeon/ext3",
			"pack": "dungeon",
			"kind": "tiles",
			"off": 220440,
			"len": 63244,
			"w": 16,
			"h": 16,
			"frames": 245,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 14,
				"cols": 64,
				"rows": 50,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					255,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					255,
					255,
					255,
					255,
					255,
					255,
					21,
					255,
					255,
					255,
					22,
					23,
					255,
					24,
					22,
					25,
					26,
					27,
					28,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					29,
					30,
					31,
					32,
					33,
					34,
					255,
					255,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					36,
					42,
					43,
					44,
					45,
					46,
					47,
					255,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					255,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					65,
					66,
					67,
					68,
					69,
					70,
					255,
					71,
					72,
					73,
					71,
					74,
					73,
					255,
					255,
					255,
					255,
					75,
					76,
					77,
					78,
					255,
					255,
					79,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					80,
					255,
					255,
					81,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					82,
					83,
					84,
					85,
					86,
					87,
					255,
					88,
					89,
					90,
					91,
					92,
					93,
					255,
					255,
					255,
					255,
					94,
					95,
					96,
					255,
					255,
					97,
					98,
					99,
					100,
					255,
					255,
					255,
					255,
					255,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					110,
					111,
					112,
					113,
					114,
					115,
					255,
					71,
					116,
					73,
					71,
					116,
					73,
					255,
					255,
					255,
					255,
					117,
					118,
					96,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					119,
					120,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					121,
					122,
					123,
					124,
					125,
					126,
					255,
					88,
					127,
					90,
					91,
					128,
					93,
					255,
					255,
					255,
					255,
					129,
					130,
					131,
					132,
					255,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					141,
					142,
					143,
					144,
					145,
					146,
					255,
					147,
					148,
					149,
					150,
					151,
					152,
					255,
					255,
					255,
					255,
					153,
					154,
					155,
					156,
					157,
					158,
					255,
					255,
					159,
					160,
					161,
					162,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					163,
					164,
					165,
					166,
					167,
					168,
					255,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					255,
					255,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					190,
					191,
					255,
					192,
					193,
					255,
					255,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					255,
					203,
					178,
					204,
					205,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					206,
					207,
					207,
					207,
					208,
					208,
					208,
					207,
					206,
					255,
					209,
					178,
					210,
					211,
					255,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					255,
					255,
					228,
					229,
					230,
					231,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					255,
					255,
					255,
					255,
					240,
					241,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					242,
					242,
					242,
					242,
					242,
					242,
					242,
					242,
					255,
					255,
					255,
					255,
					243,
					244,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/tiny.ts
var tiny_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$6 });
var ASSETS$6;
var init_tiny = __esmMin((() => {
	ASSETS$6 = [
		{
			"name": "tiny/town",
			"pack": "tiny",
			"kind": "tiles",
			"off": 0,
			"len": 34316,
			"w": 16,
			"h": 16,
			"frames": 132,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 11,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131
				]
			}
		},
		{
			"name": "tiny/dungeon",
			"pack": "tiny",
			"kind": "tiles",
			"off": 34316,
			"len": 33804,
			"w": 16,
			"h": 16,
			"frames": 130,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 11,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					81,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					70,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129
				]
			}
		},
		{
			"name": "tiny/battle",
			"pack": "tiny",
			"kind": "tiles",
			"off": 68120,
			"len": 51212,
			"w": 16,
			"h": 16,
			"frames": 198,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 18,
				"rows": 11,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197
				]
			}
		},
		{
			"name": "tiny/ski",
			"pack": "tiny",
			"kind": "tiles",
			"off": 119332,
			"len": 34060,
			"w": 16,
			"h": 16,
			"frames": 131,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 11,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					84,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130
				]
			}
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/shmup.ts
var shmup_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$5 });
var ASSETS$5;
var init_shmup = __esmMin((() => {
	ASSETS$5 = [
		{
			"name": "shmup/ship/0",
			"pack": "shmup",
			"kind": "sprite",
			"off": 0,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/1",
			"pack": "shmup",
			"kind": "sprite",
			"off": 552,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/2",
			"pack": "shmup",
			"kind": "sprite",
			"off": 1104,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/3",
			"pack": "shmup",
			"kind": "sprite",
			"off": 1656,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/4",
			"pack": "shmup",
			"kind": "sprite",
			"off": 2208,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/5",
			"pack": "shmup",
			"kind": "sprite",
			"off": 2760,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/6",
			"pack": "shmup",
			"kind": "sprite",
			"off": 3312,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/7",
			"pack": "shmup",
			"kind": "sprite",
			"off": 3864,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/8",
			"pack": "shmup",
			"kind": "sprite",
			"off": 4416,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/9",
			"pack": "shmup",
			"kind": "sprite",
			"off": 4968,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/10",
			"pack": "shmup",
			"kind": "sprite",
			"off": 5520,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/11",
			"pack": "shmup",
			"kind": "sprite",
			"off": 6072,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/12",
			"pack": "shmup",
			"kind": "sprite",
			"off": 6624,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/13",
			"pack": "shmup",
			"kind": "sprite",
			"off": 7176,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/14",
			"pack": "shmup",
			"kind": "sprite",
			"off": 7728,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/15",
			"pack": "shmup",
			"kind": "sprite",
			"off": 8280,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/16",
			"pack": "shmup",
			"kind": "sprite",
			"off": 8832,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/17",
			"pack": "shmup",
			"kind": "sprite",
			"off": 9384,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/18",
			"pack": "shmup",
			"kind": "sprite",
			"off": 9936,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/19",
			"pack": "shmup",
			"kind": "sprite",
			"off": 10488,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/20",
			"pack": "shmup",
			"kind": "sprite",
			"off": 11040,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/21",
			"pack": "shmup",
			"kind": "sprite",
			"off": 11592,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/22",
			"pack": "shmup",
			"kind": "sprite",
			"off": 12144,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/ship/23",
			"pack": "shmup",
			"kind": "sprite",
			"off": 12696,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "shmup/tiles",
			"pack": "shmup",
			"kind": "tiles",
			"off": 13248,
			"len": 31244,
			"w": 16,
			"h": 16,
			"frames": 120,
			"fmt": 8,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 12,
				"rows": 10,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119
				]
			}
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/space.ts
var space_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$4 });
var ASSETS$4;
var init_space = __esmMin((() => {
	ASSETS$4 = [
		{
			"name": "space/ship/1",
			"pack": "space",
			"kind": "sprite",
			"off": 0,
			"len": 3737,
			"w": 63,
			"h": 51,
			"frames": 1,
			"fmt": 8
		},
		{
			"name": "space/ship/2",
			"pack": "space",
			"kind": "sprite",
			"off": 3737,
			"len": 686,
			"w": 38,
			"h": 34,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/ship/3",
			"pack": "space",
			"kind": "sprite",
			"off": 4423,
			"len": 2594,
			"w": 46,
			"h": 45,
			"frames": 1,
			"fmt": 8
		},
		{
			"name": "space/ship/4",
			"pack": "space",
			"kind": "sprite",
			"off": 7017,
			"len": 1544,
			"w": 64,
			"h": 47,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/ship/5",
			"pack": "space",
			"kind": "sprite",
			"off": 8561,
			"len": 359,
			"w": 22,
			"h": 29,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/ship/6",
			"pack": "space",
			"kind": "sprite",
			"off": 8920,
			"len": 832,
			"w": 44,
			"h": 36,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/ship/7",
			"pack": "space",
			"kind": "sprite",
			"off": 9752,
			"len": 3374,
			"w": 90,
			"h": 74,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/ship/8",
			"pack": "space",
			"kind": "sprite",
			"off": 13126,
			"len": 9050,
			"w": 98,
			"h": 87,
			"frames": 1,
			"fmt": 8
		},
		{
			"name": "space/ship/9",
			"pack": "space",
			"kind": "sprite",
			"off": 22176,
			"len": 1468,
			"w": 56,
			"h": 51,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/ship/10",
			"pack": "space",
			"kind": "sprite",
			"off": 23644,
			"len": 390,
			"w": 27,
			"h": 25,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/1",
			"pack": "space",
			"kind": "sprite",
			"off": 24034,
			"len": 194,
			"w": 14,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/2",
			"pack": "space",
			"kind": "sprite",
			"off": 24228,
			"len": 184,
			"w": 16,
			"h": 18,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/3",
			"pack": "space",
			"kind": "sprite",
			"off": 24412,
			"len": 108,
			"w": 8,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/4",
			"pack": "space",
			"kind": "sprite",
			"off": 24520,
			"len": 90,
			"w": 10,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/5",
			"pack": "space",
			"kind": "sprite",
			"off": 24610,
			"len": 210,
			"w": 19,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/6",
			"pack": "space",
			"kind": "sprite",
			"off": 24820,
			"len": 229,
			"w": 18,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/7",
			"pack": "space",
			"kind": "sprite",
			"off": 25049,
			"len": 142,
			"w": 12,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/8",
			"pack": "space",
			"kind": "sprite",
			"off": 25191,
			"len": 832,
			"w": 36,
			"h": 44,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/9",
			"pack": "space",
			"kind": "sprite",
			"off": 26023,
			"len": 344,
			"w": 31,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/10",
			"pack": "space",
			"kind": "sprite",
			"off": 26367,
			"len": 686,
			"w": 34,
			"h": 38,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/11",
			"pack": "space",
			"kind": "sprite",
			"off": 27053,
			"len": 510,
			"w": 19,
			"h": 47,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/shot/12",
			"pack": "space",
			"kind": "sprite",
			"off": 27563,
			"len": 886,
			"w": 36,
			"h": 47,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/ball",
			"pack": "space",
			"kind": "sprite",
			"off": 28449,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/bomb",
			"pack": "space",
			"kind": "sprite",
			"off": 28580,
			"len": 144,
			"w": 15,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/bubble",
			"pack": "space",
			"kind": "sprite",
			"off": 28724,
			"len": 131,
			"w": 13,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/crate-1",
			"pack": "space",
			"kind": "sprite",
			"off": 28855,
			"len": 240,
			"w": 20,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/crate-2",
			"pack": "space",
			"kind": "sprite",
			"off": 29095,
			"len": 240,
			"w": 20,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/power-up-1",
			"pack": "space",
			"kind": "sprite",
			"off": 29335,
			"len": 268,
			"w": 24,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/power-up-2",
			"pack": "space",
			"kind": "sprite",
			"off": 29603,
			"len": 268,
			"w": 24,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/power-up-3",
			"pack": "space",
			"kind": "sprite",
			"off": 29871,
			"len": 268,
			"w": 24,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/power-up-4",
			"pack": "space",
			"kind": "sprite",
			"off": 30139,
			"len": 268,
			"w": 24,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/power-up-5",
			"pack": "space",
			"kind": "sprite",
			"off": 30407,
			"len": 268,
			"w": 24,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/rocket-1",
			"pack": "space",
			"kind": "sprite",
			"off": 30675,
			"len": 274,
			"w": 17,
			"h": 26,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/rocket-2",
			"pack": "space",
			"kind": "sprite",
			"off": 30949,
			"len": 152,
			"w": 14,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/item/gem-1",
			"pack": "space",
			"kind": "sprite",
			"off": 31101,
			"len": 680,
			"w": 16,
			"h": 20,
			"frames": 4,
			"fmt": 4,
			"ms": 500
		},
		{
			"name": "space/item/gem-2",
			"pack": "space",
			"kind": "sprite",
			"off": 31781,
			"len": 964,
			"w": 21,
			"h": 21,
			"frames": 4,
			"fmt": 4,
			"ms": 500
		},
		{
			"name": "space/item/gem-3",
			"pack": "space",
			"kind": "sprite",
			"off": 32745,
			"len": 840,
			"w": 20,
			"h": 20,
			"frames": 4,
			"fmt": 4,
			"ms": 500
		},
		{
			"name": "space/item/gem-4",
			"pack": "space",
			"kind": "sprite",
			"off": 33585,
			"len": 520,
			"w": 15,
			"h": 15,
			"frames": 4,
			"fmt": 4,
			"ms": 500
		},
		{
			"name": "space/hud/energy-bar-fill",
			"pack": "space",
			"kind": "sprite",
			"off": 34105,
			"len": 400,
			"w": 60,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/hud/energy-bar",
			"pack": "space",
			"kind": "sprite",
			"off": 34505,
			"len": 1058,
			"w": 78,
			"h": 26,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/hud/health-bar-fill",
			"pack": "space",
			"kind": "sprite",
			"off": 35563,
			"len": 764,
			"w": 80,
			"h": 18,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/hud/health-bar",
			"pack": "space",
			"kind": "sprite",
			"off": 36327,
			"len": 1612,
			"w": 98,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/hud/life-empty",
			"pack": "space",
			"kind": "sprite",
			"off": 37939,
			"len": 365,
			"w": 25,
			"h": 25,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/hud/life-full",
			"pack": "space",
			"kind": "sprite",
			"off": 38304,
			"len": 365,
			"w": 25,
			"h": 25,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/hud/lives-icon",
			"pack": "space",
			"kind": "sprite",
			"off": 38669,
			"len": 404,
			"w": 28,
			"h": 26,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/hud/number",
			"pack": "space",
			"kind": "sprite",
			"off": 39073,
			"len": 540,
			"w": 10,
			"h": 10,
			"frames": 10,
			"fmt": 4,
			"note": ["数字 0〜9 (コマ = 数字)", "Digits 0-9 (frame = digit)"]
		},
		{
			"name": "space/fx/shield-1",
			"pack": "space",
			"kind": "sprite",
			"off": 39613,
			"len": 1931,
			"w": 61,
			"h": 61,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/fx/shield-2",
			"pack": "space",
			"kind": "sprite",
			"off": 41544,
			"len": 1931,
			"w": 61,
			"h": 61,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/fx/3",
			"pack": "space",
			"kind": "sprite",
			"off": 43475,
			"len": 8788,
			"w": 54,
			"h": 54,
			"frames": 6,
			"fmt": 4,
			"ms": 100
		},
		{
			"name": "space/fx/5",
			"pack": "space",
			"kind": "sprite",
			"off": 52263,
			"len": 10769,
			"w": 65,
			"h": 65,
			"frames": 5,
			"fmt": 4,
			"ms": 100
		},
		{
			"name": "space/obj/black-hole",
			"pack": "space",
			"kind": "sprite",
			"off": 63032,
			"len": 3719,
			"w": 97,
			"h": 75,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/meteor-1",
			"pack": "space",
			"kind": "sprite",
			"off": 66751,
			"len": 859,
			"w": 42,
			"h": 39,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/meteor-2",
			"pack": "space",
			"kind": "sprite",
			"off": 67610,
			"len": 260,
			"w": 22,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/meteor-3",
			"pack": "space",
			"kind": "sprite",
			"off": 67870,
			"len": 616,
			"w": 31,
			"h": 36,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/meteor-4",
			"pack": "space",
			"kind": "sprite",
			"off": 68486,
			"len": 391,
			"w": 26,
			"h": 27,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/meteor-5",
			"pack": "space",
			"kind": "sprite",
			"off": 68877,
			"len": 175,
			"w": 17,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/moon",
			"pack": "space",
			"kind": "sprite",
			"off": 69052,
			"len": 1006,
			"w": 45,
			"h": 42,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/planet-1",
			"pack": "space",
			"kind": "sprite",
			"off": 70058,
			"len": 2220,
			"w": 64,
			"h": 68,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/planet-2",
			"pack": "space",
			"kind": "sprite",
			"off": 72278,
			"len": 2056,
			"w": 63,
			"h": 63,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/star-1",
			"pack": "space",
			"kind": "sprite",
			"off": 74334,
			"len": 780,
			"w": 40,
			"h": 37,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/obj/star-2",
			"pack": "space",
			"kind": "sprite",
			"off": 75114,
			"len": 334,
			"w": 27,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "space/tiles",
			"pack": "space",
			"kind": "tiles",
			"off": 75448,
			"len": 41740,
			"w": 16,
			"h": 16,
			"frames": 161,
			"fmt": 8,
			"note": ["宇宙 (地の色・星・惑星・月・ブラックホール・隕石。地の色に重ねてある)", "Space (plain, stars, planets, moon, black hole, meteors; drawn over the space color)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 16,
				"rows": 16,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					32,
					33,
					0,
					42,
					43,
					255,
					44,
					45,
					255,
					46,
					47,
					255,
					48,
					49,
					50,
					51,
					44,
					45,
					52,
					53,
					54,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					55,
					56,
					255,
					255,
					0,
					57,
					0,
					255,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					0,
					68,
					69,
					255,
					255,
					255,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					255,
					255,
					255,
					255,
					255,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					255,
					255,
					255,
					255,
					255,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					102,
					103,
					104,
					0,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					0,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					255,
					255,
					255,
					255,
					148,
					149,
					150,
					151,
					152,
					153,
					0,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					0,
					154,
					155,
					156,
					157,
					158,
					0,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					159,
					160,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/sunny.ts
var sunny_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$3 });
var ASSETS$3;
var init_sunny = __esmMin((() => {
	ASSETS$3 = [
		{
			"name": "sunny/fox/climb",
			"pack": "sunny",
			"kind": "sprite",
			"off": 0,
			"len": 2216,
			"w": 33,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "sunny/fox/crouch",
			"pack": "sunny",
			"kind": "sprite",
			"off": 2216,
			"len": 1672,
			"w": 33,
			"h": 32,
			"frames": 3,
			"fmt": 4
		},
		{
			"name": "sunny/fox/dizzy",
			"pack": "sunny",
			"kind": "sprite",
			"off": 3888,
			"len": 3304,
			"w": 33,
			"h": 32,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "sunny/fox/hurt",
			"pack": "sunny",
			"kind": "sprite",
			"off": 7192,
			"len": 1128,
			"w": 33,
			"h": 32,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "sunny/fox/hurt2",
			"pack": "sunny",
			"kind": "sprite",
			"off": 8320,
			"len": 584,
			"w": 33,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/fox/idle",
			"pack": "sunny",
			"kind": "sprite",
			"off": 8904,
			"len": 2216,
			"w": 33,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "sunny/fox/jump",
			"pack": "sunny",
			"kind": "sprite",
			"off": 11120,
			"len": 1128,
			"w": 33,
			"h": 32,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "sunny/fox/look-up",
			"pack": "sunny",
			"kind": "sprite",
			"off": 12248,
			"len": 584,
			"w": 33,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/fox/roll",
			"pack": "sunny",
			"kind": "sprite",
			"off": 12832,
			"len": 2216,
			"w": 33,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "sunny/fox/run",
			"pack": "sunny",
			"kind": "sprite",
			"off": 15048,
			"len": 3304,
			"w": 33,
			"h": 32,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "sunny/fox/victory",
			"pack": "sunny",
			"kind": "sprite",
			"off": 18352,
			"len": 584,
			"w": 33,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/fox/wall-grab",
			"pack": "sunny",
			"kind": "sprite",
			"off": 18936,
			"len": 1128,
			"w": 33,
			"h": 32,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "sunny/enemy/eagle-attack",
			"pack": "sunny",
			"kind": "sprite",
			"off": 20064,
			"len": 3320,
			"w": 40,
			"h": 41,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "sunny/enemy/frog-idle",
			"pack": "sunny",
			"kind": "sprite",
			"off": 23384,
			"len": 2344,
			"w": 35,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "sunny/enemy/frog-jump",
			"pack": "sunny",
			"kind": "sprite",
			"off": 25728,
			"len": 1192,
			"w": 35,
			"h": 32,
			"frames": 2,
			"fmt": 4
		},
		{
			"name": "sunny/enemy/opossum",
			"pack": "sunny",
			"kind": "sprite",
			"off": 26920,
			"len": 3064,
			"w": 36,
			"h": 28,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "sunny/fx/enemy-death",
			"pack": "sunny",
			"kind": "sprite",
			"off": 29984,
			"len": 4960,
			"w": 40,
			"h": 41,
			"frames": 6,
			"fmt": 4
		},
		{
			"name": "sunny/fx/item-feedback",
			"pack": "sunny",
			"kind": "sprite",
			"off": 34944,
			"len": 2088,
			"w": 32,
			"h": 32,
			"frames": 4,
			"fmt": 4
		},
		{
			"name": "sunny/item/cherry",
			"pack": "sunny",
			"kind": "sprite",
			"off": 37032,
			"len": 1657,
			"w": 21,
			"h": 21,
			"frames": 7,
			"fmt": 4
		},
		{
			"name": "sunny/item/gem",
			"pack": "sunny",
			"kind": "sprite",
			"off": 38689,
			"len": 560,
			"w": 15,
			"h": 13,
			"frames": 5,
			"fmt": 4
		},
		{
			"name": "sunny/prop/big-crate",
			"pack": "sunny",
			"kind": "sprite",
			"off": 39249,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/block-big",
			"pack": "sunny",
			"kind": "sprite",
			"off": 39801,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/block",
			"pack": "sunny",
			"kind": "sprite",
			"off": 40353,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/bush",
			"pack": "sunny",
			"kind": "sprite",
			"off": 40521,
			"len": 684,
			"w": 46,
			"h": 28,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/crank-down",
			"pack": "sunny",
			"kind": "sprite",
			"off": 41205,
			"len": 216,
			"w": 22,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/crank-up",
			"pack": "sunny",
			"kind": "sprite",
			"off": 41421,
			"len": 216,
			"w": 22,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/crate",
			"pack": "sunny",
			"kind": "sprite",
			"off": 41637,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/door-opened",
			"pack": "sunny",
			"kind": "sprite",
			"off": 41805,
			"len": 403,
			"w": 22,
			"h": 33,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/door",
			"pack": "sunny",
			"kind": "sprite",
			"off": 42208,
			"len": 403,
			"w": 22,
			"h": 33,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/face-block",
			"pack": "sunny",
			"kind": "sprite",
			"off": 42611,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/house",
			"pack": "sunny",
			"kind": "sprite",
			"off": 43163,
			"len": 4796,
			"w": 87,
			"h": 108,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/palm",
			"pack": "sunny",
			"kind": "sprite",
			"off": 47959,
			"len": 7084,
			"w": 79,
			"h": 176,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/pine",
			"pack": "sunny",
			"kind": "sprite",
			"off": 55043,
			"len": 5374,
			"w": 82,
			"h": 130,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/plant-house",
			"pack": "sunny",
			"kind": "sprite",
			"off": 60417,
			"len": 6430,
			"w": 123,
			"h": 103,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/platform-long",
			"pack": "sunny",
			"kind": "sprite",
			"off": 66847,
			"len": 296,
			"w": 32,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/rock-1",
			"pack": "sunny",
			"kind": "sprite",
			"off": 67143,
			"len": 1471,
			"w": 53,
			"h": 53,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/rock-2",
			"pack": "sunny",
			"kind": "sprite",
			"off": 68614,
			"len": 1925,
			"w": 66,
			"h": 57,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/rock",
			"pack": "sunny",
			"kind": "sprite",
			"off": 70539,
			"len": 250,
			"w": 28,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/shrooms",
			"pack": "sunny",
			"kind": "sprite",
			"off": 70789,
			"len": 160,
			"w": 16,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/sign",
			"pack": "sunny",
			"kind": "sprite",
			"off": 70949,
			"len": 220,
			"w": 18,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/skulls",
			"pack": "sunny",
			"kind": "sprite",
			"off": 71169,
			"len": 120,
			"w": 16,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/small-platform",
			"pack": "sunny",
			"kind": "sprite",
			"off": 71289,
			"len": 168,
			"w": 16,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/spike-skull",
			"pack": "sunny",
			"kind": "sprite",
			"off": 71457,
			"len": 148,
			"w": 17,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/spikes-top",
			"pack": "sunny",
			"kind": "sprite",
			"off": 71605,
			"len": 112,
			"w": 15,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/spikes",
			"pack": "sunny",
			"kind": "sprite",
			"off": 71717,
			"len": 120,
			"w": 15,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/straw-house",
			"pack": "sunny",
			"kind": "sprite",
			"off": 71837,
			"len": 6188,
			"w": 128,
			"h": 96,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/tree-house",
			"pack": "sunny",
			"kind": "sprite",
			"off": 78025,
			"len": 8684,
			"w": 119,
			"h": 144,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/tree",
			"pack": "sunny",
			"kind": "sprite",
			"off": 86709,
			"len": 6704,
			"w": 119,
			"h": 111,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/prop/wooden-house",
			"pack": "sunny",
			"kind": "sprite",
			"off": 93413,
			"len": 5532,
			"w": 112,
			"h": 98,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "sunny/bg/back",
			"pack": "sunny",
			"kind": "sprite",
			"off": 98945,
			"len": 46124,
			"w": 384,
			"h": 240,
			"frames": 1,
			"fmt": 4,
			"note": ["背景 (横につなげて多重スクロールに使う)", "Background (repeat horizontally for parallax)"]
		},
		{
			"name": "sunny/bg/middle",
			"pack": "sunny",
			"kind": "sprite",
			"off": 145069,
			"len": 28204,
			"w": 176,
			"h": 320,
			"frames": 1,
			"fmt": 4,
			"note": ["背景 (横につなげて多重スクロールに使う)", "Background (repeat horizontally for parallax)"]
		},
		{
			"name": "sunny/tiles",
			"pack": "sunny",
			"kind": "tiles",
			"off": 173273,
			"len": 15532,
			"w": 16,
			"h": 16,
			"frames": 121,
			"fmt": 4,
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 25,
				"rows": 23,
				"cells": [
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					0,
					255,
					1,
					255,
					2,
					255,
					3,
					255,
					4,
					5,
					6,
					255,
					7,
					8,
					255,
					9,
					10,
					255,
					11,
					12,
					255,
					13,
					14,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					15,
					16,
					255,
					17,
					18,
					255,
					19,
					20,
					255,
					21,
					22,
					255,
					255,
					23,
					255,
					24,
					255,
					25,
					255,
					26,
					27,
					255,
					28,
					6,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					29,
					255,
					30,
					255,
					255,
					255,
					31,
					255,
					32,
					255,
					255,
					255,
					33,
					255,
					34,
					255,
					35,
					255,
					26,
					36,
					37,
					255,
					255,
					255,
					255,
					38,
					255,
					39,
					255,
					255,
					255,
					40,
					255,
					41,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					42,
					255,
					43,
					255,
					44,
					255,
					45,
					255,
					46,
					255,
					47,
					255,
					255,
					255,
					48,
					255,
					49,
					255,
					50,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					51,
					255,
					24,
					255,
					52,
					255,
					255,
					255,
					255,
					255,
					255,
					53,
					54,
					255,
					55,
					56,
					255,
					57,
					255,
					255,
					58,
					59,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					53,
					255,
					56,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					60,
					255,
					61,
					255,
					62,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					63,
					255,
					64,
					255,
					65,
					255,
					66,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					67,
					255,
					68,
					255,
					69,
					255,
					255,
					255,
					70,
					255,
					71,
					255,
					72,
					255,
					255,
					255,
					255,
					255,
					255,
					73,
					74,
					255,
					75,
					76,
					255,
					255,
					255,
					77,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					78,
					255,
					79,
					255,
					255,
					255,
					255,
					255,
					255,
					80,
					255,
					255,
					81,
					82,
					255,
					83,
					84,
					85,
					255,
					255,
					255,
					255,
					255,
					255,
					86,
					87,
					255,
					88,
					89,
					255,
					255,
					255,
					255,
					255,
					90,
					255,
					255,
					91,
					92,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					93,
					94,
					255,
					94,
					95,
					255,
					255,
					255,
					255,
					96,
					97,
					98,
					255,
					99,
					100,
					255,
					101,
					255,
					102,
					255,
					94,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					103,
					255,
					104,
					105,
					255,
					255,
					255,
					255,
					106,
					107,
					108,
					255,
					109,
					110,
					111,
					255,
					112,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					113,
					114,
					255,
					255,
					255,
					255,
					115,
					116,
					117,
					255,
					118,
					119,
					120,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255,
					255
				]
			}
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/cards.ts
var cards_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$2 });
var ASSETS$2;
var init_cards = __esmMin((() => {
	ASSETS$2 = [
		{
			"name": "cards/card/back",
			"pack": "cards",
			"kind": "sprite",
			"off": 0,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-02",
			"pack": "cards",
			"kind": "sprite",
			"off": 552,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-03",
			"pack": "cards",
			"kind": "sprite",
			"off": 1104,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-04",
			"pack": "cards",
			"kind": "sprite",
			"off": 1656,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-05",
			"pack": "cards",
			"kind": "sprite",
			"off": 2208,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-06",
			"pack": "cards",
			"kind": "sprite",
			"off": 2760,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-07",
			"pack": "cards",
			"kind": "sprite",
			"off": 3312,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-08",
			"pack": "cards",
			"kind": "sprite",
			"off": 3864,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-09",
			"pack": "cards",
			"kind": "sprite",
			"off": 4416,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-10",
			"pack": "cards",
			"kind": "sprite",
			"off": 4968,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-a",
			"pack": "cards",
			"kind": "sprite",
			"off": 5520,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-j",
			"pack": "cards",
			"kind": "sprite",
			"off": 6072,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-k",
			"pack": "cards",
			"kind": "sprite",
			"off": 6624,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-q",
			"pack": "cards",
			"kind": "sprite",
			"off": 7176,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/clubs-suit",
			"pack": "cards",
			"kind": "sprite",
			"off": 7728,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-02",
			"pack": "cards",
			"kind": "sprite",
			"off": 8280,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-03",
			"pack": "cards",
			"kind": "sprite",
			"off": 8832,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-04",
			"pack": "cards",
			"kind": "sprite",
			"off": 9384,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-05",
			"pack": "cards",
			"kind": "sprite",
			"off": 9936,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-06",
			"pack": "cards",
			"kind": "sprite",
			"off": 10488,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-07",
			"pack": "cards",
			"kind": "sprite",
			"off": 11040,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-08",
			"pack": "cards",
			"kind": "sprite",
			"off": 11592,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-09",
			"pack": "cards",
			"kind": "sprite",
			"off": 12144,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-10",
			"pack": "cards",
			"kind": "sprite",
			"off": 12696,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-a",
			"pack": "cards",
			"kind": "sprite",
			"off": 13248,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-j",
			"pack": "cards",
			"kind": "sprite",
			"off": 13800,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-k",
			"pack": "cards",
			"kind": "sprite",
			"off": 14352,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-q",
			"pack": "cards",
			"kind": "sprite",
			"off": 14904,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/diamonds-suit",
			"pack": "cards",
			"kind": "sprite",
			"off": 15456,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 16008,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-02",
			"pack": "cards",
			"kind": "sprite",
			"off": 16560,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-03",
			"pack": "cards",
			"kind": "sprite",
			"off": 17112,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-04",
			"pack": "cards",
			"kind": "sprite",
			"off": 17664,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-05",
			"pack": "cards",
			"kind": "sprite",
			"off": 18216,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-06",
			"pack": "cards",
			"kind": "sprite",
			"off": 18768,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-07",
			"pack": "cards",
			"kind": "sprite",
			"off": 19320,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-08",
			"pack": "cards",
			"kind": "sprite",
			"off": 19872,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-09",
			"pack": "cards",
			"kind": "sprite",
			"off": 20424,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-10",
			"pack": "cards",
			"kind": "sprite",
			"off": 20976,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-a",
			"pack": "cards",
			"kind": "sprite",
			"off": 21528,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-j",
			"pack": "cards",
			"kind": "sprite",
			"off": 22080,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-k",
			"pack": "cards",
			"kind": "sprite",
			"off": 22632,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-q",
			"pack": "cards",
			"kind": "sprite",
			"off": 23184,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/hearts-suit",
			"pack": "cards",
			"kind": "sprite",
			"off": 23736,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/joker-black",
			"pack": "cards",
			"kind": "sprite",
			"off": 24288,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/joker-red",
			"pack": "cards",
			"kind": "sprite",
			"off": 24840,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-02",
			"pack": "cards",
			"kind": "sprite",
			"off": 25392,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-03",
			"pack": "cards",
			"kind": "sprite",
			"off": 25944,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-04",
			"pack": "cards",
			"kind": "sprite",
			"off": 26496,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-05",
			"pack": "cards",
			"kind": "sprite",
			"off": 27048,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-06",
			"pack": "cards",
			"kind": "sprite",
			"off": 27600,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-07",
			"pack": "cards",
			"kind": "sprite",
			"off": 28152,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-08",
			"pack": "cards",
			"kind": "sprite",
			"off": 28704,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-09",
			"pack": "cards",
			"kind": "sprite",
			"off": 29256,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-10",
			"pack": "cards",
			"kind": "sprite",
			"off": 29808,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-a",
			"pack": "cards",
			"kind": "sprite",
			"off": 30360,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-j",
			"pack": "cards",
			"kind": "sprite",
			"off": 30912,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-k",
			"pack": "cards",
			"kind": "sprite",
			"off": 31464,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-q",
			"pack": "cards",
			"kind": "sprite",
			"off": 32016,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/card/spades-suit",
			"pack": "cards",
			"kind": "sprite",
			"off": 32568,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/back",
			"pack": "cards",
			"kind": "sprite",
			"off": 33120,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/draw",
			"pack": "cards",
			"kind": "sprite",
			"off": 33672,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 34224,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-0",
			"pack": "cards",
			"kind": "sprite",
			"off": 34776,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-1",
			"pack": "cards",
			"kind": "sprite",
			"off": 35328,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-2",
			"pack": "cards",
			"kind": "sprite",
			"off": 35880,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-3",
			"pack": "cards",
			"kind": "sprite",
			"off": 36432,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-4",
			"pack": "cards",
			"kind": "sprite",
			"off": 36984,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-5",
			"pack": "cards",
			"kind": "sprite",
			"off": 37536,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-6",
			"pack": "cards",
			"kind": "sprite",
			"off": 38088,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-7",
			"pack": "cards",
			"kind": "sprite",
			"off": 38640,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-8",
			"pack": "cards",
			"kind": "sprite",
			"off": 39192,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-9",
			"pack": "cards",
			"kind": "sprite",
			"off": 39744,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-draw",
			"pack": "cards",
			"kind": "sprite",
			"off": 40296,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 40848,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-reverse",
			"pack": "cards",
			"kind": "sprite",
			"off": 41400,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/green-skip",
			"pack": "cards",
			"kind": "sprite",
			"off": 41952,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-0",
			"pack": "cards",
			"kind": "sprite",
			"off": 42504,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-1",
			"pack": "cards",
			"kind": "sprite",
			"off": 43056,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-2",
			"pack": "cards",
			"kind": "sprite",
			"off": 43608,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-3",
			"pack": "cards",
			"kind": "sprite",
			"off": 44160,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-4",
			"pack": "cards",
			"kind": "sprite",
			"off": 44712,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-5",
			"pack": "cards",
			"kind": "sprite",
			"off": 45264,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-6",
			"pack": "cards",
			"kind": "sprite",
			"off": 45816,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-7",
			"pack": "cards",
			"kind": "sprite",
			"off": 46368,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-8",
			"pack": "cards",
			"kind": "sprite",
			"off": 46920,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-9",
			"pack": "cards",
			"kind": "sprite",
			"off": 47472,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-draw",
			"pack": "cards",
			"kind": "sprite",
			"off": 48024,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 48576,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-reverse",
			"pack": "cards",
			"kind": "sprite",
			"off": 49128,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/purple-skip",
			"pack": "cards",
			"kind": "sprite",
			"off": 49680,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-0",
			"pack": "cards",
			"kind": "sprite",
			"off": 50232,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-1",
			"pack": "cards",
			"kind": "sprite",
			"off": 50784,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-2",
			"pack": "cards",
			"kind": "sprite",
			"off": 51336,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-3",
			"pack": "cards",
			"kind": "sprite",
			"off": 51888,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-4",
			"pack": "cards",
			"kind": "sprite",
			"off": 52440,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-5",
			"pack": "cards",
			"kind": "sprite",
			"off": 52992,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-6",
			"pack": "cards",
			"kind": "sprite",
			"off": 53544,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-7",
			"pack": "cards",
			"kind": "sprite",
			"off": 54096,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-8",
			"pack": "cards",
			"kind": "sprite",
			"off": 54648,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-9",
			"pack": "cards",
			"kind": "sprite",
			"off": 55200,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-draw",
			"pack": "cards",
			"kind": "sprite",
			"off": 55752,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 56304,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-reverse",
			"pack": "cards",
			"kind": "sprite",
			"off": 56856,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/red-skip",
			"pack": "cards",
			"kind": "sprite",
			"off": 57408,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/wild",
			"pack": "cards",
			"kind": "sprite",
			"off": 57960,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-0",
			"pack": "cards",
			"kind": "sprite",
			"off": 58512,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-1",
			"pack": "cards",
			"kind": "sprite",
			"off": 59064,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-2",
			"pack": "cards",
			"kind": "sprite",
			"off": 59616,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-3",
			"pack": "cards",
			"kind": "sprite",
			"off": 60168,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-4",
			"pack": "cards",
			"kind": "sprite",
			"off": 60720,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-5",
			"pack": "cards",
			"kind": "sprite",
			"off": 61272,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-6",
			"pack": "cards",
			"kind": "sprite",
			"off": 61824,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-7",
			"pack": "cards",
			"kind": "sprite",
			"off": 62376,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-8",
			"pack": "cards",
			"kind": "sprite",
			"off": 62928,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-9",
			"pack": "cards",
			"kind": "sprite",
			"off": 63480,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-draw",
			"pack": "cards",
			"kind": "sprite",
			"off": 64032,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 64584,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-reverse",
			"pack": "cards",
			"kind": "sprite",
			"off": 65136,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/color/yellow-skip",
			"pack": "cards",
			"kind": "sprite",
			"off": 65688,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/1",
			"pack": "cards",
			"kind": "sprite",
			"off": 66240,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/2",
			"pack": "cards",
			"kind": "sprite",
			"off": 66792,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/3",
			"pack": "cards",
			"kind": "sprite",
			"off": 67344,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/4",
			"pack": "cards",
			"kind": "sprite",
			"off": 67896,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/5",
			"pack": "cards",
			"kind": "sprite",
			"off": 68448,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/6",
			"pack": "cards",
			"kind": "sprite",
			"off": 69e3,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-1",
			"pack": "cards",
			"kind": "sprite",
			"off": 69552,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-2",
			"pack": "cards",
			"kind": "sprite",
			"off": 70104,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-3",
			"pack": "cards",
			"kind": "sprite",
			"off": 70656,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-4",
			"pack": "cards",
			"kind": "sprite",
			"off": 71208,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-5",
			"pack": "cards",
			"kind": "sprite",
			"off": 71760,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-6",
			"pack": "cards",
			"kind": "sprite",
			"off": 72312,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 72864,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/decorated-question",
			"pack": "cards",
			"kind": "sprite",
			"off": 73416,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/empty",
			"pack": "cards",
			"kind": "sprite",
			"off": 73968,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "cards/dice/question",
			"pack": "cards",
			"kind": "sprite",
			"off": 74520,
			"len": 552,
			"w": 32,
			"h": 32,
			"frames": 1,
			"fmt": 4
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/bit.ts
var bit_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS$1 });
var ASSETS$1;
var init_bit = __esmMin((() => {
	ASSETS$1 = [
		{
			"name": "bit/tiles1",
			"pack": "bit",
			"kind": "tiles",
			"off": 0,
			"len": 31276,
			"w": 16,
			"h": 16,
			"frames": 244,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 49,
				"rows": 5,
				"cells": [
					255,
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243
				]
			}
		},
		{
			"name": "bit/tiles2",
			"pack": "bit",
			"kind": "tiles",
			"off": 31276,
			"len": 31276,
			"w": 16,
			"h": 16,
			"frames": 244,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 5,
				"cols": 49,
				"rows": 5,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					54,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243
				]
			}
		},
		{
			"name": "bit/tiles3",
			"pack": "bit",
			"kind": "tiles",
			"off": 62552,
			"len": 31404,
			"w": 16,
			"h": 16,
			"frames": 245,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 10,
				"cols": 49,
				"rows": 5,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243,
					244
				]
			}
		},
		{
			"name": "bit/tiles4",
			"pack": "bit",
			"kind": "tiles",
			"off": 93956,
			"len": 31276,
			"w": 16,
			"h": 16,
			"frames": 244,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 15,
				"cols": 49,
				"rows": 5,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					211,
					212,
					213,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					229,
					230,
					231,
					133,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243
				]
			}
		},
		{
			"name": "bit/tiles5",
			"pack": "bit",
			"kind": "tiles",
			"off": 125232,
			"len": 12588,
			"w": 16,
			"h": 16,
			"frames": 98,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 20,
				"cols": 49,
				"rows": 2,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97
				]
			}
		},
		{
			"name": "bit/platformer1",
			"pack": "bit",
			"kind": "tiles",
			"off": 137820,
			"len": 32556,
			"w": 16,
			"h": 16,
			"frames": 254,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 0,
				"cols": 20,
				"rows": 13,
				"cells": [
					255,
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					255,
					130,
					131,
					132,
					133,
					255,
					134,
					135,
					136,
					137,
					138,
					139,
					140,
					141,
					142,
					143,
					144,
					145,
					146,
					147,
					148,
					149,
					150,
					151,
					152,
					153,
					154,
					155,
					156,
					157,
					158,
					159,
					160,
					161,
					162,
					163,
					164,
					165,
					166,
					167,
					168,
					169,
					170,
					171,
					172,
					173,
					174,
					175,
					176,
					177,
					178,
					179,
					180,
					181,
					182,
					183,
					184,
					185,
					186,
					187,
					188,
					189,
					190,
					191,
					192,
					193,
					194,
					195,
					196,
					197,
					198,
					199,
					200,
					201,
					202,
					203,
					204,
					205,
					206,
					207,
					208,
					209,
					210,
					136,
					211,
					212,
					213,
					131,
					214,
					215,
					216,
					217,
					218,
					219,
					220,
					221,
					222,
					223,
					224,
					225,
					226,
					227,
					228,
					156,
					229,
					230,
					231,
					232,
					233,
					234,
					235,
					236,
					237,
					238,
					239,
					240,
					241,
					242,
					243,
					244,
					245,
					246,
					247,
					248,
					249,
					250,
					251,
					252,
					253
				]
			}
		},
		{
			"name": "bit/platformer2",
			"pack": "bit",
			"kind": "tiles",
			"off": 170376,
			"len": 17836,
			"w": 16,
			"h": 16,
			"frames": 139,
			"fmt": 4,
			"note": ["タイル = コマ。キャラや物もタイルの中にある (cb_sprite でコマを選んで描ける)", "Tile = frame. Characters and objects are tiles too (draw them with cb_sprite and a frame number)"],
			"tiles": {
				"col0": 0,
				"row0": 13,
				"cols": 20,
				"rows": 7,
				"cells": [
					0,
					1,
					2,
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					12,
					13,
					14,
					15,
					16,
					17,
					18,
					19,
					20,
					21,
					22,
					23,
					24,
					25,
					26,
					27,
					28,
					29,
					30,
					31,
					32,
					33,
					34,
					35,
					36,
					37,
					38,
					39,
					40,
					41,
					42,
					43,
					44,
					45,
					46,
					47,
					48,
					49,
					50,
					51,
					52,
					53,
					54,
					55,
					56,
					57,
					58,
					59,
					60,
					61,
					62,
					63,
					64,
					65,
					66,
					67,
					68,
					69,
					70,
					71,
					72,
					73,
					74,
					75,
					76,
					77,
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					85,
					86,
					87,
					88,
					89,
					90,
					91,
					92,
					93,
					94,
					95,
					96,
					97,
					98,
					99,
					100,
					101,
					102,
					103,
					104,
					105,
					106,
					107,
					108,
					109,
					110,
					111,
					112,
					113,
					114,
					115,
					116,
					117,
					255,
					118,
					119,
					120,
					121,
					122,
					123,
					124,
					125,
					126,
					127,
					128,
					129,
					130,
					131,
					132,
					133,
					134,
					135,
					136,
					137,
					138
				]
			}
		}
	];
}));
//#endregion
//#region src/builtinAssetsData/car.ts
var car_exports = /* @__PURE__ */ __exportAll({ default: () => ASSETS });
var ASSETS;
var init_car = __esmMin((() => {
	ASSETS = [
		{
			"name": "car/car/ambulance",
			"pack": "car",
			"kind": "sprite",
			"off": 0,
			"len": 439,
			"w": 38,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/buggy",
			"pack": "car",
			"kind": "sprite",
			"off": 439,
			"len": 208,
			"w": 23,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/bus",
			"pack": "car",
			"kind": "sprite",
			"off": 647,
			"len": 523,
			"w": 45,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/bus-school",
			"pack": "car",
			"kind": "sprite",
			"off": 1170,
			"len": 523,
			"w": 46,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/convertible",
			"pack": "car",
			"kind": "sprite",
			"off": 1693,
			"len": 248,
			"w": 32,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/cycle",
			"pack": "car",
			"kind": "sprite",
			"off": 1941,
			"len": 120,
			"w": 16,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/cycle-low",
			"pack": "car",
			"kind": "sprite",
			"off": 2061,
			"len": 104,
			"w": 16,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/firetruck",
			"pack": "car",
			"kind": "sprite",
			"off": 2165,
			"len": 502,
			"w": 44,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/formula",
			"pack": "car",
			"kind": "sprite",
			"off": 2667,
			"len": 193,
			"w": 33,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/hotdog",
			"pack": "car",
			"kind": "sprite",
			"off": 2860,
			"len": 620,
			"w": 40,
			"h": 29,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/kart",
			"pack": "car",
			"kind": "sprite",
			"off": 3480,
			"len": 128,
			"w": 22,
			"h": 8,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/police",
			"pack": "car",
			"kind": "sprite",
			"off": 3608,
			"len": 278,
			"w": 33,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/riot",
			"pack": "car",
			"kind": "sprite",
			"off": 3886,
			"len": 460,
			"w": 40,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/rounded-green",
			"pack": "car",
			"kind": "sprite",
			"off": 4346,
			"len": 248,
			"w": 32,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/rounded-red",
			"pack": "car",
			"kind": "sprite",
			"off": 4594,
			"len": 232,
			"w": 31,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/rounded-yellow",
			"pack": "car",
			"kind": "sprite",
			"off": 4826,
			"len": 227,
			"w": 33,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/scooter",
			"pack": "car",
			"kind": "sprite",
			"off": 5053,
			"len": 112,
			"w": 15,
			"h": 9,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sedan",
			"pack": "car",
			"kind": "sprite",
			"off": 5165,
			"len": 235,
			"w": 29,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sedan-blue",
			"pack": "car",
			"kind": "sprite",
			"off": 5400,
			"len": 235,
			"w": 29,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sedan-vintage",
			"pack": "car",
			"kind": "sprite",
			"off": 5635,
			"len": 274,
			"w": 36,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sports-convertible",
			"pack": "car",
			"kind": "sprite",
			"off": 5909,
			"len": 227,
			"w": 33,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sports-green",
			"pack": "car",
			"kind": "sprite",
			"off": 6136,
			"len": 205,
			"w": 29,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sports-race",
			"pack": "car",
			"kind": "sprite",
			"off": 6341,
			"len": 244,
			"w": 34,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sports-red",
			"pack": "car",
			"kind": "sprite",
			"off": 6585,
			"len": 244,
			"w": 33,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/sports-yellow",
			"pack": "car",
			"kind": "sprite",
			"off": 6829,
			"len": 227,
			"w": 33,
			"h": 11,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/station",
			"pack": "car",
			"kind": "sprite",
			"off": 7056,
			"len": 261,
			"w": 34,
			"h": 13,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/suv",
			"pack": "car",
			"kind": "sprite",
			"off": 7317,
			"len": 280,
			"w": 31,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/suv-closed",
			"pack": "car",
			"kind": "sprite",
			"off": 7597,
			"len": 250,
			"w": 28,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/suv-green",
			"pack": "car",
			"kind": "sprite",
			"off": 7847,
			"len": 265,
			"w": 30,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/suv-large",
			"pack": "car",
			"kind": "sprite",
			"off": 8112,
			"len": 295,
			"w": 33,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/suv-military",
			"pack": "car",
			"kind": "sprite",
			"off": 8407,
			"len": 236,
			"w": 28,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/suv-travel",
			"pack": "car",
			"kind": "sprite",
			"off": 8643,
			"len": 296,
			"w": 32,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/taxi",
			"pack": "car",
			"kind": "sprite",
			"off": 8939,
			"len": 278,
			"w": 33,
			"h": 14,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/towtruck",
			"pack": "car",
			"kind": "sprite",
			"off": 9217,
			"len": 500,
			"w": 45,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/tractor",
			"pack": "car",
			"kind": "sprite",
			"off": 9717,
			"len": 256,
			"w": 24,
			"h": 18,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/transport",
			"pack": "car",
			"kind": "sprite",
			"off": 9973,
			"len": 346,
			"w": 35,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/truck",
			"pack": "car",
			"kind": "sprite",
			"off": 10319,
			"len": 760,
			"w": 59,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/truck-trailer",
			"pack": "car",
			"kind": "sprite",
			"off": 11079,
			"len": 616,
			"w": 48,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/truckcabin",
			"pack": "car",
			"kind": "sprite",
			"off": 11695,
			"len": 520,
			"w": 39,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/truckcabin-vintage",
			"pack": "car",
			"kind": "sprite",
			"off": 12215,
			"len": 340,
			"w": 30,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/truckdark",
			"pack": "car",
			"kind": "sprite",
			"off": 12555,
			"len": 439,
			"w": 37,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/truckdelivery",
			"pack": "car",
			"kind": "sprite",
			"off": 12994,
			"len": 568,
			"w": 44,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/trucktank",
			"pack": "car",
			"kind": "sprite",
			"off": 13562,
			"len": 836,
			"w": 65,
			"h": 24,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/trucktank-trailer",
			"pack": "car",
			"kind": "sprite",
			"off": 14398,
			"len": 520,
			"w": 47,
			"h": 20,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/van",
			"pack": "car",
			"kind": "sprite",
			"off": 14918,
			"len": 329,
			"w": 33,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/van-flat",
			"pack": "car",
			"kind": "sprite",
			"off": 15247,
			"len": 363,
			"w": 37,
			"h": 17,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/van-large",
			"pack": "car",
			"kind": "sprite",
			"off": 15610,
			"len": 382,
			"w": 35,
			"h": 19,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/van-small",
			"pack": "car",
			"kind": "sprite",
			"off": 15992,
			"len": 296,
			"w": 31,
			"h": 16,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/vendor",
			"pack": "car",
			"kind": "sprite",
			"off": 16288,
			"len": 458,
			"w": 38,
			"h": 22,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/car/vintage",
			"pack": "car",
			"kind": "sprite",
			"off": 16746,
			"len": 256,
			"w": 36,
			"h": 12,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man",
			"pack": "car",
			"kind": "sprite",
			"off": 17002,
			"len": 115,
			"w": 9,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-convertible",
			"pack": "car",
			"kind": "sprite",
			"off": 17117,
			"len": 68,
			"w": 7,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-cycle",
			"pack": "car",
			"kind": "sprite",
			"off": 17185,
			"len": 100,
			"w": 8,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-down",
			"pack": "car",
			"kind": "sprite",
			"off": 17285,
			"len": 80,
			"w": 15,
			"h": 5,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-fall",
			"pack": "car",
			"kind": "sprite",
			"off": 17365,
			"len": 130,
			"w": 12,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-kart",
			"pack": "car",
			"kind": "sprite",
			"off": 17495,
			"len": 80,
			"w": 8,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-point",
			"pack": "car",
			"kind": "sprite",
			"off": 17575,
			"len": 145,
			"w": 13,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-walk1",
			"pack": "car",
			"kind": "sprite",
			"off": 17720,
			"len": 100,
			"w": 7,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/man-walk2",
			"pack": "car",
			"kind": "sprite",
			"off": 17820,
			"len": 130,
			"w": 11,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman",
			"pack": "car",
			"kind": "sprite",
			"off": 17950,
			"len": 100,
			"w": 7,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-convertible",
			"pack": "car",
			"kind": "sprite",
			"off": 18050,
			"len": 68,
			"w": 7,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-cycle",
			"pack": "car",
			"kind": "sprite",
			"off": 18118,
			"len": 100,
			"w": 8,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-down",
			"pack": "car",
			"kind": "sprite",
			"off": 18218,
			"len": 72,
			"w": 15,
			"h": 4,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-fall",
			"pack": "car",
			"kind": "sprite",
			"off": 18290,
			"len": 130,
			"w": 12,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-kart",
			"pack": "car",
			"kind": "sprite",
			"off": 18420,
			"len": 80,
			"w": 8,
			"h": 10,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-point",
			"pack": "car",
			"kind": "sprite",
			"off": 18500,
			"len": 145,
			"w": 13,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-walk1",
			"pack": "car",
			"kind": "sprite",
			"off": 18645,
			"len": 85,
			"w": 6,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/char/woman-walk2",
			"pack": "car",
			"kind": "sprite",
			"off": 18730,
			"len": 130,
			"w": 11,
			"h": 15,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/prop/barrier",
			"pack": "car",
			"kind": "sprite",
			"off": 18860,
			"len": 131,
			"w": 25,
			"h": 7,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/prop/highway",
			"pack": "car",
			"kind": "sprite",
			"off": 18991,
			"len": 536,
			"w": 32,
			"h": 31,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/prop/light",
			"pack": "car",
			"kind": "sprite",
			"off": 19527,
			"len": 148,
			"w": 7,
			"h": 27,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/prop/light-double",
			"pack": "car",
			"kind": "sprite",
			"off": 19675,
			"len": 229,
			"w": 13,
			"h": 27,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/prop/sign-blue",
			"pack": "car",
			"kind": "sprite",
			"off": 19904,
			"len": 124,
			"w": 7,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/prop/sign-red",
			"pack": "car",
			"kind": "sprite",
			"off": 20028,
			"len": 124,
			"w": 7,
			"h": 21,
			"frames": 1,
			"fmt": 4
		},
		{
			"name": "car/prop/sign-street",
			"pack": "car",
			"kind": "sprite",
			"off": 20152,
			"len": 145,
			"w": 9,
			"h": 21,
			"frames": 1,
			"fmt": 4
		}
	];
}));
//#endregion
//#region src/builtinAssetsData.ts
var BUILTIN_ASSET_PACKS = [
	{
		"id": "ninja",
		"title": ["忍者アドベンチャー", "Ninja Adventure"],
		"file": "ninja.4e67e33ee0.bin",
		"bytes": 2499026,
		"credits": [{
			"title": "Ninja Adventure Asset Pack",
			"author": "Pixel-boy・AAA",
			"license": "CC0 1.0",
			"url": "https://pixel-boy.itch.io/ninja-adventure-asset-pack"
		}, {
			"title": "Superpowers Asset Packs",
			"author": "Pixel-boy (Sparklin Labs)",
			"license": "CC0 1.0",
			"url": "http://superpowers-html5.com/"
		}],
		"count": 1312
	},
	{
		"id": "dungeon",
		"title": ["ダンジョン", "Dungeon"],
		"file": "dungeon.8f05e671b5.bin",
		"bytes": 283684,
		"credits": [{
			"title": "16x16 DungeonTileset II",
			"author": "0x72",
			"license": "CC0 1.0",
			"url": "https://0x72.itch.io/dungeontileset-ii"
		}, {
			"title": "Dungeon Tileset II Extended",
			"author": "Niji (nijikokun)",
			"license": "CC0 1.0",
			"url": "https://nijikokun.itch.io/dungeontileset-ii-extended"
		}],
		"count": 182
	},
	{
		"id": "tiny",
		"title": ["ちいさな世界 (Kenney)", "Tiny (Kenney)"],
		"file": "tiny.de32bae349.bin",
		"bytes": 153392,
		"credits": [
			{
				"title": "Kenney Tiny Town",
				"author": "Kenney (kenney.nl)",
				"license": "CC0 1.0",
				"url": "https://kenney.nl/assets/tiny-town"
			},
			{
				"title": "Kenney Tiny Dungeon",
				"author": "Kenney (kenney.nl)",
				"license": "CC0 1.0",
				"url": "https://kenney.nl/assets/tiny-dungeon"
			},
			{
				"title": "Kenney Tiny Battle",
				"author": "Kenney (kenney.nl)",
				"license": "CC0 1.0",
				"url": "https://kenney.nl/assets/tiny-battle"
			},
			{
				"title": "Kenney Tiny Ski",
				"author": "Kenney (kenney.nl)",
				"license": "CC0 1.0",
				"url": "https://kenney.nl/assets/tiny-ski"
			}
		],
		"count": 4
	},
	{
		"id": "shmup",
		"title": ["縦シューティング (Kenney)", "Shmup (Kenney)"],
		"file": "shmup.574730f64c.bin",
		"bytes": 44492,
		"credits": [{
			"title": "Kenney Pixel Shmup",
			"author": "Kenney (kenney.nl)",
			"license": "CC0 1.0",
			"url": "https://kenney.nl/assets/pixel-shmup"
		}],
		"count": 25
	},
	{
		"id": "space",
		"title": ["スペースシューター", "Space Shooter"],
		"file": "space.3dc62269b3.bin",
		"bytes": 117188,
		"credits": [{
			"title": "Superpowers Asset Packs",
			"author": "Pixel-boy (Sparklin Labs)",
			"license": "CC0 1.0",
			"url": "http://superpowers-html5.com/"
		}],
		"count": 62
	},
	{
		"id": "sunny",
		"title": ["サニーランド (横スクロール)", "Sunny Land (platformer)"],
		"file": "sunny.a59fcd9c05.bin",
		"bytes": 188805,
		"credits": [{
			"title": "Sunny Land",
			"author": "ansimuz (Luis Zuno)",
			"license": "CC0 1.0",
			"url": "https://ansimuz.itch.io/sunny-land-pixel-game-art"
		}],
		"count": 52
	},
	{
		"id": "cards",
		"title": ["トランプ・サイコロ (Kenney)", "Cards and dice (Kenney)"],
		"file": "cards.db19049a74.bin",
		"bytes": 75072,
		"credits": [{
			"title": "Kenney Playing Cards Pack",
			"author": "Kenney (kenney.nl)",
			"license": "CC0 1.0",
			"url": "https://kenney.nl/assets/playing-cards-pack"
		}],
		"count": 136
	},
	{
		"id": "bit",
		"title": ["1 ビット (Kenney)", "1-Bit (Kenney)"],
		"file": "bit.b152e37e4e.bin",
		"bytes": 188212,
		"credits": [{
			"title": "Kenney 1-Bit Pack",
			"author": "Kenney (kenney.nl)",
			"license": "CC0 1.0",
			"url": "https://kenney.nl/assets/1-bit-pack"
		}, {
			"title": "Kenney 1-Bit Platformer Pack",
			"author": "Kenney (kenney.nl)",
			"license": "CC0 1.0",
			"url": "https://kenney.nl/assets/1-bit-platformer-pack"
		}],
		"count": 7
	},
	{
		"id": "car",
		"title": ["車 (Kenney)", "Vehicles (Kenney)"],
		"file": "car.2835d5f6e8.bin",
		"bytes": 20297,
		"credits": [{
			"title": "Kenney Pixel Vehicle Pack",
			"author": "Kenney (kenney.nl)",
			"license": "CC0 1.0",
			"url": "https://kenney.nl/assets/pixel-vehicle-pack"
		}],
		"count": 75
	}
];
/** タイルセット (マップ作成の選び先) */
var BUILTIN_TILESETS = [
	{
		"name": "ninja/tiles-field",
		"pack": "ninja",
		"frames": 253
	},
	{
		"name": "ninja/tiles-dungeon",
		"pack": "ninja",
		"frames": 245
	},
	{
		"name": "ninja/tiles/elements",
		"pack": "ninja",
		"frames": 20
	},
	{
		"name": "ninja/tiles/pipes",
		"pack": "ninja",
		"frames": 42
	},
	{
		"name": "ninja/tiles/bed",
		"pack": "ninja",
		"frames": 122
	},
	{
		"name": "ninja/tiles/camp",
		"pack": "ninja",
		"frames": 165
	},
	{
		"name": "ninja/tiles/desert",
		"pack": "ninja",
		"frames": 210
	},
	{
		"name": "ninja/tiles/dungeon",
		"pack": "ninja",
		"frames": 25
	},
	{
		"name": "ninja/tiles/element",
		"pack": "ninja",
		"frames": 146
	},
	{
		"name": "ninja/tiles/field",
		"pack": "ninja",
		"frames": 65
	},
	{
		"name": "ninja/tiles/floor1",
		"pack": "ninja",
		"frames": 237
	},
	{
		"name": "ninja/tiles/floor2",
		"pack": "ninja",
		"frames": 212
	},
	{
		"name": "ninja/tiles/floor-b",
		"pack": "ninja",
		"frames": 48
	},
	{
		"name": "ninja/tiles/floor-detail",
		"pack": "ninja",
		"frames": 33
	},
	{
		"name": "ninja/tiles/hole",
		"pack": "ninja",
		"frames": 47
	},
	{
		"name": "ninja/tiles/house1",
		"pack": "ninja",
		"frames": 244
	},
	{
		"name": "ninja/tiles/house2",
		"pack": "ninja",
		"frames": 225
	},
	{
		"name": "ninja/tiles/house3",
		"pack": "ninja",
		"frames": 152
	},
	{
		"name": "ninja/tiles/interior-floor1",
		"pack": "ninja",
		"frames": 240
	},
	{
		"name": "ninja/tiles/interior-floor2",
		"pack": "ninja",
		"frames": 54
	},
	{
		"name": "ninja/tiles/logic",
		"pack": "ninja",
		"frames": 80
	},
	{
		"name": "ninja/tiles/nature1",
		"pack": "ninja",
		"frames": 243
	},
	{
		"name": "ninja/tiles/nature2",
		"pack": "ninja",
		"frames": 99
	},
	{
		"name": "ninja/tiles/relief",
		"pack": "ninja",
		"frames": 98
	},
	{
		"name": "ninja/tiles/relief-detail",
		"pack": "ninja",
		"frames": 51
	},
	{
		"name": "ninja/tiles/temple1",
		"pack": "ninja",
		"frames": 241
	},
	{
		"name": "ninja/tiles/temple2",
		"pack": "ninja",
		"frames": 19
	},
	{
		"name": "ninja/tiles/towers",
		"pack": "ninja",
		"frames": 114
	},
	{
		"name": "ninja/tiles/village-abandoned",
		"pack": "ninja",
		"frames": 222
	},
	{
		"name": "ninja/tiles/volcan",
		"pack": "ninja",
		"frames": 45
	},
	{
		"name": "ninja/tiles/volcano",
		"pack": "ninja",
		"frames": 198
	},
	{
		"name": "ninja/tiles/wall-simple",
		"pack": "ninja",
		"frames": 83
	},
	{
		"name": "ninja/tiles/water1",
		"pack": "ninja",
		"frames": 248
	},
	{
		"name": "ninja/tiles/water2",
		"pack": "ninja",
		"frames": 9
	},
	{
		"name": "ninja/tiles/world-map1",
		"pack": "ninja",
		"frames": 234
	},
	{
		"name": "ninja/tiles/world-map2",
		"pack": "ninja",
		"frames": 234
	},
	{
		"name": "dungeon/floor",
		"pack": "dungeon",
		"frames": 45
	},
	{
		"name": "dungeon/walls",
		"pack": "dungeon",
		"frames": 45
	},
	{
		"name": "dungeon/ext1",
		"pack": "dungeon",
		"frames": 237
	},
	{
		"name": "dungeon/ext2",
		"pack": "dungeon",
		"frames": 244
	},
	{
		"name": "dungeon/ext3",
		"pack": "dungeon",
		"frames": 245
	},
	{
		"name": "tiny/town",
		"pack": "tiny",
		"frames": 132
	},
	{
		"name": "tiny/dungeon",
		"pack": "tiny",
		"frames": 130
	},
	{
		"name": "tiny/battle",
		"pack": "tiny",
		"frames": 198
	},
	{
		"name": "tiny/ski",
		"pack": "tiny",
		"frames": 131
	},
	{
		"name": "shmup/tiles",
		"pack": "shmup",
		"frames": 120
	},
	{
		"name": "space/tiles",
		"pack": "space",
		"frames": 161
	},
	{
		"name": "sunny/tiles",
		"pack": "sunny",
		"frames": 121
	},
	{
		"name": "bit/tiles1",
		"pack": "bit",
		"frames": 244
	},
	{
		"name": "bit/tiles2",
		"pack": "bit",
		"frames": 244
	},
	{
		"name": "bit/tiles3",
		"pack": "bit",
		"frames": 245
	},
	{
		"name": "bit/tiles4",
		"pack": "bit",
		"frames": 244
	},
	{
		"name": "bit/tiles5",
		"pack": "bit",
		"frames": 98
	},
	{
		"name": "bit/platformer1",
		"pack": "bit",
		"frames": 254
	},
	{
		"name": "bit/platformer2",
		"pack": "bit",
		"frames": 139
	}
];
/** パックの一覧を読む (Vite が別のファイルに分ける) */
var BUILTIN_ASSET_LOADERS = {
	"ninja": () => Promise.resolve().then(() => (init_ninja(), ninja_exports)),
	"dungeon": () => Promise.resolve().then(() => (init_dungeon(), dungeon_exports)),
	"tiny": () => Promise.resolve().then(() => (init_tiny(), tiny_exports)),
	"shmup": () => Promise.resolve().then(() => (init_shmup(), shmup_exports)),
	"space": () => Promise.resolve().then(() => (init_space(), space_exports)),
	"sunny": () => Promise.resolve().then(() => (init_sunny(), sunny_exports)),
	"cards": () => Promise.resolve().then(() => (init_cards(), cards_exports)),
	"bit": () => Promise.resolve().then(() => (init_bit(), bit_exports)),
	"car": () => Promise.resolve().then(() => (init_car(), car_exports))
};
//#endregion
//#region src/builtinSoundsData.ts
var builtinSoundsData_exports = /* @__PURE__ */ __exportAll({ default: () => BUILTIN_SOUNDS });
var BUILTIN_SOUNDS;
var init_builtinSoundsData = __esmMin((() => {
	BUILTIN_SOUNDS = {
		"bgm/ancient-library": [
			"mid",
			70.352,
			"bgm/ancient-library.f39cc91e7e.mid"
		],
		"bgm/battle-theme": [
			"mid",
			80.756,
			"bgm/battle-theme.110547e7ec.mid"
		],
		"bgm/battle-theme-ii": [
			"mid",
			46.427,
			"bgm/battle-theme-ii.490ba28526.mid"
		],
		"bgm/battle-theme-iii": [
			"mid",
			85.055,
			"bgm/battle-theme-iii.7c55b69884.mid"
		],
		"bgm/battle-theme-iv": [
			"mid",
			85.227,
			"bgm/battle-theme-iv.36d65b6d77.mid"
		],
		"bgm/boss-battle": [
			"mid",
			50.909,
			"bgm/boss-battle.1fb2fcbad9.mid"
		],
		"bgm/crisis": [
			"mid",
			42.043,
			"bgm/crisis.c41828ad1d.mid"
		],
		"bgm/dangerous-cave": [
			"mid",
			79.291,
			"bgm/dangerous-cave.b89979995a.mid"
		],
		"bgm/dark-factory": [
			"mid",
			62.815,
			"bgm/dark-factory.01d66022a3.mid"
		],
		"bgm/demon-king-castle": [
			"mid",
			90.006,
			"bgm/demon-king-castle.0456ffa242.mid"
		],
		"bgm/dwarven-mine": [
			"mid",
			50.775,
			"bgm/dwarven-mine.408f9c817a.mid"
		],
		"bgm/east-town": [
			"mid",
			58.788,
			"bgm/east-town.812bc5ffd4.mid"
		],
		"bgm/goofy-monster": [
			"mid",
			32.006,
			"bgm/goofy-monster.9db2d325f0.mid"
		],
		"bgm/hidden-cavern": [
			"mid",
			81.832,
			"bgm/hidden-cavern.92ffa48dd0.mid"
		],
		"bgm/holy-sanctuary": [
			"mid",
			74.674,
			"bgm/holy-sanctuary.6f770b104f.mid"
		],
		"bgm/i-am-not-clumsy": [
			"mid",
			39.284,
			"bgm/i-am-not-clumsy.1350ab761c.mid"
		],
		"bgm/infinite-darkness": [
			"mid",
			82.295,
			"bgm/infinite-darkness.270c5ba34d.mid"
		],
		"bgm/jester-battle": [
			"mid",
			96.009,
			"bgm/jester-battle.a4318f0f89.mid"
		],
		"bgm/jester-theme": [
			"mid",
			32.553,
			"bgm/jester-theme.15ac3f18c0.mid"
		],
		"bgm/last-mission": [
			"mid",
			68.58,
			"bgm/last-mission.686fbbde57.mid"
		],
		"bgm/lively-city": [
			"mid",
			64.627,
			"bgm/lively-city.18a295e3dc.mid"
		],
		"bgm/long-journey": [
			"mid",
			45.702,
			"bgm/long-journey.8231dbd97a.mid"
		],
		"bgm/magic-temple": [
			"mid",
			55.934,
			"bgm/magic-temple.d7ddad7d06.mid"
		],
		"bgm/malicious-scheme": [
			"mid",
			71.216,
			"bgm/malicious-scheme.052306830b.mid"
		],
		"bgm/mechanical-complex": [
			"mid",
			81.367,
			"bgm/mechanical-complex.5b3b050ad5.mid"
		],
		"bgm/military-base": [
			"mid",
			48.992,
			"bgm/military-base.144a78d5d9.mid"
		],
		"bgm/monstervania-i": [
			"mid",
			60.009,
			"bgm/monstervania-i.d1f093b8a7.mid"
		],
		"bgm/monstervania-ii": [
			"mid",
			71.651,
			"bgm/monstervania-ii.7e3919d61d.mid"
		],
		"bgm/peaceful-village": [
			"mid",
			85.551,
			"bgm/peaceful-village.ef5197c56f.mid"
		],
		"bgm/perilous-dungeon": [
			"mid",
			112.51,
			"bgm/perilous-dungeon.443f9faecb.mid"
		],
		"bgm/pyramid": [
			"mid",
			46.166,
			"bgm/pyramid.2f6a95494c.mid"
		],
		"bgm/royal-castle": [
			"mid",
			77.154,
			"bgm/royal-castle.a76a6fad73.mid"
		],
		"bgm/rush-point": [
			"mid",
			75.437,
			"bgm/rush-point.3a75dd9065.mid"
		],
		"bgm/slay-the-evil": [
			"mid",
			41.152,
			"bgm/slay-the-evil.15f532d3d4.mid"
		],
		"bgm/space-adventure": [
			"mid",
			82.295,
			"bgm/space-adventure.a14d954ca8.mid"
		],
		"bgm/spirit-forest": [
			"mid",
			81.29,
			"bgm/spirit-forest.f145f916c5.mid"
		],
		"bgm/strong-boss": [
			"mid",
			66.843,
			"bgm/strong-boss.69fdcc4d4b.mid"
		],
		"bgm/the-evil-one": [
			"mid",
			82.653,
			"bgm/the-evil-one.2034f2447c.mid"
		],
		"bgm/the-old-magician": [
			"mid",
			47.537,
			"bgm/the-old-magician.0ef8e8d597.mid"
		],
		"bgm/the-quiet-spy": [
			"mid",
			50.919,
			"bgm/the-quiet-spy.6d6c7fb84d.mid"
		],
		"bgm/traveling-the-sky": [
			"mid",
			70.087,
			"bgm/traveling-the-sky.1cadfd81f6.mid"
		],
		"bgm/truth": [
			"mid",
			55.393,
			"bgm/truth.35d380662a.mid"
		],
		"bgm/unknown-island": [
			"mid",
			57.036,
			"bgm/unknown-island.62f18347dd.mid"
		],
		"bgm/unknown-planet": [
			"mid",
			68.58,
			"bgm/unknown-planet.cfc630eebe.mid"
		],
		"bgm/volcanic-crater": [
			"mid",
			85.551,
			"bgm/volcanic-crater.a0ddfe20a2.mid"
		],
		"bgm/wood-forest-town": [
			"mid",
			59.435,
			"bgm/wood-forest-town.56a57a9a71.mid"
		],
		"sfx/alarm-loop1": [
			"wav",
			.833,
			"sfx/alarm-loop1.995f798375.wav"
		],
		"sfx/alarm-loop2": [
			"wav",
			.833,
			"sfx/alarm-loop2.303567ce63.wav"
		],
		"sfx/alarm-loop3": [
			"wav",
			1.111,
			"sfx/alarm-loop3.6684ef8286.wav"
		],
		"sfx/alarm-loop4": [
			"wav",
			1.018,
			"sfx/alarm-loop4.80072b2256.wav"
		],
		"sfx/alarm-loop5": [
			"wav",
			.555,
			"sfx/alarm-loop5.655298f8d1.wav"
		],
		"sfx/alarm-loop6": [
			"wav",
			.555,
			"sfx/alarm-loop6.a24dd83d1c.wav"
		],
		"sfx/alarm-loop7": [
			"wav",
			.74,
			"sfx/alarm-loop7.17f3a1e56b.wav"
		],
		"sfx/alarm-loop8": [
			"wav",
			.74,
			"sfx/alarm-loop8.1f11577da3.wav"
		],
		"sfx/coin-cluster1": [
			"wav",
			.74,
			"sfx/coin-cluster1.af867f74d3.wav"
		],
		"sfx/coin-cluster2": [
			"wav",
			.463,
			"sfx/coin-cluster2.787e293bdb.wav"
		],
		"sfx/coin-cluster3": [
			"wav",
			.555,
			"sfx/coin-cluster3.d33907af5f.wav"
		],
		"sfx/coin-cluster4": [
			"wav",
			.74,
			"sfx/coin-cluster4.9e128f7346.wav"
		],
		"sfx/coin-cluster5": [
			"wav",
			.74,
			"sfx/coin-cluster5.64319cda23.wav"
		],
		"sfx/coin-cluster6": [
			"wav",
			.74,
			"sfx/coin-cluster6.d5b5f36568.wav"
		],
		"sfx/coin-cluster7": [
			"wav",
			.555,
			"sfx/coin-cluster7.efb1956c7c.wav"
		],
		"sfx/coin-cluster8": [
			"wav",
			1.018,
			"sfx/coin-cluster8.95b94e1a13.wav"
		],
		"sfx/coin-cluster9": [
			"wav",
			.833,
			"sfx/coin-cluster9.851dad8aff.wav"
		],
		"sfx/coin-double1": [
			"wav",
			.278,
			"sfx/coin-double1.ad79859452.wav"
		],
		"sfx/coin-double2": [
			"wav",
			.37,
			"sfx/coin-double2.45e73d0278.wav"
		],
		"sfx/coin-double3": [
			"wav",
			.37,
			"sfx/coin-double3.46d257779f.wav"
		],
		"sfx/coin-double4": [
			"wav",
			.278,
			"sfx/coin-double4.8bfd5baf81.wav"
		],
		"sfx/coin-double5": [
			"wav",
			.185,
			"sfx/coin-double5.0fadf90a77.wav"
		],
		"sfx/coin-double6": [
			"wav",
			.278,
			"sfx/coin-double6.71953a89a2.wav"
		],
		"sfx/coin-double7": [
			"wav",
			.093,
			"sfx/coin-double7.b394983f71.wav"
		],
		"sfx/coin-single1": [
			"wav",
			.463,
			"sfx/coin-single1.d5a33fc2a0.wav"
		],
		"sfx/coin-single2": [
			"wav",
			.185,
			"sfx/coin-single2.c71b52017c.wav"
		],
		"sfx/coin-single3": [
			"wav",
			.185,
			"sfx/coin-single3.1ecff974df.wav"
		],
		"sfx/coin-single4": [
			"wav",
			.185,
			"sfx/coin-single4.8645b490fb.wav"
		],
		"sfx/coin-single5": [
			"wav",
			.185,
			"sfx/coin-single5.3c63db095c.wav"
		],
		"sfx/coin-single6": [
			"wav",
			.463,
			"sfx/coin-single6.efa8405305.wav"
		],
		"sfx/damage-hit1": [
			"wav",
			.093,
			"sfx/damage-hit1.a9e5016ebd.wav"
		],
		"sfx/damage-hit10": [
			"wav",
			.093,
			"sfx/damage-hit10.560557ea88.wav"
		],
		"sfx/damage-hit2": [
			"wav",
			.093,
			"sfx/damage-hit2.1ddb9d7367.wav"
		],
		"sfx/damage-hit3": [
			"wav",
			.185,
			"sfx/damage-hit3.7705446f5f.wav"
		],
		"sfx/damage-hit4": [
			"wav",
			.093,
			"sfx/damage-hit4.2096397345.wav"
		],
		"sfx/damage-hit5": [
			"wav",
			.185,
			"sfx/damage-hit5.ce0055db7e.wav"
		],
		"sfx/damage-hit6": [
			"wav",
			.093,
			"sfx/damage-hit6.ec6f6263e0.wav"
		],
		"sfx/damage-hit7": [
			"wav",
			.093,
			"sfx/damage-hit7.f58d83f433.wav"
		],
		"sfx/damage-hit8": [
			"wav",
			.093,
			"sfx/damage-hit8.d1b1937e06.wav"
		],
		"sfx/damage-hit9": [
			"wav",
			.093,
			"sfx/damage-hit9.49dd61b0a8.wav"
		],
		"sfx/deathscream-alien1": [
			"wav",
			1.574,
			"sfx/deathscream-alien1.bb7eef9870.wav"
		],
		"sfx/deathscream-alien2": [
			"wav",
			.833,
			"sfx/deathscream-alien2.c14b6181e4.wav"
		],
		"sfx/deathscream-alien3": [
			"wav",
			.926,
			"sfx/deathscream-alien3.8a5ee269cd.wav"
		],
		"sfx/deathscream-alien4": [
			"wav",
			.926,
			"sfx/deathscream-alien4.ca1b9cf4dc.wav"
		],
		"sfx/deathscream-alien5": [
			"wav",
			.74,
			"sfx/deathscream-alien5.dc49e5b0db.wav"
		],
		"sfx/deathscream-alien6": [
			"wav",
			.463,
			"sfx/deathscream-alien6.1da5d77cc1.wav"
		],
		"sfx/deathscream-android1": [
			"wav",
			.463,
			"sfx/deathscream-android1.f52bdc2fdc.wav"
		],
		"sfx/deathscream-android2": [
			"wav",
			.463,
			"sfx/deathscream-android2.0d73cd58aa.wav"
		],
		"sfx/deathscream-android3": [
			"wav",
			.463,
			"sfx/deathscream-android3.2fc8b5c724.wav"
		],
		"sfx/deathscream-android4": [
			"wav",
			.463,
			"sfx/deathscream-android4.83c6835fa7.wav"
		],
		"sfx/deathscream-android5": [
			"wav",
			.37,
			"sfx/deathscream-android5.2b44f69d11.wav"
		],
		"sfx/deathscream-android6": [
			"wav",
			.463,
			"sfx/deathscream-android6.afdfb6146e.wav"
		],
		"sfx/deathscream-android7": [
			"wav",
			.463,
			"sfx/deathscream-android7.edef818f58.wav"
		],
		"sfx/deathscream-android8": [
			"wav",
			.463,
			"sfx/deathscream-android8.28f883baa0.wav"
		],
		"sfx/deathscream-human1": [
			"wav",
			.555,
			"sfx/deathscream-human1.9145b10902.wav"
		],
		"sfx/deathscream-human10": [
			"wav",
			.463,
			"sfx/deathscream-human10.a171bfcab2.wav"
		],
		"sfx/deathscream-human2": [
			"wav",
			.648,
			"sfx/deathscream-human2.f44bc91d12.wav"
		],
		"sfx/deathscream-human3": [
			"wav",
			.74,
			"sfx/deathscream-human3.49f1338d61.wav"
		],
		"sfx/deathscream-human4": [
			"wav",
			.555,
			"sfx/deathscream-human4.1e926b29c1.wav"
		],
		"sfx/deathscream-human5": [
			"wav",
			.74,
			"sfx/deathscream-human5.6063823cc5.wav"
		],
		"sfx/deathscream-human6": [
			"wav",
			.463,
			"sfx/deathscream-human6.ece80db90e.wav"
		],
		"sfx/deathscream-human7": [
			"wav",
			.463,
			"sfx/deathscream-human7.5da5f40b15.wav"
		],
		"sfx/deathscream-human8": [
			"wav",
			.463,
			"sfx/deathscream-human8.c68ae0b5ac.wav"
		],
		"sfx/deathscream-human9": [
			"wav",
			.463,
			"sfx/deathscream-human9.f130666cf9.wav"
		],
		"sfx/deathscream-robot1": [
			"wav",
			.648,
			"sfx/deathscream-robot1.2de4093a9e.wav"
		],
		"sfx/deathscream-robot2": [
			"wav",
			.833,
			"sfx/deathscream-robot2.eb11b5022c.wav"
		],
		"sfx/deathscream-robot3": [
			"wav",
			1.944,
			"sfx/deathscream-robot3.610eb68b68.wav"
		],
		"sfx/deathscream-robot4": [
			"wav",
			.648,
			"sfx/deathscream-robot4.16aa8923ba.wav"
		],
		"sfx/exp-cluster1": [
			"wav",
			2.499,
			"sfx/exp-cluster1.e3a4c073c3.wav"
		],
		"sfx/exp-cluster10": [
			"wav",
			1.944,
			"sfx/exp-cluster10.dce02ab53f.wav"
		],
		"sfx/exp-cluster2": [
			"wav",
			1.203,
			"sfx/exp-cluster2.420e58600f.wav"
		],
		"sfx/exp-cluster3": [
			"wav",
			1.481,
			"sfx/exp-cluster3.893e4eecd7.wav"
		],
		"sfx/exp-cluster4": [
			"wav",
			.648,
			"sfx/exp-cluster4.3bb2be5ade.wav"
		],
		"sfx/exp-cluster5": [
			"wav",
			1.574,
			"sfx/exp-cluster5.4636e2c0be.wav"
		],
		"sfx/exp-cluster6": [
			"wav",
			1.388,
			"sfx/exp-cluster6.704b308c4f.wav"
		],
		"sfx/exp-cluster7": [
			"wav",
			1.018,
			"sfx/exp-cluster7.e8b1f1a40f.wav"
		],
		"sfx/exp-cluster8": [
			"wav",
			2.499,
			"sfx/exp-cluster8.49f9cdff04.wav"
		],
		"sfx/exp-cluster9": [
			"wav",
			2.314,
			"sfx/exp-cluster9.172e54ed65.wav"
		],
		"sfx/exp-double1": [
			"wav",
			1.574,
			"sfx/exp-double1.4b8896eed3.wav"
		],
		"sfx/exp-double2": [
			"wav",
			1.388,
			"sfx/exp-double2.6cb22673a0.wav"
		],
		"sfx/exp-double3": [
			"wav",
			1.388,
			"sfx/exp-double3.6cab266c88.wav"
		],
		"sfx/exp-long1": [
			"wav",
			1.759,
			"sfx/exp-long1.761ddbbd40.wav"
		],
		"sfx/exp-long2": [
			"wav",
			2.314,
			"sfx/exp-long2.f85b2b0989.wav"
		],
		"sfx/exp-long3": [
			"wav",
			2.036,
			"sfx/exp-long3.7977c21fb7.wav"
		],
		"sfx/exp-long4": [
			"wav",
			2.221,
			"sfx/exp-long4.75b1ee46a6.wav"
		],
		"sfx/exp-long5": [
			"wav",
			4.721,
			"sfx/exp-long5.9e05afc2f0.wav"
		],
		"sfx/exp-long6": [
			"wav",
			4.721,
			"sfx/exp-long6.1bcedfb187.wav"
		],
		"sfx/exp-medium1": [
			"wav",
			1.759,
			"sfx/exp-medium1.50cde2ffb3.wav"
		],
		"sfx/exp-medium10": [
			"wav",
			1.111,
			"sfx/exp-medium10.e294a692af.wav"
		],
		"sfx/exp-medium2": [
			"wav",
			1.481,
			"sfx/exp-medium2.d1510c59ae.wav"
		],
		"sfx/exp-medium3": [
			"wav",
			1.203,
			"sfx/exp-medium3.c14294c32a.wav"
		],
		"sfx/exp-medium4": [
			"wav",
			2.129,
			"sfx/exp-medium4.bfa315930e.wav"
		],
		"sfx/exp-medium5": [
			"wav",
			1.296,
			"sfx/exp-medium5.d6964456fb.wav"
		],
		"sfx/exp-medium6": [
			"wav",
			1.296,
			"sfx/exp-medium6.cf67802d17.wav"
		],
		"sfx/exp-medium7": [
			"wav",
			1.296,
			"sfx/exp-medium7.c15808d402.wav"
		],
		"sfx/exp-medium8": [
			"wav",
			1.203,
			"sfx/exp-medium8.1aee04bfc6.wav"
		],
		"sfx/exp-medium9": [
			"wav",
			1.851,
			"sfx/exp-medium9.e5fb91b10e.wav"
		],
		"sfx/exp-odd1": [
			"wav",
			1.296,
			"sfx/exp-odd1.24f8faebfc.wav"
		],
		"sfx/exp-odd2": [
			"wav",
			3.24,
			"sfx/exp-odd2.9a6de41f3f.wav"
		],
		"sfx/exp-odd3": [
			"wav",
			1.574,
			"sfx/exp-odd3.ba40e9ce93.wav"
		],
		"sfx/exp-odd4": [
			"wav",
			1.944,
			"sfx/exp-odd4.680c09778d.wav"
		],
		"sfx/exp-odd5": [
			"wav",
			1.296,
			"sfx/exp-odd5.4031b2349d.wav"
		],
		"sfx/exp-odd6": [
			"wav",
			1.018,
			"sfx/exp-odd6.a79f5725df.wav"
		],
		"sfx/exp-odd7": [
			"wav",
			.74,
			"sfx/exp-odd7.4ca9848bde.wav"
		],
		"sfx/exp-short-hard1": [
			"wav",
			.648,
			"sfx/exp-short-hard1.21d34a6d18.wav"
		],
		"sfx/exp-short-hard10": [
			"wav",
			.555,
			"sfx/exp-short-hard10.f00d323f20.wav"
		],
		"sfx/exp-short-hard2": [
			"wav",
			.555,
			"sfx/exp-short-hard2.269e6c76f5.wav"
		],
		"sfx/exp-short-hard3": [
			"wav",
			.648,
			"sfx/exp-short-hard3.4aed3c102d.wav"
		],
		"sfx/exp-short-hard4": [
			"wav",
			.555,
			"sfx/exp-short-hard4.b0e6e8b041.wav"
		],
		"sfx/exp-short-hard5": [
			"wav",
			.926,
			"sfx/exp-short-hard5.4763ed098d.wav"
		],
		"sfx/exp-short-hard6": [
			"wav",
			.648,
			"sfx/exp-short-hard6.461913834c.wav"
		],
		"sfx/exp-short-hard7": [
			"wav",
			4.813,
			"sfx/exp-short-hard7.a0cdb33750.wav"
		],
		"sfx/exp-short-hard8": [
			"wav",
			.648,
			"sfx/exp-short-hard8.9711c0d8e0.wav"
		],
		"sfx/exp-short-hard9": [
			"wav",
			.74,
			"sfx/exp-short-hard9.d5d7a86c1f.wav"
		],
		"sfx/exp-short-soft1": [
			"wav",
			.555,
			"sfx/exp-short-soft1.c43dea7537.wav"
		],
		"sfx/exp-short-soft10": [
			"wav",
			.555,
			"sfx/exp-short-soft10.93c5913650.wav"
		],
		"sfx/exp-short-soft2": [
			"wav",
			.648,
			"sfx/exp-short-soft2.925b491ec6.wav"
		],
		"sfx/exp-short-soft3": [
			"wav",
			.833,
			"sfx/exp-short-soft3.5487c671cc.wav"
		],
		"sfx/exp-short-soft4": [
			"wav",
			.648,
			"sfx/exp-short-soft4.f6bbda9e1d.wav"
		],
		"sfx/exp-short-soft5": [
			"wav",
			.555,
			"sfx/exp-short-soft5.37e7270ccd.wav"
		],
		"sfx/exp-short-soft6": [
			"wav",
			.555,
			"sfx/exp-short-soft6.501081ff68.wav"
		],
		"sfx/exp-short-soft7": [
			"wav",
			.648,
			"sfx/exp-short-soft7.e4d87e653d.wav"
		],
		"sfx/exp-short-soft8": [
			"wav",
			.648,
			"sfx/exp-short-soft8.1cee64621c.wav"
		],
		"sfx/exp-short-soft9": [
			"wav",
			.648,
			"sfx/exp-short-soft9.70df1ffb68.wav"
		],
		"sfx/exp-shortest-hard1": [
			"wav",
			.74,
			"sfx/exp-shortest-hard1.b3df63b37a.wav"
		],
		"sfx/exp-shortest-hard10": [
			"wav",
			.833,
			"sfx/exp-shortest-hard10.5ea3c77032.wav"
		],
		"sfx/exp-shortest-hard2": [
			"wav",
			.278,
			"sfx/exp-shortest-hard2.7d7cff77f9.wav"
		],
		"sfx/exp-shortest-hard3": [
			"wav",
			.648,
			"sfx/exp-shortest-hard3.4ef8a303e5.wav"
		],
		"sfx/exp-shortest-hard4": [
			"wav",
			.37,
			"sfx/exp-shortest-hard4.bb1489f9b6.wav"
		],
		"sfx/exp-shortest-hard5": [
			"wav",
			.37,
			"sfx/exp-shortest-hard5.2ba505f208.wav"
		],
		"sfx/exp-shortest-hard6": [
			"wav",
			.278,
			"sfx/exp-shortest-hard6.c812ddc6eb.wav"
		],
		"sfx/exp-shortest-hard7": [
			"wav",
			.463,
			"sfx/exp-shortest-hard7.7cf9c885c4.wav"
		],
		"sfx/exp-shortest-hard8": [
			"wav",
			.278,
			"sfx/exp-shortest-hard8.798deba575.wav"
		],
		"sfx/exp-shortest-hard9": [
			"wav",
			.278,
			"sfx/exp-shortest-hard9.016386207c.wav"
		],
		"sfx/exp-shortest-soft1": [
			"wav",
			.278,
			"sfx/exp-shortest-soft1.33878d1b6d.wav"
		],
		"sfx/exp-shortest-soft2": [
			"wav",
			.278,
			"sfx/exp-shortest-soft2.dbecf64d4f.wav"
		],
		"sfx/exp-shortest-soft3": [
			"wav",
			.278,
			"sfx/exp-shortest-soft3.3cade68e7c.wav"
		],
		"sfx/exp-shortest-soft4": [
			"wav",
			.37,
			"sfx/exp-shortest-soft4.516095deca.wav"
		],
		"sfx/exp-shortest-soft5": [
			"wav",
			.37,
			"sfx/exp-shortest-soft5.487ccecbb9.wav"
		],
		"sfx/exp-shortest-soft6": [
			"wav",
			.278,
			"sfx/exp-shortest-soft6.82ce326a25.wav"
		],
		"sfx/exp-shortest-soft7": [
			"wav",
			.185,
			"sfx/exp-shortest-soft7.6a0d307df9.wav"
		],
		"sfx/exp-shortest-soft8": [
			"wav",
			.278,
			"sfx/exp-shortest-soft8.8bc5f7e8c4.wav"
		],
		"sfx/exp-shortest-soft9": [
			"wav",
			.37,
			"sfx/exp-shortest-soft9.ea5bb2beb7.wav"
		],
		"sfx/exp-various1": [
			"wav",
			.37,
			"sfx/exp-various1.ba5097d9b6.wav"
		],
		"sfx/exp-various2": [
			"wav",
			.37,
			"sfx/exp-various2.81a2ba0181.wav"
		],
		"sfx/exp-various3": [
			"wav",
			.463,
			"sfx/exp-various3.42dab56e31.wav"
		],
		"sfx/exp-various4": [
			"wav",
			.37,
			"sfx/exp-various4.c2af7f5e8e.wav"
		],
		"sfx/exp-various5": [
			"wav",
			.463,
			"sfx/exp-various5.cd1733943a.wav"
		],
		"sfx/exp-various6": [
			"wav",
			.926,
			"sfx/exp-various6.3c04d23204.wav"
		],
		"sfx/exp-various7": [
			"wav",
			4.073,
			"sfx/exp-various7.5ed8504d6b.wav"
		],
		"sfx/lowhealth-alarmloop1": [
			"wav",
			.833,
			"sfx/lowhealth-alarmloop1.ea5a212de0.wav"
		],
		"sfx/lowhealth-alarmloop2": [
			"wav",
			.833,
			"sfx/lowhealth-alarmloop2.c6cababc2c.wav"
		],
		"sfx/lowhealth-alarmloop3": [
			"wav",
			.833,
			"sfx/lowhealth-alarmloop3.ddd0a19b90.wav"
		],
		"sfx/lowhealth-alarmloop4": [
			"wav",
			.833,
			"sfx/lowhealth-alarmloop4.3f453b12bb.wav"
		],
		"sfx/lowhealth-alarmloop5": [
			"wav",
			.463,
			"sfx/lowhealth-alarmloop5.8a6e5b8de4.wav"
		],
		"sfx/lowhealth-alarmloop6": [
			"wav",
			.37,
			"sfx/lowhealth-alarmloop6.2f5deeddc7.wav"
		],
		"sfx/lowhealth-alarmloop7": [
			"wav",
			.648,
			"sfx/lowhealth-alarmloop7.9a029f151d.wav"
		],
		"sfx/menu-move1": [
			"wav",
			.093,
			"sfx/menu-move1.ee8dd6b476.wav"
		],
		"sfx/menu-move2": [
			"wav",
			.093,
			"sfx/menu-move2.8b31afc8f1.wav"
		],
		"sfx/menu-move3": [
			"wav",
			.093,
			"sfx/menu-move3.5f3d553d7f.wav"
		],
		"sfx/menu-move4": [
			"wav",
			.093,
			"sfx/menu-move4.58c9ef740c.wav"
		],
		"sfx/menu-move5": [
			"wav",
			.093,
			"sfx/menu-move5.84cf376518.wav"
		],
		"sfx/menu-select1": [
			"wav",
			.37,
			"sfx/menu-select1.4caab0145e.wav"
		],
		"sfx/menu-select2": [
			"wav",
			.37,
			"sfx/menu-select2.e4f16883ff.wav"
		],
		"sfx/menu-select3": [
			"wav",
			.74,
			"sfx/menu-select3.259d792beb.wav"
		],
		"sfx/menu-select4": [
			"wav",
			1.111,
			"sfx/menu-select4.72fe4f4790.wav"
		],
		"sfx/menu-select5": [
			"wav",
			.37,
			"sfx/menu-select5.4eeac835c0.wav"
		],
		"sfx/movement-dooropen1": [
			"wav",
			.185,
			"sfx/movement-dooropen1.625512098c.wav"
		],
		"sfx/movement-dooropen2": [
			"wav",
			.185,
			"sfx/movement-dooropen2.4fd794edd6.wav"
		],
		"sfx/movement-dooropen3": [
			"wav",
			.185,
			"sfx/movement-dooropen3.658b3f35e1.wav"
		],
		"sfx/movement-dooropen4": [
			"wav",
			.185,
			"sfx/movement-dooropen4.652f2e2da5.wav"
		],
		"sfx/movement-footsteps1a": [
			"wav",
			.093,
			"sfx/movement-footsteps1a.4f7a7ade99.wav"
		],
		"sfx/movement-footsteps1b": [
			"wav",
			.093,
			"sfx/movement-footsteps1b.262594bdd1.wav"
		],
		"sfx/movement-footsteps5": [
			"wav",
			.093,
			"sfx/movement-footsteps5.e2a0320d01.wav"
		],
		"sfx/movement-footstepsloop3-fast": [
			"wav",
			.37,
			"sfx/movement-footstepsloop3-fast.6c3ab94a68.wav"
		],
		"sfx/movement-footstepsloop3-slow": [
			"wav",
			.463,
			"sfx/movement-footstepsloop3-slow.0c5a638b21.wav"
		],
		"sfx/movement-footstepsloop4-fast": [
			"wav",
			.37,
			"sfx/movement-footstepsloop4-fast.9fa909ef83.wav"
		],
		"sfx/movement-footstepsloop4-slow": [
			"wav",
			.555,
			"sfx/movement-footstepsloop4-slow.62d00943e5.wav"
		],
		"sfx/movement-jump1": [
			"wav",
			.185,
			"sfx/movement-jump1.0e8618254d.wav"
		],
		"sfx/movement-jump10": [
			"wav",
			.185,
			"sfx/movement-jump10.1229ef4597.wav"
		],
		"sfx/movement-jump10-landing": [
			"wav",
			.093,
			"sfx/movement-jump10-landing.7964f99ab5.wav"
		],
		"sfx/movement-jump2": [
			"wav",
			.278,
			"sfx/movement-jump2.a303723f29.wav"
		],
		"sfx/movement-jump3": [
			"wav",
			.278,
			"sfx/movement-jump3.6ae3bd90c1.wav"
		],
		"sfx/movement-jump4": [
			"wav",
			.278,
			"sfx/movement-jump4.016db5bdde.wav"
		],
		"sfx/movement-jump5": [
			"wav",
			.185,
			"sfx/movement-jump5.8d96e7d1d4.wav"
		],
		"sfx/movement-jump6": [
			"wav",
			.555,
			"sfx/movement-jump6.77fb9468f3.wav"
		],
		"sfx/movement-jump7": [
			"wav",
			.278,
			"sfx/movement-jump7.c15c81bd97.wav"
		],
		"sfx/movement-jump8": [
			"wav",
			.278,
			"sfx/movement-jump8.56f477619b.wav"
		],
		"sfx/movement-jump9": [
			"wav",
			.278,
			"sfx/movement-jump9.e2e19c83aa.wav"
		],
		"sfx/movement-jump9-landing": [
			"wav",
			.093,
			"sfx/movement-jump9-landing.1f29eb8ac4.wav"
		],
		"sfx/movement-ladder1a": [
			"wav",
			.093,
			"sfx/movement-ladder1a.b1d77f13a5.wav"
		],
		"sfx/movement-ladder1b": [
			"wav",
			.093,
			"sfx/movement-ladder1b.ed0fd6ffa3.wav"
		],
		"sfx/movement-ladder1loop": [
			"wav",
			.278,
			"sfx/movement-ladder1loop.819bb00041.wav"
		],
		"sfx/movement-ladder2a": [
			"wav",
			.093,
			"sfx/movement-ladder2a.64e819e163.wav"
		],
		"sfx/movement-ladder2b": [
			"wav",
			.093,
			"sfx/movement-ladder2b.3c6399bb4a.wav"
		],
		"sfx/movement-ladder2loop": [
			"wav",
			.278,
			"sfx/movement-ladder2loop.b9f8d00902.wav"
		],
		"sfx/movement-ladder3a": [
			"wav",
			.093,
			"sfx/movement-ladder3a.2266a2d3fe.wav"
		],
		"sfx/movement-ladder3b": [
			"wav",
			.093,
			"sfx/movement-ladder3b.3f4ed41534.wav"
		],
		"sfx/movement-ladder3loop": [
			"wav",
			.278,
			"sfx/movement-ladder3loop.dc64e600a9.wav"
		],
		"sfx/movement-ladder4a": [
			"wav",
			.093,
			"sfx/movement-ladder4a.5d88d62d50.wav"
		],
		"sfx/movement-ladder4b": [
			"wav",
			.093,
			"sfx/movement-ladder4b.af9993f079.wav"
		],
		"sfx/movement-ladder4loop": [
			"wav",
			.37,
			"sfx/movement-ladder4loop.9be9f0dbf7.wav"
		],
		"sfx/movement-ladder5a": [
			"wav",
			.093,
			"sfx/movement-ladder5a.06c7a1dd48.wav"
		],
		"sfx/movement-ladder5b": [
			"wav",
			.093,
			"sfx/movement-ladder5b.3f98d344b3.wav"
		],
		"sfx/movement-ladder5loop": [
			"wav",
			.278,
			"sfx/movement-ladder5loop.52ee0b6fa5.wav"
		],
		"sfx/movement-ladder6a": [
			"wav",
			.093,
			"sfx/movement-ladder6a.4106a51ebe.wav"
		],
		"sfx/movement-ladder6b": [
			"wav",
			.093,
			"sfx/movement-ladder6b.3a165fa11a.wav"
		],
		"sfx/movement-ladder6loop": [
			"wav",
			.278,
			"sfx/movement-ladder6loop.37245fc441.wav"
		],
		"sfx/movement-portal1": [
			"wav",
			1.481,
			"sfx/movement-portal1.19e1a6d05a.wav"
		],
		"sfx/movement-portal2": [
			"wav",
			2.221,
			"sfx/movement-portal2.ba40669b36.wav"
		],
		"sfx/movement-portal3": [
			"wav",
			1.203,
			"sfx/movement-portal3.2bbade4a2c.wav"
		],
		"sfx/movement-portal4": [
			"wav",
			1.388,
			"sfx/movement-portal4.530c785cea.wav"
		],
		"sfx/movement-portal5": [
			"wav",
			.926,
			"sfx/movement-portal5.8a36fb0f5a.wav"
		],
		"sfx/movement-portal6": [
			"wav",
			1.759,
			"sfx/movement-portal6.ac02aed65d.wav"
		],
		"sfx/movement-stairs1a": [
			"wav",
			.093,
			"sfx/movement-stairs1a.02c699a954.wav"
		],
		"sfx/movement-stairs1b": [
			"wav",
			.093,
			"sfx/movement-stairs1b.c3168cd2d9.wav"
		],
		"sfx/movement-stairs1loop": [
			"wav",
			.555,
			"sfx/movement-stairs1loop.0a421e2a1a.wav"
		],
		"sfx/movement-stairs2a": [
			"wav",
			.093,
			"sfx/movement-stairs2a.f2bceb552b.wav"
		],
		"sfx/movement-stairs2b": [
			"wav",
			.093,
			"sfx/movement-stairs2b.37766f387f.wav"
		],
		"sfx/movement-stairs2loop": [
			"wav",
			.463,
			"sfx/movement-stairs2loop.bcefab0ee5.wav"
		],
		"sfx/movement-stairs3a": [
			"wav",
			.093,
			"sfx/movement-stairs3a.cb0dc1ef7b.wav"
		],
		"sfx/movement-stairs3b": [
			"wav",
			.093,
			"sfx/movement-stairs3b.93cba1776f.wav"
		],
		"sfx/movement-stairs3loop": [
			"wav",
			.555,
			"sfx/movement-stairs3loop.c6fc4c9a95.wav"
		],
		"sfx/movement-stairs4a": [
			"wav",
			.093,
			"sfx/movement-stairs4a.edcdac853c.wav"
		],
		"sfx/movement-stairs4b": [
			"wav",
			.093,
			"sfx/movement-stairs4b.73537c0f48.wav"
		],
		"sfx/movement-stairs4loop": [
			"wav",
			.463,
			"sfx/movement-stairs4loop.5d1094d0a6.wav"
		],
		"sfx/movement-stairs5a": [
			"wav",
			.093,
			"sfx/movement-stairs5a.6ed32343fc.wav"
		],
		"sfx/movement-stairs5b": [
			"wav",
			.093,
			"sfx/movement-stairs5b.b7fe144419.wav"
		],
		"sfx/movement-stairs5loop": [
			"wav",
			.37,
			"sfx/movement-stairs5loop.b64cce507a.wav"
		],
		"sfx/movement-stairs6a": [
			"wav",
			.093,
			"sfx/movement-stairs6a.6773c273aa.wav"
		],
		"sfx/movement-stairs6b": [
			"wav",
			.093,
			"sfx/movement-stairs6b.b1d4c78900.wav"
		],
		"sfx/movement-stairs6loop": [
			"wav",
			.37,
			"sfx/movement-stairs6loop.f7dac5d900.wav"
		],
		"sfx/sound-bling": [
			"wav",
			1.111,
			"sfx/sound-bling.0503dd6ed1.wav"
		],
		"sfx/sound-depressurizing": [
			"wav",
			5.461,
			"sfx/sound-depressurizing.653e547e4a.wav"
		],
		"sfx/sound-mechanicalnoise1": [
			"wav",
			2.777,
			"sfx/sound-mechanicalnoise1.d8a47f6393.wav"
		],
		"sfx/sound-mechanicalnoise2": [
			"wav",
			2.221,
			"sfx/sound-mechanicalnoise2.f00e093fc2.wav"
		],
		"sfx/sound-mechanicalnoise3": [
			"wav",
			1.574,
			"sfx/sound-mechanicalnoise3.d451632d8d.wav"
		],
		"sfx/sound-mechanicalnoise4": [
			"wav",
			.926,
			"sfx/sound-mechanicalnoise4.835278956c.wav"
		],
		"sfx/sound-mechanicalnoise5": [
			"wav",
			2.499,
			"sfx/sound-mechanicalnoise5.9c38eacfb8.wav"
		],
		"sfx/sound-mechanicalnoise6": [
			"wav",
			2.314,
			"sfx/sound-mechanicalnoise6.d5a96d100a.wav"
		],
		"sfx/sound-nagger1": [
			"wav",
			.555,
			"sfx/sound-nagger1.3057c30872.wav"
		],
		"sfx/sound-nagger2": [
			"wav",
			.37,
			"sfx/sound-nagger2.c4912d833a.wav"
		],
		"sfx/sound-neutral1": [
			"wav",
			.278,
			"sfx/sound-neutral1.7c9c3a934d.wav"
		],
		"sfx/sound-neutral10": [
			"wav",
			.555,
			"sfx/sound-neutral10.5ca97c6a5a.wav"
		],
		"sfx/sound-neutral2": [
			"wav",
			.37,
			"sfx/sound-neutral2.28687e2a54.wav"
		],
		"sfx/sound-neutral3": [
			"wav",
			1.296,
			"sfx/sound-neutral3.158b60e336.wav"
		],
		"sfx/sound-neutral4": [
			"wav",
			.555,
			"sfx/sound-neutral4.e3d95c02c8.wav"
		],
		"sfx/sound-neutral5": [
			"wav",
			.648,
			"sfx/sound-neutral5.7ab9bcfc43.wav"
		],
		"sfx/sound-neutral6": [
			"wav",
			.463,
			"sfx/sound-neutral6.ede60cfe7e.wav"
		],
		"sfx/sound-neutral7": [
			"wav",
			.74,
			"sfx/sound-neutral7.7b63c5bdaa.wav"
		],
		"sfx/sound-neutral8": [
			"wav",
			.185,
			"sfx/sound-neutral8.15adf2ec7b.wav"
		],
		"sfx/sound-neutral9": [
			"wav",
			.74,
			"sfx/sound-neutral9.67b55eb51e.wav"
		],
		"sfx/sound-noise": [
			"wav",
			1.481,
			"sfx/sound-noise.6418ce5287.wav"
		],
		"sfx/sound-poweron": [
			"wav",
			1.666,
			"sfx/sound-poweron.c65325f081.wav"
		],
		"sfx/sound-refereewhistle": [
			"wav",
			.463,
			"sfx/sound-refereewhistle.f08ae2a598.wav"
		],
		"sfx/sound-shutdown1": [
			"wav",
			2.129,
			"sfx/sound-shutdown1.ff8b013742.wav"
		],
		"sfx/sound-shutdown2": [
			"wav",
			2.407,
			"sfx/sound-shutdown2.15e4073c72.wav"
		],
		"sfx/sound-vaporizing": [
			"wav",
			1.944,
			"sfx/sound-vaporizing.b61ec3ea85.wav"
		],
		"sfx/sounds-blip1": [
			"wav",
			.093,
			"sfx/sounds-blip1.7b57c464a3.wav"
		],
		"sfx/sounds-blip10": [
			"wav",
			.093,
			"sfx/sounds-blip10.d3e17d9b54.wav"
		],
		"sfx/sounds-blip2": [
			"wav",
			.185,
			"sfx/sounds-blip2.2030181c58.wav"
		],
		"sfx/sounds-blip3": [
			"wav",
			.093,
			"sfx/sounds-blip3.c0e3490616.wav"
		],
		"sfx/sounds-blip4": [
			"wav",
			.093,
			"sfx/sounds-blip4.40dedce0a5.wav"
		],
		"sfx/sounds-blip5": [
			"wav",
			.185,
			"sfx/sounds-blip5.ff72068e73.wav"
		],
		"sfx/sounds-blip6": [
			"wav",
			.185,
			"sfx/sounds-blip6.b08781beae.wav"
		],
		"sfx/sounds-blip7": [
			"wav",
			.093,
			"sfx/sounds-blip7.e7ef07e78c.wav"
		],
		"sfx/sounds-blip8": [
			"wav",
			.093,
			"sfx/sounds-blip8.aca82dfc89.wav"
		],
		"sfx/sounds-blip9": [
			"wav",
			.093,
			"sfx/sounds-blip9.b7a95e8d35.wav"
		],
		"sfx/sounds-button1": [
			"wav",
			.37,
			"sfx/sounds-button1.51185e92e8.wav"
		],
		"sfx/sounds-button10": [
			"wav",
			.093,
			"sfx/sounds-button10.bb00725c09.wav"
		],
		"sfx/sounds-button2": [
			"wav",
			.555,
			"sfx/sounds-button2.0cee518d82.wav"
		],
		"sfx/sounds-button3": [
			"wav",
			.185,
			"sfx/sounds-button3.f53f6ac6ad.wav"
		],
		"sfx/sounds-button4": [
			"wav",
			.463,
			"sfx/sounds-button4.26b7cd4ce0.wav"
		],
		"sfx/sounds-button5": [
			"wav",
			.37,
			"sfx/sounds-button5.a23ca7bf4f.wav"
		],
		"sfx/sounds-button6": [
			"wav",
			.278,
			"sfx/sounds-button6.4fa223a635.wav"
		],
		"sfx/sounds-button7": [
			"wav",
			.278,
			"sfx/sounds-button7.9ccdb57ba2.wav"
		],
		"sfx/sounds-button8": [
			"wav",
			.555,
			"sfx/sounds-button8.1be5a1e4ca.wav"
		],
		"sfx/sounds-button9": [
			"wav",
			.278,
			"sfx/sounds-button9.ed7306a19a.wav"
		],
		"sfx/sounds-damage1": [
			"wav",
			.185,
			"sfx/sounds-damage1.491ab05020.wav"
		],
		"sfx/sounds-damage2": [
			"wav",
			.185,
			"sfx/sounds-damage2.6a0cebdf52.wav"
		],
		"sfx/sounds-damage3": [
			"wav",
			.185,
			"sfx/sounds-damage3.20b712ec45.wav"
		],
		"sfx/sounds-error1": [
			"wav",
			.37,
			"sfx/sounds-error1.dbbc440cb3.wav"
		],
		"sfx/sounds-error10": [
			"wav",
			.37,
			"sfx/sounds-error10.72682f0861.wav"
		],
		"sfx/sounds-error2": [
			"wav",
			.278,
			"sfx/sounds-error2.45219a1e73.wav"
		],
		"sfx/sounds-error3": [
			"wav",
			.278,
			"sfx/sounds-error3.d21f0bca6b.wav"
		],
		"sfx/sounds-error4": [
			"wav",
			.093,
			"sfx/sounds-error4.6a3ed8fbcf.wav"
		],
		"sfx/sounds-error5": [
			"wav",
			.37,
			"sfx/sounds-error5.f732a29e79.wav"
		],
		"sfx/sounds-error6": [
			"wav",
			.185,
			"sfx/sounds-error6.2cca626145.wav"
		],
		"sfx/sounds-error7": [
			"wav",
			.185,
			"sfx/sounds-error7.d4203304bd.wav"
		],
		"sfx/sounds-error8": [
			"wav",
			.37,
			"sfx/sounds-error8.69a378c6e8.wav"
		],
		"sfx/sounds-error9": [
			"wav",
			.37,
			"sfx/sounds-error9.7581ee65a5.wav"
		],
		"sfx/sounds-falling1": [
			"wav",
			.833,
			"sfx/sounds-falling1.feccd69afd.wav"
		],
		"sfx/sounds-falling10": [
			"wav",
			2.962,
			"sfx/sounds-falling10.4dee2d88fb.wav"
		],
		"sfx/sounds-falling2": [
			"wav",
			.926,
			"sfx/sounds-falling2.b78ec172ba.wav"
		],
		"sfx/sounds-falling3": [
			"wav",
			1.018,
			"sfx/sounds-falling3.d4b63adc0d.wav"
		],
		"sfx/sounds-falling4": [
			"wav",
			1.666,
			"sfx/sounds-falling4.c8fb2a4596.wav"
		],
		"sfx/sounds-falling5": [
			"wav",
			.926,
			"sfx/sounds-falling5.5cb72937b6.wav"
		],
		"sfx/sounds-falling6": [
			"wav",
			1.111,
			"sfx/sounds-falling6.68920839e0.wav"
		],
		"sfx/sounds-falling7": [
			"wav",
			2.962,
			"sfx/sounds-falling7.0a95ae8daa.wav"
		],
		"sfx/sounds-falling8": [
			"wav",
			3.425,
			"sfx/sounds-falling8.f241c2782a.wav"
		],
		"sfx/sounds-falling9": [
			"wav",
			1.574,
			"sfx/sounds-falling9.9b88f36bb4.wav"
		],
		"sfx/sounds-fanfare1": [
			"wav",
			.555,
			"sfx/sounds-fanfare1.2194387528.wav"
		],
		"sfx/sounds-fanfare2": [
			"wav",
			.37,
			"sfx/sounds-fanfare2.4a4cd7d473.wav"
		],
		"sfx/sounds-fanfare3": [
			"wav",
			.37,
			"sfx/sounds-fanfare3.a75e402828.wav"
		],
		"sfx/sounds-high1": [
			"wav",
			.093,
			"sfx/sounds-high1.79decccb78.wav"
		],
		"sfx/sounds-high2": [
			"wav",
			.185,
			"sfx/sounds-high2.9332ecfeb1.wav"
		],
		"sfx/sounds-high3": [
			"wav",
			.278,
			"sfx/sounds-high3.02c1b3fb12.wav"
		],
		"sfx/sounds-high4": [
			"wav",
			.37,
			"sfx/sounds-high4.65e1fe4b3e.wav"
		],
		"sfx/sounds-high5": [
			"wav",
			.37,
			"sfx/sounds-high5.9b65596906.wav"
		],
		"sfx/sounds-high6": [
			"wav",
			.185,
			"sfx/sounds-high6.64f7ec9826.wav"
		],
		"sfx/sounds-high7": [
			"wav",
			.278,
			"sfx/sounds-high7.5a27f83ecd.wav"
		],
		"sfx/sounds-impact1": [
			"wav",
			.185,
			"sfx/sounds-impact1.05f4d85d83.wav"
		],
		"sfx/sounds-impact10": [
			"wav",
			.37,
			"sfx/sounds-impact10.7e0d9bc13f.wav"
		],
		"sfx/sounds-impact2": [
			"wav",
			.185,
			"sfx/sounds-impact2.d68773bb64.wav"
		],
		"sfx/sounds-impact3": [
			"wav",
			.093,
			"sfx/sounds-impact3.3ac3eee757.wav"
		],
		"sfx/sounds-impact4": [
			"wav",
			.093,
			"sfx/sounds-impact4.753981117e.wav"
		],
		"sfx/sounds-impact5": [
			"wav",
			.185,
			"sfx/sounds-impact5.7f32e13acf.wav"
		],
		"sfx/sounds-impact6": [
			"wav",
			.185,
			"sfx/sounds-impact6.d554d9b4c8.wav"
		],
		"sfx/sounds-impact7": [
			"wav",
			.185,
			"sfx/sounds-impact7.b3a61f0f39.wav"
		],
		"sfx/sounds-impact8": [
			"wav",
			.185,
			"sfx/sounds-impact8.2570eea0b5.wav"
		],
		"sfx/sounds-impact9": [
			"wav",
			1.666,
			"sfx/sounds-impact9.d694c2c9e8.wav"
		],
		"sfx/sounds-interaction1": [
			"wav",
			.185,
			"sfx/sounds-interaction1.8768d1e15c.wav"
		],
		"sfx/sounds-interaction10": [
			"wav",
			.37,
			"sfx/sounds-interaction10.d2af0f1c6a.wav"
		],
		"sfx/sounds-interaction2": [
			"wav",
			.74,
			"sfx/sounds-interaction2.3b69965232.wav"
		],
		"sfx/sounds-interaction3": [
			"wav",
			1.018,
			"sfx/sounds-interaction3.5520729e49.wav"
		],
		"sfx/sounds-interaction4": [
			"wav",
			.648,
			"sfx/sounds-interaction4.57d4674d22.wav"
		],
		"sfx/sounds-interaction5": [
			"wav",
			.463,
			"sfx/sounds-interaction5.260cfa229f.wav"
		],
		"sfx/sounds-interaction6": [
			"wav",
			.555,
			"sfx/sounds-interaction6.40b996b69c.wav"
		],
		"sfx/sounds-interaction7": [
			"wav",
			.185,
			"sfx/sounds-interaction7.04121597e1.wav"
		],
		"sfx/sounds-interaction8": [
			"wav",
			2.129,
			"sfx/sounds-interaction8.bd3c3ae10e.wav"
		],
		"sfx/sounds-interaction9": [
			"wav",
			.093,
			"sfx/sounds-interaction9.7c0a0c77f3.wav"
		],
		"sfx/sounds-negative1": [
			"wav",
			1.481,
			"sfx/sounds-negative1.2077fd1e66.wav"
		],
		"sfx/sounds-negative2": [
			"wav",
			.833,
			"sfx/sounds-negative2.ffbe60053e.wav"
		],
		"sfx/sounds-pause1-in": [
			"wav",
			.278,
			"sfx/sounds-pause1-in.2e1855af98.wav"
		],
		"sfx/sounds-pause1-out": [
			"wav",
			.278,
			"sfx/sounds-pause1-out.17f5feedf3.wav"
		],
		"sfx/sounds-pause2-in": [
			"wav",
			.278,
			"sfx/sounds-pause2-in.687f755c23.wav"
		],
		"sfx/sounds-pause2-out": [
			"wav",
			.278,
			"sfx/sounds-pause2-out.01ec99daba.wav"
		],
		"sfx/sounds-pause3-in": [
			"wav",
			.278,
			"sfx/sounds-pause3-in.268eb66082.wav"
		],
		"sfx/sounds-pause3-out": [
			"wav",
			.278,
			"sfx/sounds-pause3-out.e0b29e7a3b.wav"
		],
		"sfx/sounds-pause4-in": [
			"wav",
			.278,
			"sfx/sounds-pause4-in.c8f55cbe5a.wav"
		],
		"sfx/sounds-pause4-out": [
			"wav",
			.278,
			"sfx/sounds-pause4-out.ceda94d801.wav"
		],
		"sfx/sounds-pause5-in": [
			"wav",
			.463,
			"sfx/sounds-pause5-in.f5cbbf54c1.wav"
		],
		"sfx/sounds-pause5-out": [
			"wav",
			.463,
			"sfx/sounds-pause5-out.9db11a58a0.wav"
		],
		"sfx/sounds-pause6-in": [
			"wav",
			.463,
			"sfx/sounds-pause6-in.1d99804bbe.wav"
		],
		"sfx/sounds-pause6-out": [
			"wav",
			.463,
			"sfx/sounds-pause6-out.3b2d5dbae0.wav"
		],
		"sfx/sounds-pause7-in": [
			"wav",
			.555,
			"sfx/sounds-pause7-in.c5157457e2.wav"
		],
		"sfx/sounds-pause7-out": [
			"wav",
			.555,
			"sfx/sounds-pause7-out.bc8c534927.wav"
		],
		"sfx/sounds-powerup1": [
			"wav",
			.926,
			"sfx/sounds-powerup1.fb11ce2fcd.wav"
		],
		"sfx/sounds-powerup10": [
			"wav",
			.278,
			"sfx/sounds-powerup10.4d62cad784.wav"
		],
		"sfx/sounds-powerup2": [
			"wav",
			.833,
			"sfx/sounds-powerup2.be0f260a64.wav"
		],
		"sfx/sounds-powerup3": [
			"wav",
			.463,
			"sfx/sounds-powerup3.cf4c0dba90.wav"
		],
		"sfx/sounds-powerup4": [
			"wav",
			.74,
			"sfx/sounds-powerup4.57ea3ff9b4.wav"
		],
		"sfx/sounds-powerup5": [
			"wav",
			.278,
			"sfx/sounds-powerup5.360534faef.wav"
		],
		"sfx/sounds-powerup6": [
			"wav",
			.37,
			"sfx/sounds-powerup6.a1febc4af5.wav"
		],
		"sfx/sounds-powerup7": [
			"wav",
			.74,
			"sfx/sounds-powerup7.f6dcea1412.wav"
		],
		"sfx/sounds-powerup8": [
			"wav",
			.463,
			"sfx/sounds-powerup8.b6f8107497.wav"
		],
		"sfx/sounds-powerup9": [
			"wav",
			.648,
			"sfx/sounds-powerup9.f016bd2d80.wav"
		],
		"sfx/vehicle-breaks": [
			"wav",
			.37,
			"sfx/vehicle-breaks.e0893124ef.wav"
		],
		"sfx/vehicle-carloop1": [
			"wav",
			1.111,
			"sfx/vehicle-carloop1.25336fafb6.wav"
		],
		"sfx/vehicle-carloop2": [
			"wav",
			.833,
			"sfx/vehicle-carloop2.0ce270bf64.wav"
		],
		"sfx/vehicle-engineloop": [
			"wav",
			1.203,
			"sfx/vehicle-engineloop.ab07bbde3c.wav"
		],
		"sfx/vehicle-helicopterloop1": [
			"wav",
			.833,
			"sfx/vehicle-helicopterloop1.8e1201a00c.wav"
		],
		"sfx/vehicle-helicopterloop2": [
			"wav",
			1.851,
			"sfx/vehicle-helicopterloop2.05cb873825.wav"
		],
		"sfx/vehicle-helicopterloop3": [
			"wav",
			1.481,
			"sfx/vehicle-helicopterloop3.043d9e5b63.wav"
		],
		"sfx/vehicle-helicopterloop4": [
			"wav",
			1.574,
			"sfx/vehicle-helicopterloop4.100259028c.wav"
		],
		"sfx/vehicle-plainloop": [
			"wav",
			1.759,
			"sfx/vehicle-plainloop.ab334f2b4c.wav"
		],
		"sfx/weapon-shotgun1": [
			"wav",
			.463,
			"sfx/weapon-shotgun1.ad86713439.wav"
		],
		"sfx/weapon-shotgun2": [
			"wav",
			.648,
			"sfx/weapon-shotgun2.baf9d7c753.wav"
		],
		"sfx/weapon-shotgun3": [
			"wav",
			.74,
			"sfx/weapon-shotgun3.bc0c1ea4eb.wav"
		],
		"sfx/weapon-singleshot1": [
			"wav",
			.185,
			"sfx/weapon-singleshot1.df3b8985f9.wav"
		],
		"sfx/weapon-singleshot10": [
			"wav",
			.185,
			"sfx/weapon-singleshot10.0f6f7ab802.wav"
		],
		"sfx/weapon-singleshot2": [
			"wav",
			.185,
			"sfx/weapon-singleshot2.363e14cfbe.wav"
		],
		"sfx/weapon-singleshot3": [
			"wav",
			.278,
			"sfx/weapon-singleshot3.58f0f803da.wav"
		],
		"sfx/weapon-singleshot4": [
			"wav",
			.093,
			"sfx/weapon-singleshot4.433aedbdad.wav"
		],
		"sfx/weapon-singleshot5": [
			"wav",
			.093,
			"sfx/weapon-singleshot5.38cbf95f4f.wav"
		],
		"sfx/weapon-singleshot6": [
			"wav",
			.185,
			"sfx/weapon-singleshot6.7b9b65745f.wav"
		],
		"sfx/weapon-singleshot7": [
			"wav",
			.185,
			"sfx/weapon-singleshot7.1d3e9446e1.wav"
		],
		"sfx/weapon-singleshot8": [
			"wav",
			.37,
			"sfx/weapon-singleshot8.973b35a015.wav"
		],
		"sfx/weapon-singleshot9": [
			"wav",
			.093,
			"sfx/weapon-singleshot9.a0509e8b10.wav"
		],
		"sfx/wpn-cannon1": [
			"wav",
			.926,
			"sfx/wpn-cannon1.92c1db1be7.wav"
		],
		"sfx/wpn-cannon2": [
			"wav",
			1.296,
			"sfx/wpn-cannon2.7376145b3a.wav"
		],
		"sfx/wpn-cannon3": [
			"wav",
			2.869,
			"sfx/wpn-cannon3.f579a7f575.wav"
		],
		"sfx/wpn-cannon4": [
			"wav",
			.833,
			"sfx/wpn-cannon4.c60077a6b6.wav"
		],
		"sfx/wpn-cannon5": [
			"wav",
			1.481,
			"sfx/wpn-cannon5.324ac2af98.wav"
		],
		"sfx/wpn-cannon6": [
			"wav",
			1.851,
			"sfx/wpn-cannon6.3b9df74b86.wav"
		],
		"sfx/wpn-dagger": [
			"wav",
			.093,
			"sfx/wpn-dagger.b14c4aa848.wav"
		],
		"sfx/wpn-grenadewhistle1": [
			"wav",
			1.018,
			"sfx/wpn-grenadewhistle1.fc16d9ce42.wav"
		],
		"sfx/wpn-grenadewhistle2": [
			"wav",
			1.666,
			"sfx/wpn-grenadewhistle2.5f8f0a703a.wav"
		],
		"sfx/wpn-laser-10": [
			"wav",
			.648,
			"sfx/wpn-laser-10.c5970a342c.wav"
		],
		"sfx/wpn-laser1": [
			"wav",
			.37,
			"sfx/wpn-laser1.09b08c7fd0.wav"
		],
		"sfx/wpn-laser10": [
			"wav",
			.278,
			"sfx/wpn-laser10.a88d868aaf.wav"
		],
		"sfx/wpn-laser2": [
			"wav",
			.185,
			"sfx/wpn-laser2.73bab5d5c4.wav"
		],
		"sfx/wpn-laser3": [
			"wav",
			.833,
			"sfx/wpn-laser3.deafae4f6a.wav"
		],
		"sfx/wpn-laser4": [
			"wav",
			.37,
			"sfx/wpn-laser4.b7a7c20638.wav"
		],
		"sfx/wpn-laser5": [
			"wav",
			1.111,
			"sfx/wpn-laser5.907a2b8449.wav"
		],
		"sfx/wpn-laser6": [
			"wav",
			.555,
			"sfx/wpn-laser6.602b8d21c6.wav"
		],
		"sfx/wpn-laser7": [
			"wav",
			.463,
			"sfx/wpn-laser7.f023cb6110.wav"
		],
		"sfx/wpn-laser8": [
			"wav",
			.185,
			"sfx/wpn-laser8.d03cf2dc72.wav"
		],
		"sfx/wpn-laser9": [
			"wav",
			.37,
			"sfx/wpn-laser9.4061db282c.wav"
		],
		"sfx/wpn-machinegun-loop1": [
			"wav",
			.093,
			"sfx/wpn-machinegun-loop1.3c845d168b.wav"
		],
		"sfx/wpn-machinegun-loop2": [
			"wav",
			.278,
			"sfx/wpn-machinegun-loop2.eed7f9438b.wav"
		],
		"sfx/wpn-machinegun-loop3": [
			"wav",
			.093,
			"sfx/wpn-machinegun-loop3.284806809a.wav"
		],
		"sfx/wpn-machinegun-loop4": [
			"wav",
			.093,
			"sfx/wpn-machinegun-loop4.c410d71353.wav"
		],
		"sfx/wpn-machinegun-loop5": [
			"wav",
			.278,
			"sfx/wpn-machinegun-loop5.32c590d62d.wav"
		],
		"sfx/wpn-machinegun-loop6": [
			"wav",
			.37,
			"sfx/wpn-machinegun-loop6.4cef11a8c6.wav"
		],
		"sfx/wpn-machinegun-loop7": [
			"wav",
			.37,
			"sfx/wpn-machinegun-loop7.d8bfe1354d.wav"
		],
		"sfx/wpn-machinegun-loop8": [
			"wav",
			.463,
			"sfx/wpn-machinegun-loop8.1ffccf53ef.wav"
		],
		"sfx/wpn-machinegun-loop9": [
			"wav",
			.463,
			"sfx/wpn-machinegun-loop9.260741aadd.wav"
		],
		"sfx/wpn-missilelaunch": [
			"wav",
			.833,
			"sfx/wpn-missilelaunch.2924aa9199.wav"
		],
		"sfx/wpn-noammo1": [
			"wav",
			.185,
			"sfx/wpn-noammo1.8cf8bb0184.wav"
		],
		"sfx/wpn-noammo2": [
			"wav",
			.093,
			"sfx/wpn-noammo2.690a074603.wav"
		],
		"sfx/wpn-noammo3": [
			"wav",
			.185,
			"sfx/wpn-noammo3.7fd8e1d72a.wav"
		],
		"sfx/wpn-punch1": [
			"wav",
			.185,
			"sfx/wpn-punch1.28a1ae5f73.wav"
		],
		"sfx/wpn-punch2": [
			"wav",
			.185,
			"sfx/wpn-punch2.a5061cc174.wav"
		],
		"sfx/wpn-punch3": [
			"wav",
			.185,
			"sfx/wpn-punch3.e904c3454c.wav"
		],
		"sfx/wpn-punch4": [
			"wav",
			.278,
			"sfx/wpn-punch4.36547c0f7a.wav"
		],
		"sfx/wpn-reload": [
			"wav",
			.278,
			"sfx/wpn-reload.ff100aa67e.wav"
		],
		"sfx/wpn-sword1": [
			"wav",
			.185,
			"sfx/wpn-sword1.d6e1a4ea27.wav"
		],
		"sfx/wpn-sword2": [
			"wav",
			.185,
			"sfx/wpn-sword2.7031a3c19e.wav"
		],
		"sfx/wpn-sword3": [
			"wav",
			.185,
			"sfx/wpn-sword3.06d5657be7.wav"
		]
	};
}));
var BUILTIN_PY_MODULES = new Map(Object.entries(/* @__PURE__ */ Object.assign({ "../../../Arduino/CircuitBoy/py_modules/cb_gadget.py": cb_gadget_default })).map(([path, code]) => [path.slice(path.lastIndexOf("/") + 1), code.replace(/\r\n/g, "\n")]));
var DEVICE_HEAP_KB = 1024;
/** Python の命令 (バイトコード) 1 つの重さ。wasm の VM が数えた命令の数 (mpconfigvariant.h の MICROPY_VM_OP_COUNT) に掛ける。
*  実測 for += (12 命令) 2.64us・while += (8 命令) 2.30us から */
var DEVICE_OP_MS = 24e-5;
/** Python の関数から戻る重さ (命令の分を除く)。呼ぶ命令 (CALL_FUNCTION など) は wasm が 13 命令分に数える (約 2.9us。
*  組み込みの int(x) や cb_* を呼ぶのも同じ重さ。mpconfigvariant.h の CB_CALL_OPS)。実測 f(i) 7.76us・int(f) 5.83us から */
var DEVICE_CALL_MS = .0014;
/** C 側が __cbHookCheck を呼ぶ間隔 (VM のフックの回数): HOOK_CHECK_EVERY (32) x MICROPY_VM_HOOK_COUNT (16) */
var HOOKS_PER_CHECK = 512;
/** ヒープのブロック (16 バイト) を 1 つ確保する重さ。実機はリスト・文字列・float を作るたびに PSRAM のヒープを触る
*  (実測: [i, i, i] (13 命令・2.25 ブロック) が 13.1us。float はこのほかに 1 つ 10 命令分 (mpconfigvariant.h の
*  MICROPY_FLOAT_NEW_HOOK) を足して、x = i * 1.5 の 9.59us・マンデルブロの 1 回の計算の 64.3us に寄せる) */
var ALLOC_BLOCK_MS = .0051;
/** GC 1 回の重さ (生きている物の KB → ms)。実測 heap_bench (1MB): 0 / 16 / 100 / 300KB で 0.93 / 14.3 / 25.7 / 62.7ms */
var GC_COST_POINTS = [
	[0, .93],
	[16, 14.3],
	[100, 25.7],
	[300, 62.7]
];
function deviceGcMs(usedKb) {
	const p = GC_COST_POINTS;
	for (let i = 1; i < p.length; i++) if (usedKb <= p[i][0] || i === p.length - 1) {
		const [x0, y0] = p[i - 1];
		const [x1, y1] = p[i];
		return Math.max(0, y0 + (usedKb - x0) * (y1 - y0) / (x1 - x0));
	}
	return p[0][1];
}
/** 値を返すだけの cb_* 1 回の、呼ぶ命令 (約 2.9us) のほかの重さ (実測 cb_key_down 5.49us はループと呼ぶ命令でほぼ全部) */
var CALL_COST_MS = 0;
/** 描画の cb_* 1 回 (液晶へ送り終わるまで。実測 cb_draw_pixel 17.9us からループと呼ぶ命令の分を引く) */
var DRAW_COST_MS = .0111;
/** Core0 が描いている間にヒープを確保した重さ (float・リストを作る) を何倍足すか。実機は描画と Python が PSRAM を取り合い、float の座標から線を引く
*  (line from float) が 131.6us なのに、計算だけ 63.4us・線だけ 29.8us (2026-12-14)。フラクタル (公式サンプル 11) もこれで遅い */
var DRAW_CONTENTION = 1.9;
/** 描きかけを溜めておける長さ (これより先は描画の待ち行列があふれて Python が待つ) */
var DRAW_BUSY_MAX_MS = 20;
/** cb_draw_line の 1 ドット (実測: 20 ドットの線が 51.5us、点が 17.9us) */
var LINE_PX_MS = .0015;
/** 塗りつぶしの 1 ドット (実測: 全画面の cb_fill_rect が 5.56ms、20x20 が 27.5us) */
var FILL_PX_MS = 36e-6;
/** cb_text の 1 文字 (実測: ASCII 27 字で 0.67ms・全角 13 字で 0.49ms) */
var TEXT_ASCII_MS = .024;
var TEXT_ZEN_MS = .037;
/** スプライトの重さ = SPRITE_BASE_MS + 画面に入る点の数 x SPRITE_PX_MS (測った値から、呼ぶ Python の分 (約 11us、命令の数で別に数える) を引いた。下の rotate・tilemap も同じ) */
var SPRITE_BASE_MS = .014;
var SPRITE_PX_MS = 131e-6;
/** 内蔵素材 (cb_asset の絵。実機はフラッシュから読みながら描く) の重さの倍率 */
var SPRITE_FLASH = 1.13;
/** cb_sprite_rotate: 1 回の分と、倍率をかけた元の絵の 1 点 */
var ROTATE_BASE_MS = .025;
var ROTATE_PX_MS = 514e-6;
/** cb_sprite_hit: 1 回の分と、重なった所を調べる 1 点 */
var HIT_BASE_MS = .007;
var HIT_PX_MS = 36e-5;
/** cb_tilemap_draw: 1 回の分・タイルの区切り 1 つ・透明のないタイルの 1 点・透明のあるタイル (と 16 ドットより大きいタイル) の 1 点 */
var MAP_BASE_MS = .196;
var MAP_SEG_MS = .0011;
var MAP_PX_MS = 475e-7;
var MAP_MASK_PX_MS = 965e-7;
/** タイルの区切りの数・透明のない点・透明のある点 → ms */
function tilemapMs(segs, opaquePx, maskPx) {
	return MAP_BASE_MS + segs * MAP_SEG_MS + opaquePx * MAP_PX_MS + maskPx * MAP_MASK_PX_MS;
}
/** 画面 (w x h) に入る四角の点の数 */
function visiblePx(x, y, w, h, sw, sh) {
	const cw = Math.min(sw, x + w) - Math.max(0, x);
	const ch = Math.min(sh, y + h) - Math.max(0, y);
	return cw > 0 && ch > 0 ? cw * ch : 0;
}
function spriteDrawMs(px, flash) {
	return (SPRITE_BASE_MS + px * SPRITE_PX_MS) * (flash ? SPRITE_FLASH : 1);
}
/** コマに透明な点があるか (cb_tilemap_draw の重さ。コマの配列ごとに覚える) */
var opaqueCache = /* @__PURE__ */ new WeakMap();
function frameOpaque(f) {
	let o = opaqueCache.get(f);
	if (o === void 0) {
		o = !f.includes(-1);
		opaqueCache.set(f, o);
	}
	return o;
}
/** cb_flip: 変わった 8x8 のマス 1 つを液晶へ送る重さと、1 回の分 (実測: 全画面 (2400 マス) を描き替えて 72ms、40x10 (10 マス) で 0.38ms) */
var FLIP_TILE_MS = .03;
var FLIP_BASE_MS = .08;
/** 塗りつぶす四角の画面に入る分の重さ */
function fillAreaMs(x, y, w, h) {
	const cw = Math.min(480, x + w) - Math.max(0, x);
	const ch = Math.min(320, y + h) - Math.max(0, y);
	return cw > 0 && ch > 0 ? cw * ch * FILL_PX_MS : 0;
}
/** 480x320 の絵を物理の横の向きに p ずらした写し (Framebuffer.rollCols と同じずらし方) */
function rolledCols(src, p) {
	const s = (p % 480 + 480) % 480;
	if (!s) return src;
	const out = new Uint16Array(src.length);
	for (let o = 0; o < src.length; o += 480) {
		out.set(src.subarray(o + 480 - s, o + 480), o);
		out.set(src.subarray(o, o + 480 - s), o + s);
	}
	return out;
}
/** 画面を送る最短の間隔 (flip を使わないとき) */
var FRAME_MS = 16;
/** 実行中でも JS に手を返す最長の間隔 (入力・停止を受け取るため) */
var MAX_RUN_MS = 12;
/** cb_sound_play の同時に鳴る数・cb_sound の番号の数 (実機の cb_sound_bank.cpp の BANK_VOICES・BANK_SLOTS) */
var SOUND_VOICES = 6;
var SOUND_SLOTS = 48;
/** gain の上限 (実機は単精度の 1.6f と比べる。wasm の MicroPython の小数も単精度なので、1.6 は少し大きくなる) */
var GAIN_MAX = 1.600001;
var ADC_TEMP = 14020;
/** 通常画面 (インタプリタ) の print の文字 */
var CONSOLE_COLS = 80;
var CONSOLE_ROWS = Math.floor(320 / 13);
var REPLAY_MAX = 64;
var SandboxEngine = class {
	fb = new Framebuffer();
	o;
	mp = null;
	M = null;
	handlers = {};
	speed;
	t0 = 0;
	emuMs = 0;
	/** 待った (time.sleep・cb_frame の待ちなど) 実機の時間の合計。cb_* の重さから待ちを除くのに使う */
	sleptMs = 0;
	/** 重さの見積もり (profile のときだけ。run() のたびに作り直す) */
	prof = null;
	/** Core0 が描き終わるまでの残り (実機の速さのときだけ使う。drawCost・hookCheck) */
	drawBusyMs = 0;
	lastYield = 0;
	lastPresent = 0;
	stopRequested = false;
	/** freeze() の後: 次に JS へ戻った所で Python を止めたままにする */
	frozen = false;
	fullscreen = false;
	flipMode = false;
	flipShown = null;
	flipRoll = 0;
	console = [""];
	replay = [];
	consoleDirty = true;
	keyQueue = [];
	keysDown = /* @__PURE__ */ new Set();
	pressSeq = /* @__PURE__ */ new Map();
	releaseSeq = /* @__PURE__ */ new Map();
	seenPress = /* @__PURE__ */ new Map();
	seenRelease = /* @__PURE__ */ new Map();
	framePress = /* @__PURE__ */ new Map();
	frameRelease = /* @__PURE__ */ new Map();
	frameMode = false;
	frameNo = 0;
	frameNext = null;
	camX = 0;
	camY = 0;
	rollCamX = 0;
	rollCamY = 0;
	repeatKey = null;
	repeatAt = 0;
	touch = null;
	ev = {
		t: 0,
		active: false,
		last: [0, 0],
		start: [0, 0],
		swiped: false,
		rel: null,
		q: [],
		suppress: true
	};
	input = null;
	sprites = /* @__PURE__ */ new Map();
	tilemap = null;
	/** cb_asset() の絵を登録したスプライトの番号 (描く重さが違う) */
	flashSprites = /* @__PURE__ */ new Set();
	/** cb_asset() で返した中身 (cb_sprite に来た bytes が内蔵素材かを見る) */
	assetBytes = /* @__PURE__ */ new Set();
	isAssetBytes(b) {
		for (const a of this.assetBytes) {
			if (a.length !== b.length) continue;
			let same = true;
			for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) {
				same = false;
				break;
			}
			if (same) return true;
		}
		return false;
	}
	assetPacks = /* @__PURE__ */ new Map();
	/** パックごとの素材の一覧 (cb_asset で使うときに読む) */
	assetLists = /* @__PURE__ */ new Map();
	pwm = /* @__PURE__ */ new Map();
	strips = /* @__PURE__ */ new Map();
	pinOut = /* @__PURE__ */ new Map();
	adcValues = /* @__PURE__ */ new Map();
	/** 読んだピン (Pin.IN) とプルの向き・画面のボタンで押しているピン・ADC で読んだピン (欄に出す) */
	pinIn = /* @__PURE__ */ new Map();
	pinPressed = /* @__PURE__ */ new Set();
	adcPins = /* @__PURE__ */ new Set();
	partsDirty = false;
	soundEnd = 0;
	/** cb_note_on で押している音 (ch * 128 + note) と、チャンネルの音色 (cb_is_playing の見込み用) */
	midiHeld = /* @__PURE__ */ new Set();
	midiProg = new Array(16).fill(0);
	/** 内蔵の音の目次 (初めて "@名前" を使うときに読む) */
	builtinSounds = null;
	/** cb_play_wav で鳴らしている内蔵の WAV (at の時刻に offset 秒の所を鳴らしていた) */
	wav = null;
	/** cb_play_midi で鳴らしている内蔵の BGM が終わる時刻 (繰り返しは Infinity) */
	midiFileEnd = 0;
	/** cb_sound の番号 → 内蔵の音 ('sd' は SD の WAV で、鳴らせない) */
	soundSlots = /* @__PURE__ */ new Map();
	/** cb_sound_play の声 (終わる時刻・繰り返し・鳴らし始めた時刻) */
	voices = new Array(SOUND_VOICES).fill(null);
	saveJson = "";
	/** お知らせを出した機能 (同じものは実行ごとに 1 回だけ) */
	noticed = /* @__PURE__ */ new Set();
	constructor(o) {
		this.o = o;
		this.speed = o.speed ?? "device";
		this.saveJson = o.saveJson ?? "";
		this.installHandlers();
		Object.assign(this.handlers, o.extraHandlers ?? {});
	}
	async init() {
		const out = (f) => {
			const dec = new TextDecoder();
			return (line) => {
				const s = typeof line === "string" ? line : dec.decode(line, { stream: true });
				if (s) f(s);
			};
		};
		this.mp = await this.o.loadMicroPython({
			heapsize: DEVICE_HEAP_KB * 1024,
			pystack: 2048,
			linebuffer: false,
			stdout: out((s) => this.onStdout(s)),
			stderr: out((s) => this.o.host.stderr(s)),
			...this.o.wasmUrl ? { url: this.o.wasmUrl } : {}
		});
		this.M = this.mp._module;
		const g = globalThis;
		g.__cbHookCheck = (loops, blocks, ops, calls) => this.hookCheck(loops, blocks ?? 0, ops ?? -1, calls ?? 0);
		g.__cbGcDone = (usedBytes) => {
			if (this.speed !== "device") return;
			const ms = deviceGcMs(usedBytes / 1024);
			this.emuMs += ms;
			this.prof?.add("gc", ms, 1);
		};
		g.__cbNowMs = () => this.speed === "device" ? Math.round((this.t0 + Math.max(this.emuMs, this.elapsed())) * 1e3) / 1e3 : now();
		g.__cbHookYield = () => this.hookYield();
		g.__cbSleep = (ms) => this.sleep(ms);
		g.__cbDelayUs = (us) => this.delayUs(us);
		g.__cbCallRaw = (M, namePtr, argsPtr, len, outLenPtr, isAsync) => this.callRaw(M, namePtr, argsPtr, len, outLenPtr, isAsync);
		const M = this.M;
		for (const dir of [
			"/lib",
			"/sprites",
			"/data",
			"/projects"
		]) try {
			M.FS.mkdir(dir);
		} catch {}
		for (const [name, code] of BUILTIN_PY_MODULES) M.FS.writeFile("/lib/" + name, code);
	}
	/** cb_save / cb_load の保存を差し替える (実行の欄で書き換え・消したとき。実行中でも次の cb_load から見える) */
	setSaveData(json) {
		this.saveJson = json;
	}
	/** ファイルを置く (公式サンプルの /lib・/sprites など) */
	writeFile(path, data) {
		const M = this.M;
		const parts = path.split("/").filter(Boolean);
		let dir = "";
		for (const p of parts.slice(0, -1)) {
			dir += "/" + p;
			try {
				M.FS.mkdir(dir);
			} catch {}
		}
		M.FS.writeFile(path, data);
	}
	/** コードを動かす。0 = 終わった / 1 = 例外 / 2 = 停止 */
	/** extraPrelude: cb_* を登録した後、利用者のコードの前に __main__ で動かす Python (撮影の台本の乱数の種など) */
	/**
	* runDir: 今いるフォルダ (プロジェクトなら /projects/<名前>)。実機と同じく、相対のパスはここから開き、
	* import は '' → <runDir>/lib → /lib の順に探す (計画 project_folder_wsync_heap_plan.md の F3・F4・W26)
	*/
	async run(code, extraPrelude = "", runDir = "/") {
		const M = this.M;
		this.t0 = now();
		this.emuMs = 0;
		this.sleptMs = 0;
		this.drawBusyMs = 0;
		this.prof = this.o.profile ? new FrameProfiler() : null;
		this.seenPress = new Map(this.pressSeq);
		this.seenRelease = new Map(this.releaseSeq);
		this.frameMode = false;
		this.frameNo = 0;
		this.frameNext = null;
		this.camX = 0;
		this.camY = 0;
		this.rollCamX = 0;
		this.rollCamY = 0;
		this.fb.gadget = false;
		this.noticed.clear();
		this.lastYield = this.t0;
		this.redrawConsole();
		this.present(true);
		const prelude = makePrelude(Object.keys(this.o.functions));
		const exec = async (src) => {
			const n = M.lengthBytesUTF8(src);
			const p = M._malloc(n + 1);
			M.stringToUTF8(src, p, n + 1);
			try {
				return await M.ccall("cb_run", "number", ["number", "number"], [p, n], { async: true });
			} finally {
				M._free(p);
			}
		};
		const blocked = checkScriptSecurity(code, this.o.lang);
		if (blocked) {
			this.o.host.stderr(blocked);
			return 1;
		}
		const pre = await exec(prelude);
		if (pre !== 0) return pre;
		const cd = await exec(runDirPrelude(runDir));
		if (cd !== 0) return cd;
		const fc = await exec(fileCostPrelude([...BUILTIN_PY_MODULES.keys()].map((f) => f.replace(/\.py$/, ""))));
		if (fc !== 0) return fc;
		if (extraPrelude) {
			const extra = await exec(extraPrelude);
			if (extra !== 0) return extra;
		}
		this.cost(Math.round(compileMs(M.lengthBytesUTF8(code))));
		const rc = await exec(code);
		this.present(true);
		this.flushParts();
		return rc;
	}
	/**
	* 止めても終わらないプログラム (except: で KeyboardInterrupt まで受け止めて回り続けるなど) を、
	* 次に JS へ戻った所 (VM のフック・待つ所) で止めたままにする。決して解決しない Promise を返すので、Python は二度と進まない。
	* run() も返らないので、呼んだ側 (cbsim の VirtualRun) が待つのをやめる。止めたエンジンは使い捨て
	*/
	freeze() {
		this.frozen = true;
		this.stop();
	}
	stop() {
		this.stopRequested = true;
		if (this.input) {
			const inp = this.input;
			this.input = null;
			this.o.host.inputBar(null);
			inp.resolve("");
		}
	}
	/** 押したキー (実機と同じ 1 文字。矢印は KEY_UP など) */
	keyPress(ch) {
		if (this.input) {
			this.inputKey(ch);
			return;
		}
		if (this.keyQueue.length < 32) this.keyQueue.push(ch);
	}
	keyState(ch, down) {
		const k = ch.toLowerCase();
		if (down) {
			if (!this.keysDown.has(k)) this.pressSeq.set(k, (this.pressSeq.get(k) ?? 0) + 1);
			this.keysDown.add(k);
			if ([
				"",
				"",
				"",
				"",
				"\b"
			].includes(ch)) {
				this.repeatKey = ch;
				this.repeatAt = now() + 300;
			}
		} else {
			if (this.keysDown.has(k)) this.releaseSeq.set(k, (this.releaseSeq.get(k) ?? 0) + 1);
			this.keysDown.delete(k);
			if (this.repeatKey === ch) this.repeatKey = null;
		}
	}
	setTouch(p) {
		this.evSync();
		this.touch = p;
	}
	inputKey(ch) {
		const inp = this.input;
		if (ch === "\r") {
			this.input = null;
			this.o.host.inputBar(null);
			this.onStdout(inp.text + "\n");
			inp.resolve(inp.text);
			return;
		}
		if (ch === "\b") inp.text = [...inp.text].slice(0, -1).join("");
		else if (ch >= " " && ch.length === 1 || ch.length > 1 || ch.codePointAt(0) >= 128) inp.text += ch;
		if ([...inp.text].length > 255) inp.text = [...inp.text].slice(0, 255).join("");
		this.o.host.inputBar({
			prompt: inp.prompt,
			text: inp.text
		});
	}
	evSync() {
		const t = now();
		const e = this.ev;
		while (e.t <= t) {
			this.evStep(e.t);
			e.t += 5;
		}
	}
	evStep(t) {
		const e = this.ev;
		const p = this.touch;
		const push = (...v) => {
			if (e.q.length < 8) e.q.push(v);
		};
		if (p) {
			e.rel = null;
			if (!e.active) {
				e.start = [p.x, p.y];
				e.swiped = false;
				if (!e.suppress) push(1, p.x, p.y);
			} else if (!e.swiped && !e.suppress) {
				const dx = p.x - e.start[0];
				const dy = p.y - e.start[1];
				if (Math.abs(dx) >= 16 || Math.abs(dy) >= 16) {
					e.swiped = true;
					push(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 4 : 3 : dy > 0 ? 6 : 5, e.start[0], e.start[1]);
				}
			}
			e.active = true;
			e.last = [p.x, p.y];
		} else {
			if (e.rel === null) e.rel = t;
			if (t - e.rel >= 40) {
				if (e.active && !e.suppress) push(2, e.last[0], e.last[1]);
				e.active = false;
				e.suppress = false;
			}
		}
	}
	wavPlaying() {
		const w = this.wav;
		return w !== null && (w.loop || now() < w.at + (w.len - w.offset) * 1e3);
	}
	wavPos() {
		const w = this.wav;
		const t = w.offset + (now() - w.at) / 1e3;
		return w.loop ? t % w.len : Math.min(t, w.len);
	}
	stopWav() {
		this.wav = null;
		this.o.host.sound({ op: "wav_stop" });
	}
	elapsed() {
		return now() - this.t0;
	}
	/** loops: 1 = VM のフックから / 0 = cb_* の後。blocks・ops・calls: 前に聞いてから確保したブロック・実行した命令・関数から戻った回数 */
	hookCheck(loops, blocks = 0, ops = -1, calls = 0) {
		if (this.speed === "device") {
			const alloc = blocks * ALLOC_BLOCK_MS;
			let py = alloc;
			if (ops >= 0) py += ops * DEVICE_OP_MS + calls * DEVICE_CALL_MS;
			else if (loops) py += HOOKS_PER_CHECK / 379;
			const overlap = Math.min(alloc, this.drawBusyMs);
			this.drawBusyMs = Math.max(0, this.drawBusyMs - py);
			this.emuMs += py + overlap * DRAW_CONTENTION;
			if (this.prof) {
				this.prof.add(PROF_PYTHON, py - alloc);
				this.prof.add(PROF_ALLOC, alloc + overlap * DRAW_CONTENTION);
			}
		}
		if (this.stopRequested || this.frozen) return 1;
		const t = now();
		if (t - this.lastYield > MAX_RUN_MS) return 1;
		return this.speed === "device" && this.emuMs - (t - this.t0) > 2 ? 1 : 0;
	}
	async hookYield() {
		if (this.frozen) return new Promise(() => {});
		if (this.speed === "device") {
			const ahead = this.emuMs - this.elapsed();
			if (ahead > 1) await this.wait(ahead);
			else await this.o.host.yieldTask();
			this.emuMs = Math.max(this.emuMs, this.elapsed() - 50);
		} else await this.o.host.yieldTask();
		this.afterYield();
		return this.takeStop();
	}
	async sleep(ms) {
		const target = Math.max(this.emuMs, this.elapsed()) + ms;
		this.emuMs = target;
		this.sleptMs += ms;
		this.prof?.add(PROF_SLEEP, ms);
		this.present(false);
		this.flushParts();
		while (!this.stopRequested) {
			const left = target - this.elapsed();
			if (left <= 0) break;
			await this.wait(Math.min(left, 10));
			this.afterYield();
		}
		this.afterYield();
		return this.takeStop();
	}
	/**
	* time.sleep_us の 1ms 未満 (1ms 以上は sleep)。待たずに、実機の速さのときは数えた実機の時間に足す
	* (次の VM のフックで実際の時間に合わせる)。速さを合わせないときは本当に少し回る。
	* performance.now が進まない仮想の時計 (cbsim) でも抜けるよう、回る回数に上限を付ける
	*/
	delayUs(us) {
		const ms = Math.max(0, us) / 1e3;
		if (this.speed === "device") {
			this.emuMs = Math.max(this.emuMs, this.elapsed()) + ms;
			this.sleptMs += ms;
			this.prof?.add(PROF_SLEEP, ms);
			return;
		}
		const end = now() + ms;
		for (let i = 0; i < 1e6 && now() < end; i++);
	}
	afterYield() {
		const t = now();
		this.lastYield = t;
		if (this.repeatKey && t >= this.repeatAt) {
			if (this.keyQueue.length < 2) this.keyQueue.push(this.repeatKey);
			this.repeatAt = t + 60;
		}
		this.present(false);
		this.flushParts();
	}
	wait(ms) {
		if (this.frozen) return new Promise(() => {});
		return this.o.host.sleep ? this.o.host.sleep(ms) : sleepMs(ms);
	}
	/** 今の液晶に出ている絵 (cb_flip を使っていれば最後に flip した絵、使っていなければ描いている絵)。480x320 の RGB565 */
	shownPixels() {
		return this.flipMode && this.flipShown ? this.flipShown : this.fb.px;
	}
	/** ADC の値 (GP 番号 26 / 27、4 = 温度) を決める。null で既定 (真ん中の 32768) に戻す */
	setAdc(pin, value) {
		if (value === null) this.adcValues.delete(pin);
		else this.adcValues.set(pin, Math.max(0, Math.min(65535, Math.trunc(value))));
		if (this.adcPins.has(pin)) this.partsDirty = true;
	}
	/** 欄のボタンで、読んでいるピンにつないだボタンを押す・離す (押している間の値はプルの向きで決まる) */
	setPinInput(pin, pressed) {
		if (pressed) this.pinPressed.add(pin);
		else this.pinPressed.delete(pin);
		this.partsDirty = true;
	}
	takeStop() {
		const s = this.stopRequested;
		this.stopRequested = false;
		return s;
	}
	cost(ms) {
		if (this.speed === "device") this.emuMs += ms;
	}
	/** 描画の cb_* の重さ。実機は Core0 が描き終わるまで (drawBusyMs)、Core1 の確保も PSRAM の取り合いで重くなる (hookCheck) */
	drawCost(ms) {
		this.cost(ms);
		this.drawBusyMs = Math.min(this.drawBusyMs + ms, DRAW_BUSY_MAX_MS);
	}
	present(force) {
		if (!this.fullscreen && this.consoleDirty) this.redrawConsole();
		if (this.flipMode && !force) return;
		const t = now();
		if (!force && (!this.fb.dirty || t - this.lastPresent < FRAME_MS)) return;
		this.lastPresent = t;
		this.fb.dirty = false;
		this.o.host.present(this.fb);
	}
	onStdout(s) {
		this.o.host.stdout(s);
		for (const ch of s) if (ch === "\n") this.console.push("");
		else if (ch === "\f") this.console = [""];
		else if (ch !== "\r") {
			let last = this.console[this.console.length - 1];
			if ([...last].reduce((a, c) => a + charWidth(c.codePointAt(0)) / 6, 0) + charWidth(ch.codePointAt(0)) / 6 > CONSOLE_COLS) {
				this.console.push("");
				last = "";
			}
			this.console[this.console.length - 1] = last + ch;
		}
		if (this.console.length > CONSOLE_ROWS) this.console.splice(0, this.console.length - CONSOLE_ROWS);
		this.consoleDirty = true;
	}
	/** 通常画面: print の文字と、REPL に残している描画 (最近の 64 件) を描き直す */
	redrawConsole() {
		if (this.fullscreen) return;
		this.consoleDirty = false;
		this.fb.clear(0);
		this.console.forEach((line, i) => this.fb.text(this.o.font, 0, i * 13, line, 65535, 1, null));
		for (const d of this.replay) d(this.fb);
		this.fb.dirty = true;
	}
	/** 描く (通常画面では記録して print の上に描き直す) */
	draw(d, extraMs = 0) {
		this.drawCost(DRAW_COST_MS + extraMs);
		if (this.fullscreen) {
			d(this.fb);
			return;
		}
		this.replay.push(d);
		if (this.replay.length > REPLAY_MAX) this.replay.shift();
		d(this.fb);
	}
	needFullscreen(name) {
		if (!this.fullscreen) throw new PyError("RuntimeError", this.o.lang === "ja" ? `${name} は全画面 (cb_screen(1)) のときだけ使えます` : `${name} needs fullscreen (cb_screen(1))`);
	}
	flushParts() {
		if (!this.partsDirty) return;
		this.partsDirty = false;
		const list = [];
		for (const [pin, p] of this.pwm) if (p.freq >= 40 && p.freq <= 400) list.push({
			kind: "servo",
			pin,
			pulseUs: p.duty < 0 ? 0 : p.duty / 65535 * (1e6 / p.freq),
			active: p.duty > 0
		});
		else list.push({
			kind: "pwm",
			pin,
			freq: p.freq,
			duty: p.duty < 0 ? 0 : p.duty
		});
		for (const [pin, s] of this.strips) list.push({
			kind: "strip",
			pin,
			n: s.n,
			bpp: s.bpp,
			rgb: s.rgb
		});
		for (const [pin, v] of this.pinOut) if (!this.pwm.has(pin) && !this.strips.has(pin)) list.push({
			kind: "pin",
			pin,
			value: v
		});
		for (const [pin, pull] of this.pinIn) if (!this.pinOut.has(pin)) list.push({
			kind: "in",
			pin,
			pull,
			pressed: this.pinPressed.has(pin)
		});
		for (const pin of this.adcPins) list.push({
			kind: "adc",
			pin,
			value: this.adcValues.get(pin) ?? 32768
		});
		this.o.host.parts(list);
	}
	/** 5V の電流の見積もり (mA): LED テープ 1 色 255 で約 20mA、動いているサーボ 1 個 約 150mA */
	current5v() {
		let mA = 0;
		for (const s of this.strips.values()) for (let i = 0; i < s.rgb.length; i++) {
			const c = s.rgb[i];
			mA += 1 + ((c >> 16 & 255) + (c >> 8 & 255) + (c & 255)) * (20 / 255);
		}
		for (const p of this.pwm.values()) if (p.freq >= 40 && p.freq <= 400 && p.duty > 0) mA += 150;
		return mA;
	}
	callRaw(M, namePtr, argsPtr, len, outLenPtr, isAsync) {
		const name = M.UTF8ToString(namePtr);
		const write = (b) => {
			const p = M._malloc(b.length);
			M.HEAPU8.set(b, p);
			M.setValue(outLenPtr, b.length, "i32");
			return p;
		};
		let args;
		try {
			args = decodeValues(M.HEAPU8, argsPtr, argsPtr + len, name === "cb_save");
			const spec = this.o.functions[name];
			if (spec && (args.length < spec[0] || args.length > spec[1])) throw new PyError("TypeError", spec[0] === spec[1] ? `function takes ${spec[0]} positional arguments but ${args.length} were given` : `function expected at most ${spec[1]} arguments, got ${args.length}`);
			const h = this.handlers[name];
			if (!h) throw new PyError("NotImplementedError", this.o.lang === "ja" ? `${name} は cb-1 シミュレータでは使えません` : `${name} is not available in the cb-1 Simulator`);
			const prof = this.prof;
			const timed = prof !== null && name !== "cb_frame" && name !== "cb_input" && !name.startsWith("sc_") && name !== "unsupported";
			const emu0 = this.emuMs;
			const slept0 = this.sleptMs;
			const tally = () => {
				if (timed) prof.add(name === "_cb_cost" ? PROF_FILE : name, this.emuMs - emu0 - (this.sleptMs - slept0), 1);
			};
			const r = h(...args);
			if (r instanceof Promise) {
				if (!isAsync) throw new Error("internal: async handler called synchronously: " + name);
				return r.then((v) => {
					tally();
					return write(encodeValue(v ?? null));
				}, (e) => write(encodeError(e)));
			}
			tally();
			return write(encodeValue(r ?? null));
		} catch (e) {
			return write(encodeError(e));
		}
	}
	installHandlers() {
		const h = this.handlers;
		const ja = () => this.o.lang === "ja";
		const int = (v, name = "value") => {
			if (typeof v === "boolean") return v ? 1 : 0;
			if (typeof v !== "number") throw new PyError("TypeError", `${name}: can't convert ${typeof v} to int`);
			return Math.trunc(v);
		};
		const color = (v, def = 65535) => v === void 0 ? def : int(v) & 65535;
		const str = (v) => {
			if (typeof v !== "string") throw new PyError("TypeError", "object with buffer protocol required");
			return v;
		};
		const bytes = (v) => {
			if (v instanceof Uint8Array) return v;
			throw new PyError("TypeError", "object with buffer protocol required");
		};
		const notice = (name, kind, key = name) => {
			if (this.noticed.has(key)) return;
			this.noticed.add(key);
			const text = noticeText(name, kind, this.o.lang);
			if (this.o.host.notice) this.o.host.notice(text);
			else this.o.host.stdout(text);
		};
		h.unsupported = (name, kind) => notice(String(name), String(kind));
		h._cb_cost = (ms) => this.cost(typeof ms === "number" ? ms : 0);
		h.cb_screen = (mode = 1, c = 0, rotate = 0) => {
			this.drawCost(DRAW_COST_MS);
			const m = int(mode);
			const deg = int(rotate);
			const rot = deg === 0 ? 0 : deg === 90 ? 1 : deg === 270 ? 3 : null;
			if (rot === null) throw new PyError("ValueError", "rotate must be 0, 90 or 270");
			if (m === 0 && rot !== 0) throw new PyError("ValueError", "rotate needs fullscreen (mode 1)");
			if (this.fb.gadget && m !== 2) throw new PyError("RuntimeError", ja() ? "ガジェットは Home の窓に描き続けます。cb_screen(2) の後は cb_screen(0) / cb_screen(1) は使えません" : "A gadget keeps drawing in the Home window. cb_screen(0) / cb_screen(1) can't be used after cb_screen(2)");
			if (m === 2) {
				if (rot !== 0) throw new PyError("ValueError", "rotate can't be used with cb_screen(2)");
				this.flipMode = false;
				this.flipShown = null;
				this.flipRoll = 0;
				this.camX = 0;
				this.camY = 0;
				this.rollCamX = 0;
				this.rollCamY = 0;
				this.fullscreen = true;
				this.fb.rot = 0;
				this.fb.gadget = false;
				this.fb.clear(2114);
				this.fb.fillRect(GADGET_WIN.x - 1, GADGET_WIN.y, 1, GADGET_WIN.h, 14823);
				this.fb.gadget = true;
				this.fb.clear(color(c, 0));
				return;
			}
			this.flipMode = false;
			this.flipShown = null;
			this.flipRoll = 0;
			this.fb.rot = rot;
			this.camX = 0;
			this.camY = 0;
			this.rollCamX = 0;
			this.rollCamY = 0;
			if (m === 0) {
				this.fullscreen = false;
				this.replay = [];
				this.consoleDirty = true;
				this.redrawConsole();
			} else {
				this.fullscreen = true;
				this.fb.clear(color(c, 0));
			}
		};
		h.cb_cls = (c = 0) => {
			this.drawCost(DRAW_COST_MS + (this.fullscreen ? 153600 * FILL_PX_MS : 0));
			if (this.fullscreen) this.fb.clear(color(c, 0));
			else {
				this.console = [""];
				this.replay = [];
				this.redrawConsole();
			}
		};
		h.cb_flip = async () => {
			if (!this.fullscreen) return;
			const px = this.fb.px;
			let shown = this.flipShown;
			if (shown && this.flipRoll) shown = rolledCols(shown, this.flipRoll);
			this.flipRoll = 0;
			let tiles = 2400;
			if (shown) {
				tiles = 0;
				for (let ty = 0; ty < 320; ty += 8) for (let tx = 0; tx < 480; tx += 8) {
					let changed = false;
					for (let y = ty; y < ty + 8 && !changed; y++) for (let i = y * 480 + tx, e = i + 8; i < e; i++) if (px[i] !== shown[i]) {
						changed = true;
						break;
					}
					if (changed) tiles++;
				}
			}
			this.flipShown = px.slice();
			this.flipMode = true;
			this.cost(FLIP_BASE_MS + tiles * FLIP_TILE_MS);
			this.lastPresent = now();
			this.fb.dirty = false;
			this.o.host.present(this.fb);
			if (this.speed === "device" && this.emuMs - this.elapsed() > 1) await this.wait(this.emuMs - this.elapsed());
			else if (now() - this.lastYield > MAX_RUN_MS) await this.o.host.yieldTask();
			this.afterYield();
		};
		const wx = (v) => int(v) - (this.fullscreen ? this.camX : 0);
		const wy = (v) => int(v) - (this.fullscreen ? this.camY : 0);
		const roll = (dx, dy, fill) => {
			const fb = this.fb;
			let d = fb.rot === 0 ? dx : dy;
			if (!d) return;
			if (fill === null) d %= 480;
			else if (Math.abs(d) > 480) d = d % 480 || Math.sign(d) * 480;
			if (!d) return;
			fb.rollCols(fb.rot === 1 ? -d : d);
			this.flipRoll += fb.rot === 1 ? -d : d;
			if (fill === null) return;
			const band = Math.min(Math.abs(d), 480);
			if (fb.rot === 0) fb.fillRect(d < 0 ? fb.w - band : 0, 0, band, fb.h, fill);
			else fb.fillRect(0, d < 0 ? fb.h - band : 0, fb.w, band, fill);
		};
		h.cb_camera = (x, y, r = true) => {
			const reset = (x === void 0 || x === null) && (y === void 0 || y === null);
			const X = x === void 0 || x === null ? 0 : int(x);
			const Y = y === void 0 || y === null ? 0 : int(y);
			if (X < -16384 || X > 16383 || Y < -16384 || Y > 16383) throw new PyError("ValueError", "camera must be -16384 to 16383");
			this.camX = X;
			this.camY = Y;
			if (r && !reset && this.fullscreen && !this.fb.gadget) {
				if (this.fb.rot === 0) {
					roll(-((X - this.rollCamX) % 480), 0, null);
					this.rollCamX = X;
				} else {
					roll(0, -((Y - this.rollCamY) % 480), null);
					this.rollCamY = Y;
				}
			}
		};
		h.cb_roll = (dx, dy = 0, c = null) => {
			if (!this.fullscreen || this.fb.gadget) throw new PyError("RuntimeError", ja() ? "cb_roll は全画面で使います。先に cb_screen(1) を呼んでください" : "cb_roll needs the full screen. Call cb_screen(1) first");
			this.drawCost(DRAW_COST_MS);
			const DX = int(dx), DY = int(dy);
			if (this.fb.rot === 0 && DY !== 0) throw new PyError("ValueError", "cb_roll: the landscape screen rolls only left/right (dy must be 0)");
			if (this.fb.rot !== 0 && DX !== 0) throw new PyError("ValueError", "cb_roll: the portrait screen rolls only up/down (dx must be 0)");
			roll(DX, DY, c === null || c === void 0 ? null : color(c));
		};
		h.cb_draw_pixel = (x, y, c) => {
			const a = [wx(x), wy(y)];
			const col = color(c);
			this.draw((fb) => fb.setPixel(a[0], a[1], col));
		};
		h.cb_draw_line = (x0, y0, x1, y1, c) => {
			const a = [
				wx(x0),
				wy(y0),
				wx(x1),
				wy(y1)
			];
			const col = color(c);
			this.draw((fb) => fb.line(a[0], a[1], a[2], a[3], col), (Math.max(Math.abs(a[2] - a[0]), Math.abs(a[3] - a[1])) + 1) * LINE_PX_MS);
		};
		h.cb_draw_rect = (x, y, w, hh, c) => {
			const a = [
				wx(x),
				wy(y),
				int(w),
				int(hh)
			];
			const col = color(c);
			this.draw((fb) => fb.drawRect(a[0], a[1], a[2], a[3], col));
		};
		h.cb_fill_rect = (x, y, w, hh, c) => {
			const a = [
				wx(x),
				wy(y),
				int(w),
				int(hh)
			];
			const col = color(c);
			this.draw((fb) => fb.fillRect(a[0], a[1], a[2], a[3], col), fillAreaMs(a[0], a[1], a[2], a[3]));
		};
		h.cb_draw_circle = (x, y, r, c) => {
			const a = [
				wx(x),
				wy(y),
				int(r)
			];
			const col = color(c);
			this.draw((fb) => fb.circle(a[0], a[1], a[2], col));
		};
		h.cb_fill_circle = (x, y, r, c) => {
			const a = [
				wx(x),
				wy(y),
				int(r)
			];
			const col = color(c);
			this.draw((fb) => fb.fillCircle(a[0], a[1], a[2], col), Math.PI * a[2] * a[2] * FILL_PX_MS);
		};
		h.cb_draw_triangle = (x1, y1, x2, y2, x3, y3, c) => {
			const a = [
				x1,
				y1,
				x2,
				y2,
				x3,
				y3
			].map((v, i) => i & 1 ? wy(v) : wx(v));
			const col = color(c);
			this.draw((fb) => fb.triangle(a[0], a[1], a[2], a[3], a[4], a[5], col));
		};
		h.cb_fill_triangle = (x1, y1, x2, y2, x3, y3, c) => {
			const a = [
				x1,
				y1,
				x2,
				y2,
				x3,
				y3
			].map((v, i) => i & 1 ? wy(v) : wx(v));
			const col = color(c);
			this.draw((fb) => fb.fillTriangle(a[0], a[1], a[2], a[3], a[4], a[5], col));
		};
		h.cb_text = (x, y, text, c, size = 1, bg = null) => {
			const s = typeof text === "string" ? text : String(text);
			const a = [
				wx(x),
				wy(y),
				Math.max(1, int(size))
			];
			const col = color(c);
			const b = bg === null || bg === void 0 || int(bg) < 0 ? null : int(bg) & 65535;
			let textMs = 0;
			for (const ch of s) textMs += charWidth(ch.codePointAt(0)) === 6 ? TEXT_ASCII_MS : TEXT_ZEN_MS;
			this.draw((fb) => fb.text(this.o.font, a[0], a[1], s, col, a[2], b), textMs);
		};
		h.cb_set_text = h.cb_text;
		h.cb_get_pixel = (x, y) => {
			this.cost(CALL_COST_MS);
			return this.fb.getPixel(int(x), int(y));
		};
		h.cb_screen_auto_off = () => void 0;
		h.cb_get_key = () => {
			this.cost(CALL_COST_MS);
			const k = this.keyQueue.shift();
			if (k !== void 0) return k;
			return null;
		};
		h.cb_key_down = (k) => {
			this.cost(CALL_COST_MS);
			const s = str(k);
			if ([...s].length !== 1) throw new PyError("ValueError", "key must be 1 character");
			return this.keysDown.has(s.toLowerCase());
		};
		const keyEdge = (k, press) => {
			this.cost(CALL_COST_MS);
			const s = str(k);
			if ([...s].length !== 1) throw new PyError("ValueError", "key must be 1 character");
			const key = s.toLowerCase();
			const seen = press ? this.seenPress : this.seenRelease;
			if (this.frameMode) return ((press ? this.framePress : this.frameRelease).get(key) ?? 0) !== (seen.get(key) ?? 0);
			const cur = (press ? this.pressSeq : this.releaseSeq).get(key) ?? 0;
			const r = cur !== (seen.get(key) ?? 0);
			seen.set(key, cur);
			return r;
		};
		h.cb_key_pressed = (k) => keyEdge(k, true);
		h.cb_key_released = (k) => keyEdge(k, false);
		h.cb_frame = async (fps = 30) => {
			let f = int(fps);
			if (f < 1 || f > 120) throw new PyError("ValueError", "fps must be 1-120");
			if (this.fb.gadget && f > 15) f = 15;
			const period = 1e3 / f;
			const t = Math.max(this.emuMs, this.elapsed());
			this.prof?.frameStart(t, this.frameNo, period);
			if (this.frameNext === null) this.frameNext = t;
			if (t < this.frameNext && await this.sleep(this.frameNext - t)) throw new PyError("KeyboardInterrupt", "");
			const t2 = Math.max(this.emuMs, this.elapsed());
			this.prof?.frameEnd(t2);
			this.frameNext += period;
			if (t2 > this.frameNext + period) this.frameNext = t2 + period;
			if (this.frameMode) {
				this.seenPress = this.framePress;
				this.seenRelease = this.frameRelease;
			}
			this.framePress = new Map(this.pressSeq);
			this.frameRelease = new Map(this.releaseSeq);
			this.frameMode = true;
			return ++this.frameNo;
		};
		const inWin = (x, y) => x >= GADGET_WIN.x && x < GADGET_WIN.x + GADGET_WIN.w && y >= GADGET_WIN.y && y < GADGET_WIN.y + GADGET_WIN.h;
		const curTouch = () => {
			const t = this.touch;
			if (!t || !this.fb.gadget) return t;
			return inWin(t.x, t.y) ? {
				x: t.x - GADGET_WIN.x,
				y: t.y - GADGET_WIN.y
			} : null;
		};
		h.cb_touch = () => {
			this.cost(CALL_COST_MS);
			return curTouch() !== null;
		};
		const touchRot = () => this.fullscreen ? this.fb.rot : 0;
		h.cb_touch_x = () => {
			this.cost(CALL_COST_MS);
			const t = curTouch();
			return t ? rotToLogical(touchRot(), t.x, t.y).x : -1;
		};
		h.cb_touch_y = () => {
			this.cost(CALL_COST_MS);
			const t = curTouch();
			return t ? rotToLogical(touchRot(), t.x, t.y).y : -1;
		};
		const SWIPE_ROT1 = {
			3: 6,
			4: 5,
			5: 3,
			6: 4
		};
		const SWIPE_ROT3 = {
			3: 5,
			4: 6,
			5: 4,
			6: 3
		};
		h.cb_touch_event = () => {
			this.cost(CALL_COST_MS);
			this.evSync();
			let v = this.ev.q.shift();
			if (!v) return null;
			if (this.fb.gadget) {
				while (v && !inWin(v[1], v[2])) v = this.ev.q.shift();
				if (!v) return null;
				return [
					v[0],
					v[1] - GADGET_WIN.x,
					v[2] - GADGET_WIN.y
				];
			}
			const r = touchRot();
			if (!r) return v;
			const p = rotToLogical(r, v[1], v[2]);
			return [
				(r === 1 ? SWIPE_ROT1 : SWIPE_ROT3)[v[0]] ?? v[0],
				p.x,
				p.y
			];
		};
		const noGadget = (name) => {
			if (this.fb.gadget) throw new PyError("RuntimeError", ja() ? `${name}: ガジェット (cb_screen(2)) では使えません` : `${name}: can't be used in a gadget (cb_screen(2))`);
		};
		h.cb_input = (prompt = "") => {
			noGadget("cb_input");
			const p = prompt === null ? "" : String(prompt);
			if (p) this.onStdout(p);
			this.present(true);
			return new Promise((resolve) => {
				this.input = {
					prompt: p,
					text: "",
					resolve
				};
				this.o.host.inputBar({
					prompt: p,
					text: ""
				});
			}).then((v) => {
				this.emuMs = Math.max(this.emuMs, this.elapsed());
				if (this.stopRequested) throw new PyError("KeyboardInterrupt", "");
				return v;
			});
		};
		h.cb_play = (mml = null) => {
			noGadget("cb_play");
			if (mml === null || mml === "") {
				this.soundEnd = 0;
				this.midiHeld.clear();
				this.midiFileEnd = 0;
				this.wav = null;
				this.o.host.sound({ op: "stop" });
				this.o.host.sound({ op: "midi_stop" });
				this.o.host.sound({ op: "wav_stop" });
				return;
			}
			const s = str(mml);
			this.soundEnd = now() + parseMml(s).totalMs;
			this.o.host.sound({
				op: "play",
				mml: s
			});
		};
		h.cb_tone = (f, ms) => {
			const freq = int(f);
			const d = int(ms);
			if (freq > 0 && d > 0) {
				this.soundEnd = Math.max(this.soundEnd, now() + d);
				this.o.host.sound({
					op: "tone",
					freq,
					ms: d
				});
			} else this.o.host.sound({ op: "stop" });
		};
		h.cb_sfx = (...a) => {
			if (a.length === 0 || a[0] === "") {
				this.o.host.sound({ op: "stop" });
				return;
			}
			if (a.length === 1) {
				const name = str(a[0]);
				if (!(name in SFX)) throw new PyError("ValueError", `unknown sfx name '${name}'`);
				this.o.host.sound({
					op: "sfx",
					name
				});
				return;
			}
			if (a.length !== 3) throw new PyError("TypeError", "cb_sfx takes (name) or (freq, end_freq, ms)");
			const ms = Math.min(5e3, int(a[2]));
			if (ms <= 0) return;
			const clamp = (v) => Math.min(1e4, Math.max(50, v));
			this.o.host.sound({
				op: "sweep",
				freq: clamp(int(a[0])),
				endFreq: clamp(int(a[1])),
				ms
			});
		};
		h.cb_is_playing = () => {
			const t = now();
			return t < this.soundEnd || this.midiHeld.size > 0 || t < this.midiFileEnd || this.wavPlaying() || this.voices.some((v) => v !== null && t < v.end);
		};
		const range = (v, lo, hi, msg) => {
			const n = int(v);
			if (n < lo || n > hi) throw new PyError("ValueError", msg);
			return n;
		};
		h.cb_note_on = (c, n, v = 100) => {
			const ch = range(c, 0, 15, "cb_note_on: ch must be 0-15");
			const note = range(n, 0, 127, "cb_note_on: note must be 0-127");
			const vel = range(v, 1, 127, "cb_note_on: vel must be 1-127");
			const rel = releaseMs(this.midiProg[ch], ch, note);
			if (ch === 9) this.soundEnd = Math.max(this.soundEnd, now() + rel);
			else this.midiHeld.add(ch * 128 + note);
			this.o.host.sound({
				op: "note",
				ch,
				note,
				vel
			});
		};
		h.cb_note_off = (c, n) => {
			const ch = range(c, 0, 15, "cb_note_off: ch must be 0-15");
			const note = range(n, 0, 127, "cb_note_off: note must be 0-127");
			if (this.midiHeld.delete(ch * 128 + note)) this.soundEnd = Math.max(this.soundEnd, now() + releaseMs(this.midiProg[ch], ch, note));
			this.o.host.sound({
				op: "note",
				ch,
				note,
				vel: 0
			});
		};
		h.cb_program = (c, p) => {
			const ch = range(c, 0, 15, "cb_program: ch must be 0-15");
			const prog = range(p, 0, 127, "cb_program: prog must be 0-127");
			this.midiProg[ch] = prog;
			this.o.host.sound({
				op: "prog",
				ch,
				prog
			});
		};
		const saveKey = (k, fn) => {
			if (typeof k !== "string") throw new PyError("TypeError", `${fn}: key must be a str`);
			const n = byteLength(k);
			if (n === 0 || n > 32) throw new PyError("ValueError", `${fn}: key must be 1-32 bytes`);
			return k;
		};
		h.cb_save = (k, v) => {
			const key = saveKey(k, "cb_save");
			let entry;
			if (typeof v === "string") {
				if (byteLength(v) > 256) throw new PyError("ValueError", `cb_save: str value must be at most 256 bytes`);
				entry = {
					key,
					value: v,
					float: false
				};
			} else if (v instanceof PyFloat) {
				if (!Number.isFinite(v.value)) throw new PyError("ValueError", "cb_save: float value must be finite");
				entry = {
					key,
					value: v.value,
					float: true
				};
			} else if (typeof v === "boolean" || typeof v === "number") entry = {
				key,
				value: v,
				float: false
			};
			else throw new PyError("TypeError", "cb_save: value must be int, float, str or bool");
			const json = toSaveJson(putEntry(parseSaveJson(this.saveJson), entry));
			if (byteLength(json) > 4096) throw new PyError("ValueError", `cb_save: save data is full (max ${SAVE_MAX_BYTES} bytes)`);
			this.saveJson = json;
			this.o.host.saveChanged?.(json);
		};
		h.cb_load = (k, def = null) => {
			const key = saveKey(k, "cb_load");
			const e = parseSaveJson(this.saveJson).find((x) => x.key === key);
			if (!e) return def;
			return e.float ? new PyFloat(e.value) : e.value;
		};
		const num = (v, name = "value") => v instanceof PyFloat ? v.value : typeof v === "number" ? v : int(v, name);
		const truthy = (v) => !(v === null || v === false || v === 0 || v === "");
		const builtinSound = async (fn, path, kind) => {
			this.builtinSounds ??= (await Promise.resolve().then(() => (init_builtinSoundsData(), builtinSoundsData_exports))).default;
			const s = Object.hasOwn(this.builtinSounds, path.slice(1)) ? this.builtinSounds[path.slice(1)] : void 0;
			if (!s) throw new PyError("ValueError", `${fn}: no built-in sound with this name`);
			if (s[0] !== kind) throw new PyError("ValueError", kind === "wav" ? `${fn}: this built-in sound is not a WAV (use cb_play_midi)` : `${fn}: this built-in sound is not a .mid (use cb_play_wav or cb_sound)`);
			return s;
		};
		h.cb_play_midi = async (path = null, loop = false) => {
			noGadget("cb_play_midi");
			if (path === null || path === "") {
				this.midiHeld.clear();
				this.midiFileEnd = 0;
				this.o.host.sound({ op: "midi_stop" });
				return null;
			}
			const p = str(path);
			if (!p.startsWith("@")) {
				notice("cb_play_midi", "midi");
				return null;
			}
			const s = await builtinSound("cb_play_midi", p, "mid");
			const lp = truthy(loop);
			this.midiFileEnd = lp ? Infinity : now() + s[1] * 1e3;
			this.o.host.sound({
				op: "midi_file",
				file: s[2],
				loop: lp
			});
			return null;
		};
		h.cb_play_wav = async (path = null, background = true, loop = false, gain = 1, start = 0) => {
			noGadget("cb_play_wav");
			if (path === null || path === "") {
				this.stopWav();
				return null;
			}
			const p = str(path);
			const bg = truthy(background);
			const lp = truthy(loop);
			if (lp && !bg) throw new PyError("ValueError", "loop=True needs background=True");
			const g = num(gain, "gain");
			if (!(g >= 0 && g <= GAIN_MAX)) throw new PyError("ValueError", "cb_play_wav: gain must be 0-1.6");
			const st = num(start, "start");
			if (!(st >= 0 && st < 86400)) throw new PyError("ValueError", "cb_play_wav: start must be 0 or more (seconds)");
			if (!p.startsWith("@")) {
				notice("cb_play_wav", "sd");
				return null;
			}
			const s = await builtinSound("cb_play_wav", p, "wav");
			if (st > 0 && st >= s[1]) throw new PyError("ValueError", "cb_play_wav: start is beyond the end");
			this.wav = {
				at: now(),
				offset: st,
				len: s[1],
				loop: lp
			};
			this.o.host.sound({
				op: "wav",
				file: s[2],
				gain: g,
				loop: lp,
				offset: st
			});
			if (!bg && await this.sleep((s[1] - st) * 1e3)) throw new PyError("KeyboardInterrupt", "");
			return null;
		};
		h.cb_wav_seek = (sec) => {
			noGadget("cb_wav_seek");
			const t = num(sec, "sec");
			const w = this.wav;
			if (!w || !this.wavPlaying()) return false;
			let to = Math.max(0, t);
			if (w.loop) to %= w.len;
			else if (to >= w.len) {
				this.stopWav();
				return true;
			}
			this.wav = {
				...w,
				at: now(),
				offset: to
			};
			this.o.host.sound({
				op: "wav_seek",
				offset: to
			});
			return true;
		};
		h.cb_wav_pos = () => new PyFloat(this.wavPlaying() ? this.wavPos() : 0);
		h.cb_wav_len = () => new PyFloat(this.wavPlaying() ? this.wav.len : 0);
		h.cb_sound = async (id, path = null) => {
			const i = int(id, "id");
			if (i < 0 || i >= SOUND_SLOTS) throw new PyError("ValueError", `cb_sound: id must be 0-47`);
			if (path === null) {
				this.soundSlots.delete(i);
				return null;
			}
			const p = str(path);
			if (p === "") throw new PyError("ValueError", "cb_sound: path is empty");
			if (!p.startsWith("@")) {
				this.soundSlots.set(i, "sd");
				notice("cb_sound", "sd");
				return null;
			}
			const s = await builtinSound("cb_sound", p, "wav");
			this.soundSlots.set(i, s);
			this.o.host.sound({
				op: "prefetch",
				file: s[2]
			});
			return new PyFloat(s[1]);
		};
		h.cb_sound_play = (id, gain = 1, pan = 0, loop = false) => {
			const i = int(id, "id");
			if (i < 0 || i >= SOUND_SLOTS) throw new PyError("ValueError", `cb_sound_play: id must be 0-47`);
			const g = num(gain, "gain");
			if (!(g >= 0 && g <= GAIN_MAX)) throw new PyError("ValueError", "cb_sound_play: gain must be 0-1.6");
			const pn = num(pan, "pan");
			if (!(pn >= -1 && pn <= 1)) throw new PyError("ValueError", "cb_sound_play: pan must be -1.0 to 1.0");
			const s = this.soundSlots.get(i);
			if (s === "sd") {
				notice("cb_sound_play", "sd", "cb_sound");
				return 0;
			}
			if (!s) throw new PyError("ValueError", `cb_sound_play: sound ${i} is not loaded (cb_sound)`);
			const t = now();
			let v = this.voices.findIndex((x) => x === null || !x.loop && t >= x.end);
			if (v < 0) {
				let oldest = Infinity;
				this.voices.forEach((x, k) => {
					if (x && !x.loop && x.at < oldest) {
						oldest = x.at;
						v = k;
					}
				});
			}
			if (v < 0) v = 0;
			const lp = truthy(loop);
			this.voices[v] = {
				end: lp ? Infinity : t + s[1] * 1e3,
				loop: lp,
				at: t
			};
			this.o.host.sound({
				op: "voice",
				voice: v,
				file: s[2],
				gain: g,
				pan: pn,
				loop: lp
			});
			return v;
		};
		h.cb_sound_stop = (voice = null) => {
			if (voice === null) {
				this.voices.fill(null);
				this.o.host.sound({ op: "voice_stop" });
				return null;
			}
			const v = int(voice, "voice");
			if (v < 0 || v >= SOUND_VOICES) throw new PyError("ValueError", `cb_sound_stop: voice must be 0-5`);
			this.voices[v] = null;
			this.o.host.sound({
				op: "voice_stop",
				voice: v
			});
			return null;
		};
		h.cb_mic_level = () => {
			notice("cb_mic_level", "mic", "mic");
			return 0;
		};
		h.cb_mic_dir = () => {
			notice("cb_mic_dir", "mic", "mic");
			return null;
		};
		h.cb_mic_read = () => {
			notice("cb_mic_read", "mic", "mic");
			return 0;
		};
		h.cb_rec = (path, sec, gain = 0) => {
			str(path);
			const s = typeof sec === "number" ? sec : int(sec, "sec");
			if (!(s > 0 && s <= 20)) throw new PyError("ValueError", "cb_rec: sec must be 0-20");
			const g = int(gain, "gain");
			if (g !== 0 && g !== 16 && g !== 32 && g !== 64) throw new PyError("ValueError", "cb_rec: gain must be 16, 32, 64 or 0 (auto)");
			notice("cb_rec", "mic", "mic");
		};
		const spriteId = (v) => {
			const id = int(v);
			if (id < 0 || id >= 64) throw new PyError("ValueError", "sprite id must be 0-63");
			return id;
		};
		const sprite = (v) => {
			const id = spriteId(v);
			const s = this.sprites.get(id);
			if (!s) throw new PyError("ValueError", `sprite ${id} is not registered`);
			return s;
		};
		h.cb_sprite = (id, data) => {
			this.cost(CALL_COST_MS);
			const sid = spriteId(id);
			let frames = 0;
			try {
				const b = bytes(data);
				const sp = decodeCbs(b);
				this.sprites.set(sid, sp);
				frames = sp.frames.length;
				if (this.isAssetBytes(b)) this.flashSprites.add(sid);
				else this.flashSprites.delete(sid);
			} catch (e) {
				if (e instanceof PyError) throw e;
				throw new PyError("ValueError", e.message);
			}
			if (this.tilemap?.id === sid) this.tilemap = { ...this.tilemap };
			return frames;
		};
		h.cb_sprite_w = (id) => sprite(id).w;
		h.cb_sprite_h = (id) => sprite(id).h;
		h.cb_sprite_draw = (id, x, y, frame = 0, flags = 0) => {
			this.needFullscreen("cb_sprite_draw");
			const im = spriteImage(sprite(id), int(frame), int(flags));
			const dx = int(x) - this.camX, dy = int(y) - this.camY;
			this.drawCost(spriteDrawMs(visiblePx(dx, dy, im.w, im.h, this.fb.w, this.fb.h), this.flashSprites.has(spriteId(id))));
			this.fb.blit(im.img, im.w, im.h, dx, dy);
		};
		h.cb_sprite_rotate = (id, cx, cy, angle, scale = 1, frame = 0, flags = 0) => {
			this.needFullscreen("cb_sprite_rotate");
			const fl = int(flags);
			const base = spriteImage(sprite(id), int(frame), fl & 11);
			const sc = (typeof scale === "number" ? scale : 1) * (fl & 4 ? 2 : 1);
			const im = rotatedImage(base, typeof angle === "number" ? angle : 0, sc);
			this.drawCost(ROTATE_BASE_MS + base.w * base.h * sc * sc * ROTATE_PX_MS);
			this.fb.blit(im.img, im.w, im.h, int(cx) - this.camX - (im.w >> 1), int(cy) - this.camY - (im.h >> 1));
		};
		h.cb_sprite_hit = (id1, x1, y1, id2, x2, y2, f1 = 0, fl1 = 0, f2 = 0, fl2 = 0) => {
			this.cost(HIT_BASE_MS);
			const a = spriteImage(sprite(id1), int(f1), int(fl1));
			const b = spriteImage(sprite(id2), int(f2), int(fl2));
			const ax = int(x1), ay = int(y1), bx = int(x2), by = int(y2);
			const l = Math.max(ax, bx), t = Math.max(ay, by);
			const r = Math.min(ax + a.w, bx + b.w), bt = Math.min(ay + a.h, by + b.h);
			let seen = 0;
			for (let yy = t; yy < bt; yy++) for (let xx = l; xx < r; xx++) {
				seen++;
				if (a.img[(yy - ay) * a.w + (xx - ax)] !== -1 && b.img[(yy - by) * b.w + (xx - bx)] !== -1) {
					this.cost(seen * HIT_PX_MS);
					return true;
				}
			}
			this.cost(seen * HIT_PX_MS);
			return false;
		};
		h.cb_asset = async (name) => {
			const n = str(name);
			const packId = n.slice(0, Math.max(0, n.indexOf("/")));
			const pack = BUILTIN_ASSET_PACKS.find((p) => p.id === packId);
			if (!pack) throw new PyError("ValueError", "asset not found: " + n);
			let list = this.assetLists.get(packId);
			if (!list) {
				list = new Map((await BUILTIN_ASSET_LOADERS[packId]()).default.map((x) => [x.name, x]));
				this.assetLists.set(packId, list);
			}
			const a = list.get(n);
			if (!a) throw new PyError("ValueError", "asset not found: " + n);
			let data = this.assetPacks.get(pack.file);
			if (!data) {
				data = await this.o.host.loadAssetPack(pack.file);
				this.assetPacks.set(pack.file, data);
			}
			const out = data.subarray(a.off, a.off + a.len);
			this.assetBytes.add(out);
			return new ExternalBytes(out);
		};
		h.cb_tilemap = (id, data, a, b) => {
			this.cost(CALL_COST_MS);
			const sid = spriteId(id);
			if (typeof data === "string") {
				const tiles = /* @__PURE__ */ new Map();
				for (const kv of a ?? []) {
					const [k, v] = kv;
					tiles.set(String(k), Array.isArray(v) ? [int(v[0]), int(v[1])] : int(v));
				}
				const lines = data.split("\n");
				while (lines.length && !lines[0].trim()) lines.shift();
				while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
				const cols = Math.max(0, ...lines.map((l) => l.length));
				const rows = lines.length;
				if (!cols || !rows || cols > 255 || rows > 255) throw new PyError("ValueError", "map size must be 1-255");
				const top = new Uint8Array(cols * rows).fill(255);
				const under = new Uint8Array(cols * rows).fill(255);
				let two = false;
				lines.forEach((l, r) => {
					for (let c = 0; c < cols; c++) {
						const ch = l[c] ?? " ";
						const v = tiles.get(ch);
						if (v === void 0) {
							if (ch === " ") continue;
							throw new PyError("ValueError", `no tile for '${ch}'`);
						}
						if (Array.isArray(v)) {
							under[r * cols + c] = v[0];
							top[r * cols + c] = v[1];
							two = true;
						} else top[r * cols + c] = v;
					}
				});
				this.tilemap = {
					id: sid,
					cols,
					rows,
					layers: two ? [under, top] : [top]
				};
			} else {
				const d = bytes(data);
				const cols = int(a);
				const rows = int(b ?? 0);
				if (cols < 1 || cols > 255 || rows < 1 || rows > 255) throw new PyError("ValueError", "cols and rows must be 1-255");
				if (d.length === cols * rows * 2) this.tilemap = {
					id: sid,
					cols,
					rows,
					layers: [d.slice(cols * rows), d.slice(0, cols * rows)]
				};
				else if (d.length === cols * rows) this.tilemap = {
					id: sid,
					cols,
					rows,
					layers: [d.slice()]
				};
				else throw new PyError("ValueError", "map data size does not match cols x rows");
			}
		};
		const map = () => {
			const tm = this.tilemap;
			if (!tm) throw new PyError("RuntimeError", ja() ? "cb_tilemap でマップを登録してください" : "register a map with cb_tilemap first");
			return {
				tm,
				s: sprite(tm.id)
			};
		};
		h.cb_tilemap_draw = (sx = null, sy = null, x = null, y = null, w = null, hh = null) => {
			this.needFullscreen("cb_tilemap_draw");
			const fb = this.fb;
			if (w === null) w = fb.w;
			if (hh === null) hh = fb.h;
			const { tm, s } = map();
			const mw = tm.cols * s.w;
			const mh = tm.rows * s.h;
			const X = x === null ? 0 : int(x) - this.camX, Y = y === null ? 0 : int(y) - this.camY;
			const x1 = Math.min(fb.w, X + int(w)), y1 = Math.min(fb.h, Y + int(hh));
			const SX = ((sx === null ? this.camX : int(sx)) % mw + mw) % mw;
			const SY = ((sy === null ? this.camY : int(sy)) % mh + mh) % mh;
			const n = s.frames.length;
			const px = this.fb.px;
			const big = s.w > 16 || s.h > 16;
			let opaquePx = 0;
			let maskPx = 0;
			for (let yy = Math.max(0, Y); yy < y1; yy++) {
				const my = (SY + yy) % mh;
				const r = Math.floor(my / s.h);
				const ty = my % s.h;
				for (let xx = Math.max(0, X); xx < x1; xx++) {
					const mx = (SX + xx) % mw;
					const c = Math.floor(mx / s.w);
					const tx = mx % s.w;
					for (const layer of tm.layers) {
						const v = layer[r * tm.cols + c];
						if (v === 255) continue;
						const f = s.frames[v % n];
						if (!big && frameOpaque(f)) opaquePx++;
						else maskPx++;
						const p = f[ty * s.w + tx];
						if (p !== -1) px[fb.index(xx, yy)] = p;
					}
				}
			}
			this.fb.dirty = true;
			const dw = Math.max(0, x1 - Math.max(0, X)), dh = Math.max(0, y1 - Math.max(0, Y));
			const ox = (SX + Math.max(0, X)) % mw % s.w, oy = (SY + Math.max(0, Y)) % mh % s.h;
			const segs = dw && dh ? Math.ceil((ox + dw) / s.w) * Math.ceil((oy + dh) / s.h) : 0;
			this.drawCost(DRAW_COST_MS + tilemapMs(segs, opaquePx, maskPx));
		};
		const tileAt = (x, y) => {
			const { tm, s } = map();
			const c = Math.floor(x / s.w);
			const r = Math.floor(y / s.h);
			if (x < 0 || y < 0 || c >= tm.cols || r >= tm.rows) return -1;
			const top = tm.layers[tm.layers.length - 1][r * tm.cols + c];
			if (top === 255 && tm.layers.length === 2) return tm.layers[0][r * tm.cols + c] === 255 ? 255 : tm.layers[0][r * tm.cols + c];
			return top;
		};
		h.cb_tile = (x, y) => tileAt(int(x), int(y));
		h.cb_tile_set = (x, y, v) => {
			const { tm, s } = map();
			const n = int(v);
			if (n < 0 || n > 255) throw new PyError("ValueError", "tile number must be 0-255");
			const X = int(x), Y = int(y);
			const c = Math.floor(X / s.w);
			const r = Math.floor(Y / s.h);
			if (X < 0 || Y < 0 || c >= tm.cols || r >= tm.rows) return false;
			this.cost(CALL_COST_MS);
			tm.layers[tm.layers.length - 1][r * tm.cols + c] = n;
			return true;
		};
		h.cb_tile_hit = (x, y, w, hh, walls = []) => {
			const { s } = map();
			const X = int(x), Y = int(y), Wd = int(w), Hd = int(hh);
			if (Wd <= 0 || Hd <= 0) return false;
			const set = new Set((walls ?? []).map((v) => int(v)));
			for (let yy = Math.floor(Y / s.h) * s.h; yy < Y + Hd; yy += s.h) for (let xx = Math.floor(X / s.w) * s.w; xx < X + Wd; xx += s.w) {
				const t = tileAt(xx, yy);
				if (t === -1 || set.has(t)) return true;
			}
			return false;
		};
		h.cb_get_voltage = (ch) => int(ch) === 1 ? 5 : 3.3;
		h.cb_get_current = (ch) => Math.round(int(ch) === 1 ? this.current5v() : 0);
		const netFail = (name, key = name) => {
			notice(name, "net", key);
			return NET_ERROR;
		};
		h.cb_http_get = () => netFail("cb_http_get");
		h.cb_http_post = () => netFail("cb_http_post");
		h.cb_http_server = () => netFail("cb_http_server");
		h.cb_dashboard_put = () => {
			notice("cb_dashboard_put", "net");
			return false;
		};
		h.cb_qr_dialog = () => notice("cb_qr_dialog", "net");
		h.cb_http_event = () => {
			notice("cb_http_event", "net", "cb_http_server");
			return -1;
		};
		h.cb_http_text = () => notice("cb_http_text", "net", "cb_http_server");
		h.cb_http_status = () => notice("cb_http_status", "net", "cb_http_server");
		h.cb_http_server_stop = () => void 0;
		for (const n of [
			"cb_wifi_pause",
			"cb_wifi_resume",
			"cb_wifi_sleep",
			"cb_wifi_wakeup",
			"cb_reset_vm"
		]) h[n] = () => void 0;
		h.cb_wifi_pause = () => noGadget("cb_wifi_pause");
		h.pin_check = (p) => {
			const pin = int(p);
			if (isAllowedUserPin(pin)) return;
			throw new PyError("ValueError", ja() ? `セキュリティエラー: GP${pin} は ${reservedPinName(pin)} です！ ${ALLOWED_PINS_JA}` : `Security Blocked: GP${pin} is ${reservedPinName(pin)}! ${ALLOWED_PINS_EN}`);
		};
		h.pin_read = (p, pull) => {
			const pin = int(p);
			const pl = int(pull);
			if (this.pinIn.get(pin) !== pl) {
				this.pinIn.set(pin, pl);
				this.partsDirty = true;
			}
			const pressed = this.pinPressed.has(pin);
			return pl === 1 ? pressed ? 0 : 1 : pressed ? 1 : 0;
		};
		h.pin_write = (p, v) => {
			this.pinOut.set(int(p), int(v));
			this.partsDirty = true;
		};
		h.pwm = (p, f, d) => {
			const pin = int(p);
			const duty = int(d);
			if (duty < 0) this.pwm.delete(pin);
			else this.pwm.set(pin, {
				freq: int(f),
				duty
			});
			this.partsDirty = true;
		};
		h.adc = (p) => {
			const pin = int(p);
			if (pin !== 4 && !this.adcPins.has(pin)) {
				this.adcPins.add(pin);
				this.partsDirty = true;
			}
			return this.adcValues.get(pin) ?? (pin === 4 ? ADC_TEMP : 32768);
		};
		h.np_init = (p, n, bpp) => {
			this.strips.set(int(p), {
				n: int(n),
				bpp: int(bpp),
				rgb: new Array(int(n)).fill(0)
			});
			this.partsDirty = true;
		};
		h.np_write = (p, buf) => {
			const s = this.strips.get(int(p));
			if (!s) return;
			const b = bytes(buf);
			for (let i = 0; i < s.n; i++) {
				const o = i * s.bpp;
				s.rgb[i] = b[o + 1] << 16 | b[o] << 8 | b[o + 2];
			}
			this.cost(CALL_COST_MS + s.n * s.bpp * 8 * 1.25 / 1e3);
			this.partsDirty = true;
		};
	}
};
function now() {
	return performance.now();
}
/** 通信の結果 (実機で失敗したときと同じく "Error: " で始める) */
var NET_ERROR = "Error: No network in the cb-1 Simulator";
var NOTICE_JA = {
	bus: "何もせずに続けます。読んだ値はすべて 0 になります",
	uart: "何もせずに続けます。受け取るデータはありません",
	timer: "何もせずに続けます。タイマーの関数は呼ばれません",
	irq: "何もせずに続けます。割り込みの関数は呼ばれません。部品の欄のボタンの値は value() で読めます",
	pulse: "何もせずに続けます。パルスは来なかったこと (-2) になります",
	net: "通信せずに、実機で通信に失敗したときと同じ値 (\"Error: ...\" の文字・False など) を返して続けます",
	sd: "SD の WAV は鳴らせないので、何もせずに続けます。内蔵の効果音 (\"@sfx/…\") は鳴ります",
	midi: "SD の .mid は鳴らせないので、何もせずに続けます。内蔵の BGM (\"@bgm/…\") は鳴ります。SD の .mid の音はツールの「サウンドツール > MIDI 試聴」で確かめられます",
	mic: "マイクがないので、静かなときの値 (大きさは 0、向きは None、読んだ数は 0) を返して続けます。cb_rec は WAV を作りません"
};
var NOTICE_EN = {
	bus: "continuing without doing anything. Every value read is 0",
	uart: "continuing without doing anything. No data is received",
	timer: "continuing without doing anything. The timer callback is never called",
	irq: "continuing without doing anything. The interrupt handler is never called. Read the button in the parts panel with value()",
	pulse: "continuing without doing anything. No pulse arrives (-2)",
	net: "continuing without network access, returning the same value as a failed request on the device (\"Error: ...\", False, etc.)",
	sd: "WAV files on the SD card cannot play here, so it continues without doing anything. Built-in sounds (\"@sfx/...\") do play",
	midi: ".mid files on the SD card cannot play here, so it continues without doing anything. Built-in BGM (\"@bgm/...\") does play. Listen to your .mid in Sound tools > MIDI player",
	mic: "there is no microphone, so it returns the values for silence (level 0, direction None, 0 samples read) and continues. cb_rec does not make a WAV"
};
function noticeText(name, kind, lang) {
	return lang === "ja" ? `⚠ ${name} は cb-1 シミュレータでは動きません。実機で確認してください (${NOTICE_JA[kind] ?? NOTICE_JA.bus})\n` : `⚠ ${name} does not work in the cb-1 Simulator. Check it on the device (${NOTICE_EN[kind] ?? NOTICE_EN.bus})\n`;
}
function sleepMs(ms) {
	return new Promise((r) => setTimeout(r, ms));
}
/** import する .py の 1KB あたりの読む分 (コンパイルの分は compileMs で足す) */
var IMPORT_PY_KB_MS = 1.5;
/** import する .mpy の 1KB あたり (SD から読む + 読み込む。コンパイルしない) */
var IMPORT_MPY_KB_MS = 5.3;
/** ソースのコンパイルの 1KB あたり (1 次の項) */
var COMPILE_KB_MS = 52.4;
/** ソースのコンパイルの KB の 2 乗あたり (大きいほど重くなる分) */
var COMPILE_KB2_MS = .84;
/** 実機で bytes バイトの .py のソースをコンパイルする時間 (ms)。エディタで開いた main.py・import・compile() / exec() / eval() */
function compileMs(bytes) {
	const kb = bytes / 1024;
	return COMPILE_KB_MS * kb + COMPILE_KB2_MS * kb * kb;
}
/** import と open() に実機の SD の重さを足す Python (__main__ に名前を残さない)。
*  実機のフラッシュの py_modules (free) と、ファイルのないモジュール (組み込み) は足さない */
function fileCostPrelude(free) {
	const n = (v) => String(v);
	return [
		"def __cb_file_cost(cost, free):",
		"    import builtins, os, sys",
		"    imp0 = builtins.__import__",
		"    open0 = builtins.open",
		"    def size(p):",
		"        try:",
		"            return os.stat(p)[6]",
		"        except OSError:",
		"            return 0",
		"    def comp(n):",
		`        kb = n / 1024`,
		`        return ${n(COMPILE_KB_MS)} * kb + ${n(COMPILE_KB2_MS)} * kb * kb`,
		"    def sd_paths():",
		"        return [d for d in sys.path if d != '.frozen']",
		"    def imp(name, *a):",
		"        top = name.split('.')[0]",
		"        lv = a[3] if len(a) > 3 else 0",
		"        if lv or top in sys.modules or top in free:",
		"            return imp0(name, *a)",
		"        try:",
		"            m = imp0(name, *a)",
		"        except ImportError:",
		`            cost(len(sd_paths()) * ${n(110)})`,
		"            raise",
		"        f = getattr(sys.modules.get(top), \"__file__\", None)",
		"        if f:",
		"            if f.endswith('/__init__.py') or f.endswith('/__init__.mpy'):",
		"                d = f[:f.rfind('/')]",
		"            else:",
		"                d = f",
		"            i = d.rfind('/')",
		"            d = d[:i] if i >= 0 else ''",
		"            cwd = os.getcwd()",
		"            k = 0",
		"            for p in sd_paths():",
		"                if p == d or (p == '' and d == cwd):",
		"                    break",
		"                k += 1",
		"            b = size(f)",
		"            if f.endswith('.mpy'):",
		`                c = b / 1024 * ${n(IMPORT_MPY_KB_MS)}`,
		"            else:",
		`                c = b / 1024 * ${n(IMPORT_PY_KB_MS)} + comp(b)`,
		`            cost(k * ${n(110)} + ${n(193)} + c)`,
		"        return m",
		"    def open(p, mode='r', *a, **k):",
		"        try:",
		"            fo = open0(p, mode, *a, **k)",
		"        except OSError:",
		`            cost(${n(55)})`,
		"            raise",
		`        c = ${n(55)}`,
		"        if 'r' in mode and '+' not in mode:",
		`            c += size(p) / 1024 * ${n(8)}`,
		"        cost(c)",
		"        return fo",
		"    def src_cost(src):",
		"        if isinstance(src, str):",
		"            cost(comp(len(src.encode())))",
		"        elif isinstance(src, (bytes, bytearray)):",
		"            cost(comp(len(src)))",
		"    comp0 = builtins.compile",
		"    exec0 = builtins.exec",
		"    eval0 = builtins.eval",
		"    def compile(src, *a, **k):",
		"        src_cost(src)",
		"        return comp0(src, *a, **k)",
		"    def exec(src, *a):",
		"        src_cost(src)",
		"        return exec0(src, *a)",
		"    def eval(src, *a):",
		"        src_cost(src)",
		"        return eval0(src, *a)",
		"    builtins.compile = compile",
		"    builtins.exec = exec",
		"    builtins.eval = eval",
		"    builtins.__import__ = imp",
		"    builtins.open = open",
		"import _cb",
		`__cb_file_cost(_cb.fn('_cb_cost', 0), ${JSON.stringify(free)})`,
		"del _cb",
		"del __cb_file_cost",
		""
	].join("\n");
}
/** 今いるフォルダと import の探す順を実機 (micropython_bridge.cpp の setupSysPathOnCore1) にそろえる Python (__main__ に名前を残さない) */
function runDirPrelude(runDir) {
	return [
		"def __cb_run_dir(d):",
		"    import os, sys",
		"    os.chdir(d)",
		"    rest = [p for p in sys.path if p not in ('', '/lib')]",
		"    sys.path[:] = [''] + ([d + '/lib'] if d != '/' else []) + ['/lib'] + rest",
		`__cb_run_dir(${JSON.stringify(runDir)})`,
		"del __cb_run_dir",
		""
	].join("\n");
}
//#endregion
//#region src/sandbox/sim/virtualRun.ts
/** 撮るときの日時: localtime() が 2026-11-10 12:00 になる値 (Sandbox の localtime は UTC のまま返すので、UTC で 12:00 にする) */
var FIXED_EPOCH_MS = Date.UTC(2026, 10, 10, 12, 0, 0);
/** Node の setImmediate (DOM の型には無いので取り出す)。setTimeout(0) より速く次へ回せる */
var immediate = () => new Promise((r) => globalThis.setImmediate(r));
/** 台本の auto が呼ばれる関数 (呼ぶ前に auto を動かす)。描くたび・入力を読むたびに台本が進む */
var AUTO_HOOKED = [
	"cb_flip",
	"cb_key_down",
	"cb_get_key",
	"cb_touch",
	"cb_touch_x",
	"cb_touch_y",
	"cb_touch_event",
	"cb_fill_rect",
	"cb_cls"
];
/** 台本の前に動かす Python (乱数の種・cb_screen(0) の前に撮る・台本の prelude・auto の包み) */
function scenePrelude(scene, functions) {
	const lines = [
		"import _cb as _sc_cb",
		"import random",
		`random.seed(${scene.seed ?? 1})`,
		"del random",
		"def _sc_screen(f):",
		"  def cb_screen(mode=1, color=0, rotate=0):",
		"    if mode == 0:",
		"      _sc_cb.call('sc_take', 'screen0')",
		"    return f(mode, color, rotate)",
		"  return cb_screen",
		"cb_screen = _sc_screen(cb_screen)",
		"del _sc_screen"
	];
	if (scene.prelude) lines.push(scene.prelude.trim());
	if (scene.auto) {
		lines.push(scene.auto.trim());
		lines.push("def _sc_wrap(f):", "  def w(*a):", "    _sc_auto()", "    return f(*a)", "  return w");
		for (const name of AUTO_HOOKED) if (functions.includes(name)) lines.push(`${name} = _sc_wrap(${name})`);
	}
	return lines.join("\n") + "\n";
}
/**
* cb_frame() を包んで回数を数える Python (sim だけ。撮影には入れない)。cb_frame の待ちの前に sc_frame_pre を呼ぶので、
* frame の時刻のキーは、その cb_frame が返すフレームの押した瞬間 (cb_key_pressed) に入る。
* 30 フレームごとにヒープの空き (ゴミも使用中として数える) を、300 フレームごとに gc.collect() の後の空き (生きている物だけ) を見る
*/
var FRAME_HOOK_PRELUDE = [
	"import gc as _sc_gc",
	"def _sc_frame(f):",
	"  def cb_frame(fps=30):",
	"    n = _sc_cb.call('sc_frame_pre')",
	"    if n % 300 == 0:",
	"      _sc_cb.call('sc_mute', 1)",
	"      _sc_gc.collect()",
	"      _sc_cb.call('sc_heap', _sc_gc.mem_free(), 1)",
	"      _sc_cb.call('sc_mute', 0)",
	"    elif n % 30 == 1:",
	"      _sc_cb.call('sc_heap', _sc_gc.mem_free(), 0)",
	"    return f(fps)",
	"  return cb_frame",
	"cb_frame = _sc_frame(cb_frame)",
	"del _sc_frame",
	""
].join("\n");
/** 時間 t の値 (定数・[ms, 値] の並び・関数) */
function valueAt(v, t) {
	if (typeof v === "number") return v;
	if (typeof v === "function") return v(t);
	let cur = v[0]?.[1] ?? 32768;
	for (const [ms, val] of v) if (t >= ms) cur = val;
	return cur;
}
function touchAt(scene, t) {
	for (const seg of scene.touch ?? []) {
		const [t0, t1] = seg;
		if (t < t0 || t >= t1) continue;
		if (seg.length === 4) return {
			x: seg[2],
			y: seg[3]
		};
		const k = (t - t0) / (t1 - t0);
		return {
			x: Math.round(seg[2] + (seg[4] - seg[2]) * k),
			y: Math.round(seg[3] + (seg[5] - seg[3]) * k)
		};
	}
	return null;
}
/** scene.keys / scene.down (ms) を Timeline にする */
function sceneTimeline(scene) {
	return {
		keys: (scene.keys ?? []).toSorted((a, b) => a[0] - b[0]).map(([ms, ch]) => ({
			at: { ms },
			ch
		})),
		down: (scene.down ?? []).map(([t0, t1, ch]) => ({
			from: { ms: t0 },
			to: { ms: t1 },
			ch
		}))
	};
}
var VirtualRun = class {
	/** 仮想の時計 (ms) */
	clock = 0;
	/** cb_frame() の何回目に入ったか (FRAME_HOOK_PRELUDE があるときだけ数える) */
	frame = 0;
	engine;
	o;
	env;
	tl;
	fired;
	autoTouch = null;
	autoDown = /* @__PURE__ */ new Set();
	downNow = /* @__PURE__ */ new Set();
	touchNow = null;
	typed = false;
	/** kill() で run() を待つのをやめる */
	killed = null;
	killedPromise = new Promise((r) => {
		this.killed = () => r(2);
	});
	constructor(env, o) {
		this.env = env;
		this.o = o;
		this.tl = o.timeline ?? sceneTimeline(o.scene);
		this.fired = this.tl.keys.map(() => false);
		const scene = o.scene;
		this.engine = new SandboxEngine({
			font: env.font,
			loadMicroPython: env.loadMicroPython,
			functions: env.functions,
			lang: "ja",
			speed: "device",
			saveJson: o.saveJson,
			profile: o.profile,
			host: {
				stdout: (s) => o.stdout?.(s),
				stderr: (s) => o.stderr?.(s),
				present: () => {},
				sound: (ev) => o.sound?.(ev, this),
				parts: () => {},
				inputBar: (state) => {
					if (!state || this.typed) return;
					this.typed = true;
					this.clock += scene.inputMs ?? 1500;
					setTimeout(() => {
						for (const ch of scene.input ?? "") this.engine.keyPress(ch);
						this.engine.keyPress("\r");
					}, 0);
				},
				loadAssetPack: env.loadAssetPack,
				yieldTask: immediate,
				sleep: async (ms) => {
					this.clock += Math.max(0, ms);
					this.drive();
					await immediate();
				},
				...o.notice ? { notice: o.notice } : {},
				...o.saveChanged ? { saveChanged: o.saveChanged } : {}
			},
			extraHandlers: {
				sc_take: (src) => o.onTake?.(this, src === "screen0" ? "screen0" : "auto"),
				sc_clock: () => Math.floor(this.clock),
				sc_down: (k) => {
					this.autoDown = new Set(typeof k === "string" && k ? [...k] : []);
				},
				sc_touch: (x, y) => {
					this.autoTouch = typeof x === "number" && x >= 0 && typeof y === "number" ? {
						x,
						y
					} : null;
				},
				sc_adc: (pin, v) => this.engine.setAdc(Number(pin), Number(v)),
				sc_mute: (on) => {
					if (this.engine.prof) this.engine.prof.muted = !!on;
				},
				sc_has_color: (x, y, w, h, c) => {
					const px = this.engine.shownPixels();
					for (let yy = Number(y); yy < Number(y) + Number(h) && yy < 320; yy++) for (let xx = Number(x); xx < Number(x) + Number(w) && xx < 480; xx++) if (px[yy * 480 + xx] === c) return true;
					return false;
				},
				...o.extraHandlers?.(this) ?? {}
			}
		});
	}
	/**
	* 止めても終わらないプログラムを打ち切る: エンジンを凍らせ (Python は次に JS へ戻った所で止まったまま)、
	* run() は 2 (止めた) で返る。凍ったエンジンは使い捨て
	*/
	kill() {
		this.engine.freeze();
		this.killed?.();
	}
	/** 時刻に届いたか */
	reached(w) {
		return "ms" in w ? this.clock >= w.ms : this.frame >= w.frame;
	}
	/** 時計 (かフレーム) が進んだら台本を当てはめる (キー・押しているキー・指・ボリューム) */
	drive() {
		const e = this.engine;
		const scene = this.o.scene;
		this.tl.keys.forEach((k, i) => {
			if (!this.fired[i] && this.reached(k.at)) {
				this.fired[i] = true;
				e.keyPress(k.ch);
			}
		});
		const down = new Set(this.autoDown);
		for (const d of this.tl.down) if (this.reached(d.from) && !this.reached(d.to)) down.add(d.ch);
		for (const k of this.downNow) if (!down.has(k)) e.keyState(k, false);
		for (const k of down) if (!this.downNow.has(k)) e.keyState(k, true);
		this.downNow = down;
		const p = this.autoTouch ?? touchAt(scene, this.clock);
		const t = this.touchNow;
		if (p === null !== (t === null) || p && t && (p.x !== t.x || p.y !== t.y)) {
			e.setTouch(p);
			this.touchNow = p;
		}
		for (const [pin, v] of Object.entries(scene.adc ?? {})) e.setAdc(Number(pin), valueAt(v, this.clock));
		this.o.afterDrive?.(this);
	}
	/**
	* code を動かす (0 = 終わった / 1 = 例外 / 2 = 止めた)。読み込みから動かし終わるまで performance.now・Date.now を仮想の時計にする。
	* wasm の time.ticks_ms() は「Date.now() - 読み込んだときの Date.now()」なので、読み込み (init) も仮想の時計の中でする
	* (外ですると ticks_ms() の値が動かすたびに変わり、それを乱数の種にするゲームが毎回違う動きになる)。ticks_ms() は 0 から進む
	*/
	async run(code) {
		const engine = this.engine;
		const prelude = scenePrelude(this.o.scene, Object.keys(this.env.functions)) + (this.o.extraPrelude ?? "");
		const perf = globalThis.performance;
		const realNow = perf.now;
		this.clock = -Math.round(compileMs(new TextEncoder().encode(code).length));
		const realDateNow = Date.now;
		perf.now = () => this.clock;
		Date.now = () => FIXED_EPOCH_MS + Math.floor(this.clock);
		try {
			await engine.init();
			for (const [path, data] of Object.entries(this.env.files)) engine.writeFile(path, data);
			return await Promise.race([engine.run(code, prelude, this.o.runDir ?? "/"), this.killedPromise]);
		} finally {
			perf.now = realNow;
			Date.now = realDateNow;
		}
	}
};
//#endregion
//#region src/sandbox/sim/simulate.ts
/** auto から使える道具 (sim だけ。撮影の台本は _sc_cb.call を直接使う) */
var SIM_HELPERS_PRELUDE = [
	"def sim_down(*keys):",
	"  _sc_cb.call('sc_down', ''.join(keys))",
	"def sim_touch(x=-1, y=-1):",
	"  _sc_cb.call('sc_touch', x, y)",
	"def sim_shot(label=''):",
	"  _sc_cb.call('sc_shot', str(label))",
	"def sim_log(*a):",
	"  _sc_cb.call('sc_log', ' '.join([str(x) for x in a]))",
	"def sim_stop():",
	"  _sc_cb.call('sc_stop')",
	"def sim_clock():",
	"  return _sc_cb.call('sc_clock')",
	"def sim_frame():",
	"  return _sc_cb.call('sc_frame')",
	""
].join("\n");
var MAX_SHOTS = 60;
var MAX_SOUNDS = 300;
/** 止めた後、後片付け (finally) を待つ長さ。過ぎても終わらなければ打ち切る (except: で止めるのを受け止めて回り続けるプログラム) */
var STOP_GRACE_MS = 2e3;
var STOP_GRACE_WALL_MS = 3e3;
var KILLED_NOTICE = "⚠ 止めた後もプログラムが終わらなかったので、打ち切った。except: (や except BaseException:) で、止めるときの KeyboardInterrupt まで受け止めて回り続けていないかを見る (例外は except Exception: で受ける)。";
var MAX_LOGS = 500;
var MAX_TEXT = 65536;
function soundWhat(ev) {
	switch (ev.op) {
		case "play": return (ev.mml ?? "").slice(0, 60);
		case "tone": return `${ev.freq}Hz ${ev.ms ?? ""}ms`.trim();
		case "sweep": return `${ev.freq}→${ev.endFreq}Hz ${ev.ms}ms`;
		case "sfx": return ev.name ?? "";
		case "note": return `ch${ev.ch} note${ev.note} vel${ev.vel}`;
		case "prog": return `ch${ev.ch} prog${ev.prog}`;
		case "wav":
		case "midi_file": return `${ev.file ?? ""}${ev.loop ? " loop" : ""}`;
		case "voice": return `#${ev.voice} ${ev.file ?? ""}${ev.loop ? " loop" : ""}`;
		case "voice_stop": return ev.voice === void 0 ? "all" : `#${ev.voice}`;
		case "wav_seek": return `${ev.offset}s`;
		default: return "";
	}
}
function tail(s) {
	return s.length > MAX_TEXT ? "…(前を省略)…\n" + s.slice(-65536) : s;
}
function parseSimError(err, code) {
	if (!err.includes("Traceback")) {
		const m = /行 (\d+)/.exec(err);
		return {
			message: err.trim(),
			line: m ? Number(m[1]) : null,
			where: null,
			source: "program",
			hint: null,
			traceback: err.trim()
		};
	}
	const tb = parseTraceback(err);
	const frames = [...err.matchAll(/File "([^"]+)", line (\d+)(?:, in (\S+))?/g)];
	const k = frames.findIndex((f) => f[3] === "_sc_auto");
	const caller = k >= 0 ? frames.slice(0, k).filter((f) => f[1] === "main.py" && f[3] !== "w").pop() : void 0;
	const last = k >= 0 ? frames[k] : frames[frames.length - 1];
	return {
		message: tb.last ?? err.trim(),
		line: k >= 0 ? caller ? Number(caller[2]) : null : tb.line,
		where: last ? k >= 0 ? "auto" : `${last[1]}, line ${last[2]}` : null,
		source: k >= 0 ? "auto" : "program",
		hint: tb.last && k < 0 ? findErrorHint(tb.last, tb.line ?? 0, code, "ja") : null,
		traceback: tail(err.trim())
	};
}
async function simulate(o) {
	const { plan } = o;
	const realNow = globalThis.performance.now.bind(globalThis.performance);
	const started = realNow();
	let stdout = "";
	let err = "";
	const notices = [];
	const sounds = [];
	let soundsDropped = 0;
	const logs = [];
	const shots = [];
	let minFree = null;
	let minFreeGc = null;
	const soundCounts = {};
	let saveJson = null;
	let stopReason = null;
	const pendingShots = plan.shots.map((s) => ({
		...s,
		done: false
	}));
	const usedLabels = /* @__PURE__ */ new Set();
	const takeShot = (v, label) => {
		if (shots.length >= MAX_SHOTS) return;
		let name = label.replace(/[^A-Za-z0-9_-]/g, "_") || `${Math.round(v.clock)}ms`;
		for (let i = 2; usedLabels.has(name); i++) name = `${label}_${i}`.replace(/[^A-Za-z0-9_-]/g, "_");
		usedLabels.add(name);
		const rgba = /* @__PURE__ */ new Uint8ClampedArray(614400);
		pixelsToRGBA(v.engine.shownPixels(), rgba);
		shots.push({
			label: name,
			ms: Math.round(v.clock),
			frame: v.frame,
			rgba
		});
	};
	let stoppedAt = 0;
	let stoppedFrame = 0;
	let killed = false;
	let graceTimer;
	const kill = (v) => {
		if (killed) return;
		killed = true;
		notices.push(KILLED_NOTICE);
		v.kill();
	};
	const stop = (v, reason) => {
		if (stopReason) return;
		stopReason = reason;
		stoppedAt = v.clock;
		stoppedFrame = v.frame;
		takeShot(v, "end");
		v.engine.stop();
		graceTimer = setTimeout(() => kill(v), STOP_GRACE_WALL_MS);
	};
	const check = (v) => {
		if (stopReason) {
			if (v.clock - stoppedAt > STOP_GRACE_MS) kill(v);
			return;
		}
		for (const s of pendingShots) {
			if (s.done) continue;
			if ("ms" in s.at ? v.clock >= s.at.ms : v.frame > s.at.frame) {
				s.done = true;
				takeShot(v, s.label);
			}
		}
		if (plan.until !== null && v.clock >= plan.until) stop(v, "until");
		else if (plan.frames !== null && v.frame > plan.frames) stop(v, "frames");
	};
	const v = new VirtualRun(o.env, {
		scene: plan.scene,
		timeline: plan.timeline,
		extraPrelude: FRAME_HOOK_PRELUDE + SIM_HELPERS_PRELUDE,
		profile: true,
		runDir: o.runDir,
		saveJson: o.saveJson,
		stdout: (s) => {
			stdout += s;
		},
		stderr: (s) => {
			err += s;
		},
		notice: (s) => {
			notices.push(s.trim());
		},
		saveChanged: (json) => {
			saveJson = json;
		},
		sound: (ev, v) => {
			if (ev.op === "prefetch" || stopReason) return;
			const what = soundWhat(ev);
			const key = what ? `${ev.op} ${what}` : ev.op;
			soundCounts[key] = (soundCounts[key] ?? 0) + 1;
			if (sounds.length >= MAX_SOUNDS) {
				soundsDropped++;
				return;
			}
			sounds.push({
				ms: Math.round(v.clock),
				frame: v.frame,
				op: ev.op,
				what
			});
		},
		afterDrive: check,
		onTake: (v, source) => {
			if (stopReason) return;
			if (source === "screen0") takeShot(v, `screen0_${Math.round(v.clock)}ms`);
			else {
				takeShot(v, `take_${Math.round(v.clock)}ms`);
				stop(v, "sc_take");
			}
		},
		extraHandlers: (v) => ({
			sc_frame_pre: () => {
				v.frame++;
				v.drive();
				return v.frame;
			},
			sc_frame: () => v.frame,
			sc_heap: (free, afterGc) => {
				const n = Number(free);
				if (minFree === null || n < minFree) minFree = n;
				if (afterGc && (minFreeGc === null || n < minFreeGc)) minFreeGc = n;
			},
			sc_shot: (label) => takeShot(v, typeof label === "string" && label ? label : `${Math.round(v.clock)}ms`),
			sc_log: (text) => {
				if (logs.length < MAX_LOGS) logs.push({
					ms: Math.round(v.clock),
					frame: v.frame,
					text: String(text)
				});
			},
			sc_stop: () => stop(v, "sim_stop")
		})
	});
	const wall = setTimeout(() => stopReason ? kill(v) : stop(v, "wall"), o.wallMs ?? 12e4);
	let rc;
	try {
		rc = await v.run(o.code);
	} finally {
		clearTimeout(wall);
		clearTimeout(graceTimer);
	}
	if (!usedLabels.has("end")) takeShot(v, "end");
	return {
		status: rc === 0 ? "done" : rc === 1 ? "error" : stopReason === "sim_stop" || stopReason === "sc_take" ? "stopped" : "timeout",
		stopReason,
		error: rc === 1 ? parseSimError(err, o.code) : null,
		stdout: tail(stdout),
		notices,
		sounds,
		soundsDropped,
		soundCounts,
		logs,
		frames: killed ? stoppedFrame : v.frame,
		ms: Math.round(killed ? stoppedAt : v.clock),
		heap: {
			totalKb: DEVICE_HEAP_KB,
			minFreeKb: minFree === null ? null : Math.round(minFree / 1024),
			minFreeAfterGcKb: minFreeGc === null ? null : Math.round(minFreeGc / 1024)
		},
		perf: v.engine.prof?.report() ?? null,
		shots,
		missedShots: pendingShots.filter((s) => !s.done).map((s) => s.label),
		saveJson,
		wallMs: Math.round(realNow() - started)
	};
}
//#endregion
//#region src/sandbox/sim/script.ts
var KEY_NAMES = Object.keys(STR_CONSTANTS);
var ScriptError = class extends Error {};
function keyChar(name, where) {
	if (typeof name === "string" && name in STR_CONSTANTS) return STR_CONSTANTS[name];
	throw new ScriptError(`${where}: キーは定数の名前で書く (${KEY_NAMES.join(" / ")})。文字 ('z' など) は書かない: ${JSON.stringify(name)}`);
}
function keyList(v, where) {
	return (Array.isArray(v) ? v : typeof v === "string" ? v.split("+").map((s) => s.trim()) : [v]).map((k) => keyChar(k, where));
}
function num(v, where) {
	if (typeof v !== "number" || !Number.isFinite(v) || v < 0) throw new ScriptError(`${where}: 0 以上の数を書く: ${JSON.stringify(v)}`);
	return v;
}
function when(v, where) {
	if (typeof v === "number") return { ms: num(v, where) };
	if (v && typeof v === "object") {
		const o = v;
		if ("frame" in o) return { frame: Math.floor(num(o.frame, where + ".frame")) };
		if ("ms" in o) return { ms: num(o.ms, where + ".ms") };
	}
	throw new ScriptError(`${where}: 時刻は ms の数か {"ms": n} か {"frame": n} で書く: ${JSON.stringify(v)}`);
}
var label = (w) => "ms" in w ? `${Math.round(w.ms)}ms` : `f${w.frame}`;
/** 台本の JSON を読む (間違いは ScriptError) */
function planScript(src) {
	if (src === null || src === void 0) src = {};
	if (typeof src !== "object" || Array.isArray(src)) throw new ScriptError("台本は JSON のオブジェクトで書く");
	const s = src;
	const known = /* @__PURE__ */ new Set([
		"seed",
		"until",
		"frames",
		"shots",
		"events",
		"keys",
		"down",
		"touch",
		"adc",
		"input",
		"inputMs",
		"auto",
		"prelude",
		"at",
		"note",
		"comment"
	]);
	for (const k of Object.keys(s)) if (!known.has(k)) throw new ScriptError(`台本に知らない項目がある: ${k}`);
	const timeline = {
		keys: [],
		down: []
	};
	const shots = [];
	const hold = (from, to, ch) => {
		timeline.keys.push({
			at: from,
			ch
		});
		timeline.down.push({
			from,
			to,
			ch
		});
	};
	const tap = (at) => "ms" in at ? { ms: at.ms + 100 } : { frame: at.frame + 1 };
	(s.keys ?? []).forEach(([ms, name], i) => {
		const at = { ms: num(ms, `keys[${i}]`) };
		hold(at, tap(at), keyChar(name, `keys[${i}]`));
	});
	(s.down ?? []).forEach(([t0, t1, name], i) => {
		for (const ch of keyList(name, `down[${i}]`)) hold({ ms: num(t0, `down[${i}]`) }, { ms: num(t1, `down[${i}]`) }, ch);
	});
	(s.events ?? []).forEach((ev, i) => {
		const where = `events[${i}]`;
		const at = when(ev, where);
		let any = false;
		if (ev.key !== void 0) {
			any = true;
			for (const ch of keyList(ev.key, where + ".key")) hold(at, tap(at), ch);
		}
		if (ev.down !== void 0) {
			any = true;
			let to;
			if (ev.len_ms !== void 0) {
				const base = "ms" in at ? at.ms : null;
				if (base === null) throw new ScriptError(`${where}: frame の時刻には len (フレームの数) を使う`);
				to = { ms: base + num(ev.len_ms, where + ".len_ms") };
			} else if ("frame" in at) to = { frame: at.frame + Math.max(1, Math.floor(num(ev.len ?? 1, where + ".len"))) };
			else {
				if (ev.len !== void 0) throw new ScriptError(`${where}: ms の時刻には len_ms を使う`);
				to = tap(at);
			}
			for (const ch of keyList(ev.down, where + ".down")) hold(at, to, ch);
		}
		if (ev.shot !== void 0 && ev.shot !== false) {
			any = true;
			shots.push({
				at,
				label: typeof ev.shot === "string" && ev.shot ? ev.shot : label(at)
			});
		}
		if (!any) throw new ScriptError(`${where}: key・down・shot のどれかを書く`);
	});
	timeline.keys = timeline.keys.map((k, i) => ({
		k,
		i
	})).sort((a, b) => {
		return ("ms" in a.k.at ? a.k.at.ms : Infinity) - ("ms" in b.k.at ? b.k.at.ms : Infinity) || a.i - b.i;
	}).map((x) => x.k);
	(s.shots ?? []).forEach((t, i) => {
		const at = when(t, `shots[${i}]`);
		shots.push({
			at,
			label: label(at)
		});
	});
	const adc = {};
	for (const [pin, v] of Object.entries(s.adc ?? {})) {
		if (!/^\d+$/.test(pin)) throw new ScriptError(`adc: ピンは GP の番号で書く: ${pin}`);
		adc[Number(pin)] = v;
	}
	const until = s.until !== void 0 ? num(s.until, "until") : null;
	const frames = s.frames !== void 0 ? Math.floor(num(s.frames, "frames")) : null;
	for (const k of [
		"auto",
		"prelude",
		"input"
	]) if (s[k] !== void 0 && typeof s[k] !== "string") throw new ScriptError(`${k}: 文字列で書く`);
	if (s.auto && !/\bdef\s+_sc_auto\s*\(/.test(s.auto)) throw new ScriptError("auto: def _sc_auto(): を定義する");
	return {
		scene: {
			at: Infinity,
			seed: s.seed !== void 0 ? Math.floor(num(s.seed, "seed")) : 1,
			touch: s.touch,
			adc,
			input: s.input,
			inputMs: s.inputMs,
			auto: s.auto,
			prelude: s.prelude
		},
		timeline,
		shots,
		until: until ?? (frames === null ? 1e4 : null),
		frames
	};
}
//#endregion
//#region node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var ctor = payload._result, thenable = ctor();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.0";
}));
//#endregion
//#region node_modules/react/cjs/react.development.js
/**
* @license React
* react.development.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_development = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	"production" !== process.env.NODE_ENV && (function() {
		function defineDeprecationWarning(methodName, info) {
			Object.defineProperty(Component.prototype, methodName, { get: function() {
				console.warn("%s(...) is deprecated in plain JavaScript React classes. %s", info[0], info[1]);
			} });
		}
		function getIteratorFn(maybeIterable) {
			if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
			maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
			return "function" === typeof maybeIterable ? maybeIterable : null;
		}
		function warnNoop(publicInstance, callerName) {
			publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
			var warningKey = publicInstance + "." + callerName;
			didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", callerName, publicInstance), didWarnStateUpdateForUnmountedComponent[warningKey] = !0);
		}
		function Component(props, context, updater) {
			this.props = props;
			this.context = context;
			this.refs = emptyObject;
			this.updater = updater || ReactNoopUpdateQueue;
		}
		function ComponentDummy() {}
		function PureComponent(props, context, updater) {
			this.props = props;
			this.context = context;
			this.refs = emptyObject;
			this.updater = updater || ReactNoopUpdateQueue;
		}
		function noop() {}
		function testStringCoercion(value) {
			return "" + value;
		}
		function checkKeyStringCoercion(value) {
			try {
				testStringCoercion(value);
				var JSCompiler_inline_result = !1;
			} catch (e) {
				JSCompiler_inline_result = !0;
			}
			if (JSCompiler_inline_result) {
				JSCompiler_inline_result = console;
				var JSCompiler_temp_const = JSCompiler_inline_result.error;
				var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
				JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
				return testStringCoercion(value);
			}
		}
		function getComponentNameFromType(type) {
			if (null == type) return null;
			if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
			if ("string" === typeof type) return type;
			switch (type) {
				case REACT_FRAGMENT_TYPE: return "Fragment";
				case REACT_PROFILER_TYPE: return "Profiler";
				case REACT_STRICT_MODE_TYPE: return "StrictMode";
				case REACT_SUSPENSE_TYPE: return "Suspense";
				case REACT_SUSPENSE_LIST_TYPE: return "SuspenseList";
				case REACT_ACTIVITY_TYPE: return "Activity";
				case REACT_VIEW_TRANSITION_TYPE: return "ViewTransition";
			}
			if ("object" === typeof type) switch ("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof) {
				case REACT_PORTAL_TYPE: return "Portal";
				case REACT_CONTEXT_TYPE: return type.displayName || "Context";
				case REACT_CONSUMER_TYPE: return (type._context.displayName || "Context") + ".Consumer";
				case REACT_FORWARD_REF_TYPE:
					var innerType = type.render;
					type = type.displayName;
					type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
					return type;
				case REACT_MEMO_TYPE: return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
				case REACT_LAZY_TYPE:
					innerType = type._payload;
					type = type._init;
					try {
						return getComponentNameFromType(type(innerType));
					} catch (x) {}
			}
			return null;
		}
		function getTaskName(type) {
			if (type === REACT_FRAGMENT_TYPE) return "<>";
			if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
			try {
				var name = getComponentNameFromType(type);
				return name ? "<" + name + ">" : "<...>";
			} catch (x) {
				return "<...>";
			}
		}
		function getOwner() {
			var dispatcher = ReactSharedInternals.A;
			return null === dispatcher ? null : dispatcher.getOwner();
		}
		function UnknownOwner() {
			return Error("react-stack-top-frame");
		}
		function hasValidKey(config) {
			if (hasOwnProperty.call(config, "key")) {
				var getter = Object.getOwnPropertyDescriptor(config, "key").get;
				if (getter && getter.isReactWarning) return !1;
			}
			return void 0 !== config.key;
		}
		function defineKeyPropWarningGetter(props, displayName) {
			function warnAboutAccessingKey() {
				specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
			}
			warnAboutAccessingKey.isReactWarning = !0;
			Object.defineProperty(props, "key", {
				get: warnAboutAccessingKey,
				configurable: !0
			});
		}
		function elementRefGetterWithDeprecationWarning() {
			var componentName = getComponentNameFromType(this.type);
			didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
			componentName = this.props.ref;
			return void 0 !== componentName ? componentName : null;
		}
		function ReactElement(type, key, props, owner, debugStack, debugTask) {
			var refProp = props.ref;
			type = {
				$$typeof: REACT_ELEMENT_TYPE,
				type,
				key,
				props,
				_owner: owner
			};
			null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
				enumerable: !1,
				get: elementRefGetterWithDeprecationWarning
			}) : Object.defineProperty(type, "ref", {
				enumerable: !1,
				value: null
			});
			type._store = {};
			Object.defineProperty(type._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			});
			Object.defineProperty(type, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			});
			Object.defineProperty(type, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: debugStack
			});
			Object.defineProperty(type, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: debugTask
			});
			Object.freeze && (Object.freeze(type.props), Object.freeze(type));
			return type;
		}
		function cloneAndReplaceKey(oldElement, newKey) {
			newKey = ReactElement(oldElement.type, newKey, oldElement.props, oldElement._owner, oldElement._debugStack, oldElement._debugTask);
			oldElement._store && (newKey._store.validated = oldElement._store.validated);
			return newKey;
		}
		function validateChildKeys(node) {
			isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
		}
		function isValidElement(object) {
			return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
		}
		function escape(key) {
			var escaperLookup = {
				"=": "=0",
				":": "=2"
			};
			return "$" + key.replace(/[=:]/g, function(match) {
				return escaperLookup[match];
			});
		}
		function getElementKey(element, index) {
			return "object" === typeof element && null !== element && null != element.key ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
		}
		function resolveThenable(thenable) {
			switch (thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
				default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
					"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
				}, function(error) {
					"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
				})), thenable.status) {
					case "fulfilled": return thenable.value;
					case "rejected": throw thenable.reason;
				}
			}
			throw thenable;
		}
		function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
			var type = typeof children;
			if ("undefined" === type || "boolean" === type) children = null;
			var invokeCallback = !1;
			if (null === children) invokeCallback = !0;
			else switch (type) {
				case "bigint":
				case "string":
				case "number":
					invokeCallback = !0;
					break;
				case "object": switch (children.$$typeof) {
					case REACT_ELEMENT_TYPE:
					case REACT_PORTAL_TYPE:
						invokeCallback = !0;
						break;
					case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
				}
			}
			if (invokeCallback) {
				invokeCallback = children;
				callback = callback(invokeCallback);
				var childKey = "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
				isArrayImpl(callback) ? (escapedPrefix = "", null != childKey && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
					return c;
				})) : null != callback && (isValidElement(callback) && (null != callback.key && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + childKey), "" !== nameSoFar && null != invokeCallback && isValidElement(invokeCallback) && null == invokeCallback.key && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
				return 1;
			}
			invokeCallback = 0;
			childKey = "" === nameSoFar ? "." : nameSoFar + ":";
			if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
			else if (i = getIteratorFn(children), "function" === typeof i) for (i === children.entries && (didWarnAboutMaps || console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), didWarnAboutMaps = !0), children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
			else if ("object" === type) {
				if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
				array = String(children);
				throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
			}
			return invokeCallback;
		}
		function mapChildren(children, func, context) {
			if (null == children) return children;
			var result = [], count = 0;
			mapIntoArray(children, result, "", "", function(child) {
				return func.call(context, child, count++);
			});
			return result;
		}
		function lazyInitializer(payload) {
			if (-1 === payload._status) {
				var resolveDebugValue = null, rejectDebugValue = null, ioInfo = payload._ioInfo;
				null != ioInfo && (ioInfo.start = ioInfo.end = performance.now(), ioInfo.value = new Promise(function(resolve, reject) {
					resolveDebugValue = resolve;
					rejectDebugValue = reject;
				}));
				ioInfo = payload._result;
				var thenable = ioInfo();
				thenable.then(function(moduleObject) {
					if (0 === payload._status || -1 === payload._status) {
						payload._status = 1;
						payload._result = moduleObject;
						var _ioInfo = payload._ioInfo;
						if (null != _ioInfo) {
							_ioInfo.end = performance.now();
							var debugValue = null == moduleObject ? void 0 : moduleObject.default;
							resolveDebugValue(debugValue);
							_ioInfo.value.status = "fulfilled";
							_ioInfo.value.value = debugValue;
						}
						void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
					}
				}, function(error) {
					if (0 === payload._status || -1 === payload._status) {
						payload._status = 2;
						payload._result = error;
						var _ioInfo2 = payload._ioInfo;
						null != _ioInfo2 && (_ioInfo2.end = performance.now(), _ioInfo2.value.then(noop, noop), rejectDebugValue(error), _ioInfo2.value.status = "rejected", _ioInfo2.value.reason = error);
						void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
					}
				});
				ioInfo = payload._ioInfo;
				if (null != ioInfo) {
					var displayName = thenable.displayName;
					"string" === typeof displayName && (ioInfo.name = displayName);
				}
				-1 === payload._status && (payload._status = 0, payload._result = thenable);
			}
			if (1 === payload._status) return ioInfo = payload._result, void 0 === ioInfo && console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", ioInfo), "default" in ioInfo || console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", ioInfo), ioInfo.default;
			throw payload._result;
		}
		function resolveDispatcher() {
			var dispatcher = ReactSharedInternals.H;
			null === dispatcher && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
			return dispatcher;
		}
		function releaseAsyncTransition() {
			ReactSharedInternals.asyncTransitions--;
		}
		function startTransition(scope) {
			var prevTransition = ReactSharedInternals.T, currentTransition = {};
			currentTransition.types = null !== prevTransition ? prevTransition.types : null;
			currentTransition._updatedFibers = /* @__PURE__ */ new Set();
			ReactSharedInternals.T = currentTransition;
			try {
				var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
				null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
				"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && (ReactSharedInternals.asyncTransitions++, returnValue.then(releaseAsyncTransition, releaseAsyncTransition), returnValue.then(noop, reportGlobalError));
			} catch (error) {
				reportGlobalError(error);
			} finally {
				null === prevTransition && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")), null !== prevTransition && null !== currentTransition.types && (null !== prevTransition.types && prevTransition.types !== currentTransition.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
			}
		}
		function addTransitionType(type) {
			var transition = ReactSharedInternals.T;
			if (null !== transition) {
				var transitionTypes = transition.types;
				null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
			} else 0 === ReactSharedInternals.asyncTransitions && console.error("addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition."), startTransition(addTransitionType.bind(null, type));
		}
		function enqueueTask(task) {
			if (null === enqueueTaskImpl) try {
				var requireString = ("require" + Math.random()).slice(0, 7);
				enqueueTaskImpl = (module && module[requireString]).call(module, "timers").setImmediate;
			} catch (_err) {
				enqueueTaskImpl = function(callback) {
					!1 === didWarnAboutMessageChannel && (didWarnAboutMessageChannel = !0, "undefined" === typeof MessageChannel && console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
					var channel = new MessageChannel();
					channel.port1.onmessage = callback;
					channel.port2.postMessage(void 0);
				};
			}
			return enqueueTaskImpl(task);
		}
		function aggregateErrors(errors) {
			return 1 < errors.length && "function" === typeof AggregateError ? new AggregateError(errors) : errors[0];
		}
		function popActScope(prevActQueue, prevActScopeDepth) {
			prevActScopeDepth !== actScopeDepth - 1 && console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. ");
			actScopeDepth = prevActScopeDepth;
		}
		function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
			var queue = ReactSharedInternals.actQueue;
			if (null !== queue) if (0 !== queue.length) try {
				flushActQueue(queue);
				enqueueTask(function() {
					return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
				});
				return;
			} catch (error) {
				ReactSharedInternals.thrownErrors.push(error);
			}
			else ReactSharedInternals.actQueue = null;
			0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve(returnValue);
		}
		function flushActQueue(queue) {
			if (!isFlushing) {
				isFlushing = !0;
				var i = 0;
				try {
					for (; i < queue.length; i++) {
						var callback = queue[i];
						do {
							ReactSharedInternals.didUsePromise = !1;
							var continuation = callback(!1);
							if (null !== continuation) {
								if (ReactSharedInternals.didUsePromise) {
									queue[i] = callback;
									queue.splice(0, i);
									return;
								}
								callback = continuation;
							} else break;
						} while (1);
					}
					queue.length = 0;
				} catch (error) {
					queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
				} finally {
					isFlushing = !1;
				}
			}
		}
		"undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
			isMounted: function() {
				return !1;
			},
			enqueueForceUpdate: function(publicInstance) {
				warnNoop(publicInstance, "forceUpdate");
			},
			enqueueReplaceState: function(publicInstance) {
				warnNoop(publicInstance, "replaceState");
			},
			enqueueSetState: function(publicInstance) {
				warnNoop(publicInstance, "setState");
			}
		}, assign = Object.assign, emptyObject = {};
		Object.freeze(emptyObject);
		Component.prototype.isReactComponent = {};
		Component.prototype.setState = function(partialState, callback) {
			if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
			this.updater.enqueueSetState(this, partialState, callback, "setState");
		};
		Component.prototype.forceUpdate = function(callback) {
			this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
		};
		var deprecatedAPIs = {
			isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
			replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
		};
		for (fnName in deprecatedAPIs) deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
		ComponentDummy.prototype = Component.prototype;
		deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
		deprecatedAPIs.constructor = PureComponent;
		assign(deprecatedAPIs, Component.prototype);
		deprecatedAPIs.isPureReactComponent = !0;
		var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = {
			H: null,
			A: null,
			T: null,
			S: null,
			actQueue: null,
			asyncTransitions: 0,
			isBatchingLegacy: !1,
			didScheduleLegacyUpdate: !1,
			didUsePromise: !1,
			thrownErrors: [],
			getCurrentStack: null,
			recentlyCreatedOwnerStacks: 0
		}, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
			return null;
		};
		deprecatedAPIs = { react_stack_bottom_frame: function(callStackForError) {
			return callStackForError();
		} };
		var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
		var didWarnAboutElementRef = {};
		var unknownOwnerDebugStack = deprecatedAPIs.react_stack_bottom_frame.bind(deprecatedAPIs, UnknownOwner)();
		var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
		var didWarnAboutMaps = !1, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
			if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
				var event = new window.ErrorEvent("error", {
					bubbles: !0,
					cancelable: !0,
					message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
					error
				});
				if (!window.dispatchEvent(event)) return;
			} else if ("object" === typeof process && "function" === typeof process.emit) {
				process.emit("uncaughtException", error);
				return;
			}
			console.error(error);
		}, didWarnAboutMessageChannel = !1, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = !1, isFlushing = !1, queueSeveralMicrotasks = "function" === typeof queueMicrotask ? function(callback) {
			queueMicrotask(function() {
				return queueMicrotask(callback);
			});
		} : enqueueTask;
		deprecatedAPIs = Object.freeze({
			__proto__: null,
			c: function(size) {
				return resolveDispatcher().useMemoCache(size);
			}
		});
		var fnName = {
			map: mapChildren,
			forEach: function(children, forEachFunc, forEachContext) {
				mapChildren(children, function() {
					forEachFunc.apply(this, arguments);
				}, forEachContext);
			},
			count: function(children) {
				var n = 0;
				mapChildren(children, function() {
					n++;
				});
				return n;
			},
			toArray: function(children) {
				return mapChildren(children, function(child) {
					return child;
				}) || [];
			},
			only: function(children) {
				if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
				return children;
			}
		};
		exports.Activity = REACT_ACTIVITY_TYPE;
		exports.Children = fnName;
		exports.Component = Component;
		exports.Fragment = REACT_FRAGMENT_TYPE;
		exports.Profiler = REACT_PROFILER_TYPE;
		exports.PureComponent = PureComponent;
		exports.StrictMode = REACT_STRICT_MODE_TYPE;
		exports.Suspense = REACT_SUSPENSE_TYPE;
		exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
		exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
		exports.__COMPILER_RUNTIME = deprecatedAPIs;
		exports.act = function(callback) {
			var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
			actScopeDepth++;
			var queue = ReactSharedInternals.actQueue = null !== prevActQueue ? prevActQueue : [], didAwaitActCall = !1;
			try {
				var result = callback();
			} catch (error) {
				ReactSharedInternals.thrownErrors.push(error);
			}
			if (0 < ReactSharedInternals.thrownErrors.length) throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
			if (null !== result && "object" === typeof result && "function" === typeof result.then) {
				var thenable = result;
				queueSeveralMicrotasks(function() {
					didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = !0, console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
				});
				return { then: function(resolve, reject) {
					didAwaitActCall = !0;
					thenable.then(function(returnValue) {
						popActScope(prevActQueue, prevActScopeDepth);
						if (0 === prevActScopeDepth) {
							try {
								flushActQueue(queue), enqueueTask(function() {
									return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
								});
							} catch (error$0) {
								ReactSharedInternals.thrownErrors.push(error$0);
							}
							if (0 < ReactSharedInternals.thrownErrors.length) {
								var _thrownError = aggregateErrors(ReactSharedInternals.thrownErrors);
								ReactSharedInternals.thrownErrors.length = 0;
								reject(_thrownError);
							}
						} else resolve(returnValue);
					}, function(error) {
						popActScope(prevActQueue, prevActScopeDepth);
						0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
					});
				} };
			}
			var returnValue$jscomp$0 = result;
			popActScope(prevActQueue, prevActScopeDepth);
			0 === prevActScopeDepth && (flushActQueue(queue), 0 !== queue.length && queueSeveralMicrotasks(function() {
				didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = !0, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
			}), ReactSharedInternals.actQueue = null);
			if (0 < ReactSharedInternals.thrownErrors.length) throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
			return { then: function(resolve, reject) {
				didAwaitActCall = !0;
				0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
					return recursivelyFlushAsyncActWork(returnValue$jscomp$0, resolve, reject);
				})) : resolve(returnValue$jscomp$0);
			} };
		};
		exports.addTransitionType = addTransitionType;
		exports.cache = function(fn) {
			return function() {
				return fn.apply(null, arguments);
			};
		};
		exports.cacheSignal = function() {
			return null;
		};
		exports.captureOwnerStack = function() {
			var getCurrentStack = ReactSharedInternals.getCurrentStack;
			return null === getCurrentStack ? null : getCurrentStack();
		};
		exports.cloneElement = function(element, config, children) {
			if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
			var props = assign({}, element.props), key = element.key, owner = element._owner;
			if (null != config) {
				var JSCompiler_inline_result;
				a: {
					if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(config, "ref").get) && JSCompiler_inline_result.isReactWarning) {
						JSCompiler_inline_result = !1;
						break a;
					}
					JSCompiler_inline_result = void 0 !== config.ref;
				}
				JSCompiler_inline_result && (owner = getOwner());
				hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
				for (propName in config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
			}
			var propName = arguments.length - 2;
			if (1 === propName) props.children = children;
			else if (1 < propName) {
				JSCompiler_inline_result = Array(propName);
				for (var i = 0; i < propName; i++) JSCompiler_inline_result[i] = arguments[i + 2];
				props.children = JSCompiler_inline_result;
			}
			props = ReactElement(element.type, key, props, owner, element._debugStack, element._debugTask);
			for (key = 2; key < arguments.length; key++) validateChildKeys(arguments[key]);
			return props;
		};
		exports.createContext = function(defaultValue) {
			defaultValue = {
				$$typeof: REACT_CONTEXT_TYPE,
				_currentValue: defaultValue,
				_currentValue2: defaultValue,
				_threadCount: 0,
				Provider: null,
				Consumer: null
			};
			defaultValue.Provider = defaultValue;
			defaultValue.Consumer = {
				$$typeof: REACT_CONSUMER_TYPE,
				_context: defaultValue
			};
			defaultValue._currentRenderer = null;
			defaultValue._currentRenderer2 = null;
			return defaultValue;
		};
		exports.createElement = function(type, config, children) {
			for (var i = 2; i < arguments.length; i++) validateChildKeys(arguments[i]);
			var propName;
			i = {};
			var key = null;
			if (null != config) for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = !0, console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")), hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (i[propName] = config[propName]);
			var childrenLength = arguments.length - 2;
			if (1 === childrenLength) i.children = children;
			else if (1 < childrenLength) {
				for (var childArray = Array(childrenLength), _i = 0; _i < childrenLength; _i++) childArray[_i] = arguments[_i + 2];
				Object.freeze && Object.freeze(childArray);
				i.children = childArray;
			}
			if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === i[propName] && (i[propName] = childrenLength[propName]);
			key && defineKeyPropWarningGetter(i, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
			(propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++) ? (childArray = Error.stackTraceLimit, Error.stackTraceLimit = 10, childrenLength = Error("react-stack-top-frame"), Error.stackTraceLimit = childArray) : childrenLength = unknownOwnerDebugStack;
			return ReactElement(type, key, i, getOwner(), childrenLength, propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
		};
		exports.createRef = function() {
			var refObject = { current: null };
			Object.seal(refObject);
			return refObject;
		};
		exports.forwardRef = function(render) {
			null != render && render.$$typeof === REACT_MEMO_TYPE ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : "function" !== typeof render ? console.error("forwardRef requires a render function but was given %s.", null === render ? "null" : typeof render) : 0 !== render.length && 2 !== render.length && console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", 1 === render.length ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.");
			null != render && null != render.defaultProps && console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
			var elementType = {
				$$typeof: REACT_FORWARD_REF_TYPE,
				render
			}, ownName;
			Object.defineProperty(elementType, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return ownName;
				},
				set: function(name) {
					ownName = name;
					render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
				}
			});
			return elementType;
		};
		exports.isValidElement = isValidElement;
		exports.lazy = function(ctor) {
			ctor = {
				_status: -1,
				_result: ctor
			};
			var lazyType = {
				$$typeof: REACT_LAZY_TYPE,
				_payload: ctor,
				_init: lazyInitializer
			}, ioInfo = {
				name: "lazy",
				start: -1,
				end: -1,
				value: null,
				owner: null,
				debugStack: Error("react-stack-top-frame"),
				debugTask: console.createTask ? console.createTask("lazy()") : null
			};
			ctor._ioInfo = ioInfo;
			lazyType._debugInfo = [{ awaited: ioInfo }];
			return lazyType;
		};
		exports.memo = function(type, compare) {
			type ?? console.error("memo: The first argument must be a component. Instead received: %s", null === type ? "null" : typeof type);
			compare = {
				$$typeof: REACT_MEMO_TYPE,
				type,
				compare: void 0 === compare ? null : compare
			};
			var ownName;
			Object.defineProperty(compare, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return ownName;
				},
				set: function(name) {
					ownName = name;
					type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
				}
			});
			return compare;
		};
		exports.startTransition = startTransition;
		exports.unstable_useCacheRefresh = function() {
			return resolveDispatcher().useCacheRefresh();
		};
		exports.use = function(usable) {
			return resolveDispatcher().use(usable);
		};
		exports.useActionState = function(action, initialState, permalink) {
			return resolveDispatcher().useActionState(action, initialState, permalink);
		};
		exports.useCallback = function(callback, deps) {
			return resolveDispatcher().useCallback(callback, deps);
		};
		exports.useContext = function(Context) {
			var dispatcher = resolveDispatcher();
			Context.$$typeof === REACT_CONSUMER_TYPE && console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?");
			return dispatcher.useContext(Context);
		};
		exports.useDebugValue = function(value, formatterFn) {
			return resolveDispatcher().useDebugValue(value, formatterFn);
		};
		exports.useDeferredValue = function(value, initialValue) {
			return resolveDispatcher().useDeferredValue(value, initialValue);
		};
		exports.useEffect = function(create, deps) {
			create ?? console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?");
			return resolveDispatcher().useEffect(create, deps);
		};
		exports.useEffectEvent = function(callback) {
			return resolveDispatcher().useEffectEvent(callback);
		};
		exports.useId = function() {
			return resolveDispatcher().useId();
		};
		exports.useImperativeHandle = function(ref, create, deps) {
			return resolveDispatcher().useImperativeHandle(ref, create, deps);
		};
		exports.useInsertionEffect = function(create, deps) {
			create ?? console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?");
			return resolveDispatcher().useInsertionEffect(create, deps);
		};
		exports.useLayoutEffect = function(create, deps) {
			create ?? console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?");
			return resolveDispatcher().useLayoutEffect(create, deps);
		};
		exports.useMemo = function(create, deps) {
			return resolveDispatcher().useMemo(create, deps);
		};
		exports.useOptimistic = function(passthrough, reducer) {
			return resolveDispatcher().useOptimistic(passthrough, reducer);
		};
		exports.useReducer = function(reducer, initialArg, init) {
			return resolveDispatcher().useReducer(reducer, initialArg, init);
		};
		exports.useRef = function(initialValue) {
			return resolveDispatcher().useRef(initialValue);
		};
		exports.useState = function(initialState) {
			return resolveDispatcher().useState(initialState);
		};
		exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
			return resolveDispatcher().useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
		};
		exports.useTransition = function() {
			return resolveDispatcher().useTransition();
		};
		exports.version = "19.3.0";
		"undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
}));
(/* @__PURE__ */ __commonJSMin(((exports, module) => {
	if (process.env.NODE_ENV === "production") module.exports = require_react_production();
	else module.exports = require_react_development();
})))();
var STORAGE_KEY = "cb_lang";
function detectLang() {
	if (typeof window === "undefined") return "ja";
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === "ja" || saved === "en") return saved;
	} catch {}
	return (navigator.languages?.length ? navigator.languages : [navigator.language]).some((l) => l?.toLowerCase().startsWith("ja")) ? "ja" : "en";
}
var current = detectLang();
if (typeof document !== "undefined") document.documentElement.lang = current;
//#endregion
//#region src/builtinAssetNames.ts
var BUILTIN_ASSET_NAMES = [
	"bit/platformer1",
	"bit/platformer2",
	"bit/tiles1",
	"bit/tiles2",
	"bit/tiles3",
	"bit/tiles4",
	"bit/tiles5",
	"car/car/ambulance",
	"car/car/buggy",
	"car/car/bus",
	"car/car/bus-school",
	"car/car/convertible",
	"car/car/cycle",
	"car/car/cycle-low",
	"car/car/firetruck",
	"car/car/formula",
	"car/car/hotdog",
	"car/car/kart",
	"car/car/police",
	"car/car/riot",
	"car/car/rounded-green",
	"car/car/rounded-red",
	"car/car/rounded-yellow",
	"car/car/scooter",
	"car/car/sedan",
	"car/car/sedan-blue",
	"car/car/sedan-vintage",
	"car/car/sports-convertible",
	"car/car/sports-green",
	"car/car/sports-race",
	"car/car/sports-red",
	"car/car/sports-yellow",
	"car/car/station",
	"car/car/suv",
	"car/car/suv-closed",
	"car/car/suv-green",
	"car/car/suv-large",
	"car/car/suv-military",
	"car/car/suv-travel",
	"car/car/taxi",
	"car/car/towtruck",
	"car/car/tractor",
	"car/car/transport",
	"car/car/truck",
	"car/car/truck-trailer",
	"car/car/truckcabin",
	"car/car/truckcabin-vintage",
	"car/car/truckdark",
	"car/car/truckdelivery",
	"car/car/trucktank",
	"car/car/trucktank-trailer",
	"car/car/van",
	"car/car/van-flat",
	"car/car/van-large",
	"car/car/van-small",
	"car/car/vendor",
	"car/car/vintage",
	"car/char/man",
	"car/char/man-convertible",
	"car/char/man-cycle",
	"car/char/man-down",
	"car/char/man-fall",
	"car/char/man-kart",
	"car/char/man-point",
	"car/char/man-walk1",
	"car/char/man-walk2",
	"car/char/woman",
	"car/char/woman-convertible",
	"car/char/woman-cycle",
	"car/char/woman-down",
	"car/char/woman-fall",
	"car/char/woman-kart",
	"car/char/woman-point",
	"car/char/woman-walk1",
	"car/char/woman-walk2",
	"car/prop/barrier",
	"car/prop/highway",
	"car/prop/light",
	"car/prop/light-double",
	"car/prop/sign-blue",
	"car/prop/sign-red",
	"car/prop/sign-street",
	"cards/card/back",
	"cards/card/clubs-02",
	"cards/card/clubs-03",
	"cards/card/clubs-04",
	"cards/card/clubs-05",
	"cards/card/clubs-06",
	"cards/card/clubs-07",
	"cards/card/clubs-08",
	"cards/card/clubs-09",
	"cards/card/clubs-10",
	"cards/card/clubs-a",
	"cards/card/clubs-j",
	"cards/card/clubs-k",
	"cards/card/clubs-q",
	"cards/card/clubs-suit",
	"cards/card/diamonds-02",
	"cards/card/diamonds-03",
	"cards/card/diamonds-04",
	"cards/card/diamonds-05",
	"cards/card/diamonds-06",
	"cards/card/diamonds-07",
	"cards/card/diamonds-08",
	"cards/card/diamonds-09",
	"cards/card/diamonds-10",
	"cards/card/diamonds-a",
	"cards/card/diamonds-j",
	"cards/card/diamonds-k",
	"cards/card/diamonds-q",
	"cards/card/diamonds-suit",
	"cards/card/empty",
	"cards/card/hearts-02",
	"cards/card/hearts-03",
	"cards/card/hearts-04",
	"cards/card/hearts-05",
	"cards/card/hearts-06",
	"cards/card/hearts-07",
	"cards/card/hearts-08",
	"cards/card/hearts-09",
	"cards/card/hearts-10",
	"cards/card/hearts-a",
	"cards/card/hearts-j",
	"cards/card/hearts-k",
	"cards/card/hearts-q",
	"cards/card/hearts-suit",
	"cards/card/joker-black",
	"cards/card/joker-red",
	"cards/card/spades-02",
	"cards/card/spades-03",
	"cards/card/spades-04",
	"cards/card/spades-05",
	"cards/card/spades-06",
	"cards/card/spades-07",
	"cards/card/spades-08",
	"cards/card/spades-09",
	"cards/card/spades-10",
	"cards/card/spades-a",
	"cards/card/spades-j",
	"cards/card/spades-k",
	"cards/card/spades-q",
	"cards/card/spades-suit",
	"cards/color/back",
	"cards/color/draw",
	"cards/color/empty",
	"cards/color/green-0",
	"cards/color/green-1",
	"cards/color/green-2",
	"cards/color/green-3",
	"cards/color/green-4",
	"cards/color/green-5",
	"cards/color/green-6",
	"cards/color/green-7",
	"cards/color/green-8",
	"cards/color/green-9",
	"cards/color/green-draw",
	"cards/color/green-empty",
	"cards/color/green-reverse",
	"cards/color/green-skip",
	"cards/color/purple-0",
	"cards/color/purple-1",
	"cards/color/purple-2",
	"cards/color/purple-3",
	"cards/color/purple-4",
	"cards/color/purple-5",
	"cards/color/purple-6",
	"cards/color/purple-7",
	"cards/color/purple-8",
	"cards/color/purple-9",
	"cards/color/purple-draw",
	"cards/color/purple-empty",
	"cards/color/purple-reverse",
	"cards/color/purple-skip",
	"cards/color/red-0",
	"cards/color/red-1",
	"cards/color/red-2",
	"cards/color/red-3",
	"cards/color/red-4",
	"cards/color/red-5",
	"cards/color/red-6",
	"cards/color/red-7",
	"cards/color/red-8",
	"cards/color/red-9",
	"cards/color/red-draw",
	"cards/color/red-empty",
	"cards/color/red-reverse",
	"cards/color/red-skip",
	"cards/color/wild",
	"cards/color/yellow-0",
	"cards/color/yellow-1",
	"cards/color/yellow-2",
	"cards/color/yellow-3",
	"cards/color/yellow-4",
	"cards/color/yellow-5",
	"cards/color/yellow-6",
	"cards/color/yellow-7",
	"cards/color/yellow-8",
	"cards/color/yellow-9",
	"cards/color/yellow-draw",
	"cards/color/yellow-empty",
	"cards/color/yellow-reverse",
	"cards/color/yellow-skip",
	"cards/dice/1",
	"cards/dice/2",
	"cards/dice/3",
	"cards/dice/4",
	"cards/dice/5",
	"cards/dice/6",
	"cards/dice/decorated-1",
	"cards/dice/decorated-2",
	"cards/dice/decorated-3",
	"cards/dice/decorated-4",
	"cards/dice/decorated-5",
	"cards/dice/decorated-6",
	"cards/dice/decorated-empty",
	"cards/dice/decorated-question",
	"cards/dice/empty",
	"cards/dice/question",
	"dungeon/char/angel-idle",
	"dungeon/char/angel-run",
	"dungeon/char/big-demon-idle",
	"dungeon/char/big-demon-run",
	"dungeon/char/big-zombie-idle",
	"dungeon/char/big-zombie-run",
	"dungeon/char/chort-idle",
	"dungeon/char/chort-run",
	"dungeon/char/doc-idle",
	"dungeon/char/doc-run",
	"dungeon/char/dwarf-f-hit",
	"dungeon/char/dwarf-f-idle",
	"dungeon/char/dwarf-f-run",
	"dungeon/char/dwarf-m-hit",
	"dungeon/char/dwarf-m-idle",
	"dungeon/char/dwarf-m-run",
	"dungeon/char/elf-f-hit",
	"dungeon/char/elf-f-idle",
	"dungeon/char/elf-f-run",
	"dungeon/char/elf-m-hit",
	"dungeon/char/elf-m-idle",
	"dungeon/char/elf-m-run",
	"dungeon/char/goblin-idle",
	"dungeon/char/goblin-run",
	"dungeon/char/ice-zombie",
	"dungeon/char/imp-idle",
	"dungeon/char/imp-run",
	"dungeon/char/knight-f-hit",
	"dungeon/char/knight-f-idle",
	"dungeon/char/knight-f-run",
	"dungeon/char/knight-m-hit",
	"dungeon/char/knight-m-idle",
	"dungeon/char/knight-m-run",
	"dungeon/char/lizard-f-hit",
	"dungeon/char/lizard-f-idle",
	"dungeon/char/lizard-f-run",
	"dungeon/char/lizard-m-hit",
	"dungeon/char/lizard-m-idle",
	"dungeon/char/lizard-m-run",
	"dungeon/char/masked-orc-idle",
	"dungeon/char/masked-orc-run",
	"dungeon/char/muddy",
	"dungeon/char/necromancer",
	"dungeon/char/ogre-idle",
	"dungeon/char/ogre-run",
	"dungeon/char/orc-shaman-idle",
	"dungeon/char/orc-shaman-run",
	"dungeon/char/orc-warrior-idle",
	"dungeon/char/orc-warrior-run",
	"dungeon/char/pumpkin-dude-idle",
	"dungeon/char/pumpkin-dude-run",
	"dungeon/char/skelet-idle",
	"dungeon/char/skelet-run",
	"dungeon/char/slug",
	"dungeon/char/swampy",
	"dungeon/char/tiny-slug",
	"dungeon/char/tiny-zombie-idle",
	"dungeon/char/tiny-zombie-run",
	"dungeon/char/wizzard-f-hit",
	"dungeon/char/wizzard-f-idle",
	"dungeon/char/wizzard-f-run",
	"dungeon/char/wizzard-m-hit",
	"dungeon/char/wizzard-m-idle",
	"dungeon/char/wizzard-m-run",
	"dungeon/char/wogol-idle",
	"dungeon/char/wogol-run",
	"dungeon/char/zombie",
	"dungeon/ext1",
	"dungeon/ext2",
	"dungeon/ext3",
	"dungeon/floor",
	"dungeon/item/bomb",
	"dungeon/item/chest-empty-open",
	"dungeon/item/chest-full-open",
	"dungeon/item/chest-mimic-open",
	"dungeon/item/coin",
	"dungeon/item/crate",
	"dungeon/item/flask-big-blue",
	"dungeon/item/flask-big-green",
	"dungeon/item/flask-big-red",
	"dungeon/item/flask-big-yellow",
	"dungeon/item/flask-blue",
	"dungeon/item/flask-green",
	"dungeon/item/flask-red",
	"dungeon/item/flask-yellow",
	"dungeon/item/heart-empty",
	"dungeon/item/heart-full",
	"dungeon/item/heart-half",
	"dungeon/item/skull",
	"dungeon/obj/button-blue-down",
	"dungeon/obj/button-blue-up",
	"dungeon/obj/button-red-down",
	"dungeon/obj/button-red-up",
	"dungeon/obj/column",
	"dungeon/obj/column-wall",
	"dungeon/obj/doors-frame-left",
	"dungeon/obj/doors-frame-right",
	"dungeon/obj/doors-frame-top",
	"dungeon/obj/doors-leaf-closed",
	"dungeon/obj/doors-leaf-open",
	"dungeon/obj/edge-down",
	"dungeon/obj/floor-1",
	"dungeon/obj/floor-2",
	"dungeon/obj/floor-3",
	"dungeon/obj/floor-4",
	"dungeon/obj/floor-5",
	"dungeon/obj/floor-6",
	"dungeon/obj/floor-7",
	"dungeon/obj/floor-8",
	"dungeon/obj/floor-ladder",
	"dungeon/obj/floor-spikes",
	"dungeon/obj/floor-stairs",
	"dungeon/obj/hole",
	"dungeon/obj/lever-left",
	"dungeon/obj/lever-right",
	"dungeon/obj/wall-banner-blue",
	"dungeon/obj/wall-banner-green",
	"dungeon/obj/wall-banner-red",
	"dungeon/obj/wall-banner-yellow",
	"dungeon/obj/wall-edge-bottom-left",
	"dungeon/obj/wall-edge-bottom-right",
	"dungeon/obj/wall-edge-left",
	"dungeon/obj/wall-edge-mid-left",
	"dungeon/obj/wall-edge-mid-right",
	"dungeon/obj/wall-edge-right",
	"dungeon/obj/wall-edge-top-left",
	"dungeon/obj/wall-edge-top-right",
	"dungeon/obj/wall-edge-tshape-bottom-left",
	"dungeon/obj/wall-edge-tshape-bottom-right",
	"dungeon/obj/wall-edge-tshape-left",
	"dungeon/obj/wall-edge-tshape-right",
	"dungeon/obj/wall-fountain-basin-blue",
	"dungeon/obj/wall-fountain-basin-red",
	"dungeon/obj/wall-fountain-mid-blue",
	"dungeon/obj/wall-fountain-mid-red",
	"dungeon/obj/wall-fountain-top-1",
	"dungeon/obj/wall-fountain-top-2",
	"dungeon/obj/wall-fountain-top-3",
	"dungeon/obj/wall-goo",
	"dungeon/obj/wall-goo-base",
	"dungeon/obj/wall-hole-1",
	"dungeon/obj/wall-hole-2",
	"dungeon/obj/wall-left",
	"dungeon/obj/wall-mid",
	"dungeon/obj/wall-outer-front-left",
	"dungeon/obj/wall-outer-front-right",
	"dungeon/obj/wall-outer-mid-left",
	"dungeon/obj/wall-outer-mid-right",
	"dungeon/obj/wall-outer-top-left",
	"dungeon/obj/wall-outer-top-right",
	"dungeon/obj/wall-right",
	"dungeon/obj/wall-top-left",
	"dungeon/obj/wall-top-mid",
	"dungeon/obj/wall-top-right",
	"dungeon/walls",
	"dungeon/weapon/anime-sword",
	"dungeon/weapon/arrow",
	"dungeon/weapon/axe",
	"dungeon/weapon/baton-with-spikes",
	"dungeon/weapon/big-hammer",
	"dungeon/weapon/bow",
	"dungeon/weapon/bow-2",
	"dungeon/weapon/cleaver",
	"dungeon/weapon/double-axe",
	"dungeon/weapon/duel-sword",
	"dungeon/weapon/golden-sword",
	"dungeon/weapon/green-magic-staff",
	"dungeon/weapon/hammer",
	"dungeon/weapon/katana",
	"dungeon/weapon/knife",
	"dungeon/weapon/knight-sword",
	"dungeon/weapon/lavish-sword",
	"dungeon/weapon/mace",
	"dungeon/weapon/machete",
	"dungeon/weapon/red-gem-sword",
	"dungeon/weapon/red-magic-staff",
	"dungeon/weapon/regular-sword",
	"dungeon/weapon/rusty-sword",
	"dungeon/weapon/saw-sword",
	"dungeon/weapon/spear",
	"dungeon/weapon/throwing-axe",
	"dungeon/weapon/waraxe",
	"ninja/animal/cat",
	"ninja/animal/cat-black",
	"ninja/animal/cat-black-yellow",
	"ninja/animal/cat-cyclop",
	"ninja/animal/cat-orange",
	"ninja/animal/cat-orange-faceset",
	"ninja/animal/cat-white",
	"ninja/animal/cat-white-gray",
	"ninja/animal/chicken-black",
	"ninja/animal/chicken-brown",
	"ninja/animal/chicken-cute",
	"ninja/animal/chicken-white",
	"ninja/animal/cow-white",
	"ninja/animal/cow-white-side",
	"ninja/animal/dog",
	"ninja/animal/dog-black",
	"ninja/animal/dog-black-white",
	"ninja/animal/dog-orange",
	"ninja/animal/dog-orange-brown",
	"ninja/animal/dog-yellow",
	"ninja/animal/dog-yellow-black",
	"ninja/animal/dog2",
	"ninja/animal/donkey-grey",
	"ninja/animal/donkey-grey-side",
	"ninja/animal/fish-red",
	"ninja/animal/fish-white",
	"ninja/animal/fish-yellow",
	"ninja/animal/frog",
	"ninja/animal/hamster",
	"ninja/animal/hamster-brown",
	"ninja/animal/hamster-dark",
	"ninja/animal/hamster-gray",
	"ninja/animal/horse-black",
	"ninja/animal/horse-black-side",
	"ninja/animal/horse-brown",
	"ninja/animal/horse-brown-side",
	"ninja/animal/hyena",
	"ninja/animal/hyena-brown",
	"ninja/animal/lion-cub",
	"ninja/animal/lion-cub-2",
	"ninja/animal/lion-orange",
	"ninja/animal/lion-orange-side",
	"ninja/animal/lion-red",
	"ninja/animal/lion-red-side",
	"ninja/animal/lion-white",
	"ninja/animal/lion-white-side",
	"ninja/animal/lion-yellow",
	"ninja/animal/lion-yellow-side",
	"ninja/animal/lioness-lioness2-side",
	"ninja/animal/lioness-llioness",
	"ninja/animal/lioness-llioness2",
	"ninja/animal/lioness-side",
	"ninja/animal/monkey-black",
	"ninja/animal/monkey-brown",
	"ninja/animal/monkey-grey",
	"ninja/animal/parrot-blue",
	"ninja/animal/parrot-red",
	"ninja/animal/pig-black",
	"ninja/animal/pig-pink",
	"ninja/animal/pig-red",
	"ninja/animal/racoon",
	"ninja/animal/wild-boar",
	"ninja/animal/wild-boar-gray",
	"ninja/boss-face/demon-cyclop",
	"ninja/boss-face/dragon-blue",
	"ninja/boss-face/giant-bamboo",
	"ninja/boss-face/giant-flam",
	"ninja/boss-face/giant-frog",
	"ninja/boss-face/giant-racoon",
	"ninja/boss-face/giant-slime",
	"ninja/boss-face/giant-spirit",
	"ninja/boss-face/squid-green",
	"ninja/boss/demon-cyclop-hit",
	"ninja/boss/demon-cyclop-idle",
	"ninja/boss/demon-cyclop-sprite",
	"ninja/boss/demon-cyclop-walk",
	"ninja/boss/dragon-blue-body-end",
	"ninja/boss/dragon-blue-body1",
	"ninja/boss/dragon-blue-body2",
	"ninja/boss/dragon-blue-head",
	"ninja/boss/dragon-blue-wing",
	"ninja/boss/giant-bamboo-attack",
	"ninja/boss/giant-bamboo-charge",
	"ninja/boss/giant-bamboo-hit",
	"ninja/boss/giant-bamboo-idle",
	"ninja/boss/giant-bamboo-walk",
	"ninja/boss/giant-flam-hit",
	"ninja/boss/giant-flam-idle",
	"ninja/boss/giant-frog-attack",
	"ninja/boss/giant-frog-charge",
	"ninja/boss/giant-frog-hit",
	"ninja/boss/giant-frog-idle",
	"ninja/boss/giant-frog-jump",
	"ninja/boss/giant-racoon-attack",
	"ninja/boss/giant-racoon-charge",
	"ninja/boss/giant-racoon-idle",
	"ninja/boss/giant-racoon-jump",
	"ninja/boss/giant-racoon-sprite",
	"ninja/boss/giant-slime-hit",
	"ninja/boss/giant-slime-idle",
	"ninja/boss/giant-slime-jump",
	"ninja/boss/giant-spirit-hit",
	"ninja/boss/giant-spirit-idle",
	"ninja/boss/squid-green-attack",
	"ninja/boss/squid-green-attack-loop",
	"ninja/boss/squid-green-hit",
	"ninja/boss/squid-green-idle",
	"ninja/boss/squid-green-shoot",
	"ninja/boss/squid-green-walk",
	"ninja/char/boy",
	"ninja/char/camouflage-green",
	"ninja/char/camouflage-red",
	"ninja/char/cave-lion",
	"ninja/char/cave-lion2",
	"ninja/char/cavegirl",
	"ninja/char/cavegirl2",
	"ninja/char/caveman",
	"ninja/char/caveman2",
	"ninja/char/child",
	"ninja/char/demon-green",
	"ninja/char/demon-red",
	"ninja/char/egg-boy",
	"ninja/char/egg-girl",
	"ninja/char/eskimo",
	"ninja/char/fighter-red",
	"ninja/char/fighter-white",
	"ninja/char/flam",
	"ninja/char/gladiator-blue",
	"ninja/char/gold-statue",
	"ninja/char/green-pig",
	"ninja/char/hunter",
	"ninja/char/inspector",
	"ninja/char/knight",
	"ninja/char/knight-gold",
	"ninja/char/lion",
	"ninja/char/lion-boy",
	"ninja/char/lion-orange",
	"ninja/char/lion-yellow",
	"ninja/char/man-green",
	"ninja/char/mask-frog",
	"ninja/char/mask-gold-racoon",
	"ninja/char/mask-racoon",
	"ninja/char/master",
	"ninja/char/monk",
	"ninja/char/monk2",
	"ninja/char/monkey",
	"ninja/char/monkey-boxer-blue",
	"ninja/char/monkey-boxer-red",
	"ninja/char/ninja-blue",
	"ninja/char/ninja-blue2",
	"ninja/char/ninja-bomb",
	"ninja/char/ninja-dark",
	"ninja/char/ninja-eskimo",
	"ninja/char/ninja-fire",
	"ninja/char/ninja-gray",
	"ninja/char/ninja-green",
	"ninja/char/ninja-leaf",
	"ninja/char/ninja-mage-black",
	"ninja/char/ninja-mage-orange",
	"ninja/char/ninja-masked",
	"ninja/char/ninja-red",
	"ninja/char/ninja-red2",
	"ninja/char/ninja-thunder",
	"ninja/char/ninja-water",
	"ninja/char/ninja-yellow",
	"ninja/char/noble",
	"ninja/char/old-man",
	"ninja/char/old-man2",
	"ninja/char/old-man3",
	"ninja/char/old-woman",
	"ninja/char/pig",
	"ninja/char/princess",
	"ninja/char/red-gladiator",
	"ninja/char/red-ninja3",
	"ninja/char/robot-camouflage",
	"ninja/char/robot-green",
	"ninja/char/robot-grey",
	"ninja/char/samurai",
	"ninja/char/samurai-blue",
	"ninja/char/shaman",
	"ninja/char/shaman-lion",
	"ninja/char/skeleton",
	"ninja/char/skeleton-demon",
	"ninja/char/sorcerer-black",
	"ninja/char/sorcerer-orange",
	"ninja/char/spirit",
	"ninja/char/statue",
	"ninja/char/sultan",
	"ninja/char/sultan2",
	"ninja/char/tengu",
	"ninja/char/tengu2",
	"ninja/char/vampire",
	"ninja/char/village6",
	"ninja/char/villager",
	"ninja/char/villager2",
	"ninja/char/villager3",
	"ninja/char/villager4",
	"ninja/char/villager5",
	"ninja/char/villager6",
	"ninja/char/woman",
	"ninja/deco/conveyor-belt-left",
	"ninja/deco/conveyor-belt-middle",
	"ninja/deco/conveyor-belt-right",
	"ninja/deco/flag-black",
	"ninja/deco/flag-blue",
	"ninja/deco/flag-brown",
	"ninja/deco/flag-gray",
	"ninja/deco/flag-green",
	"ninja/deco/flag-red",
	"ninja/deco/flag-white",
	"ninja/deco/flag-yellow",
	"ninja/deco/flower",
	"ninja/deco/mill-propeller-a",
	"ninja/deco/mill-propeller-b",
	"ninja/deco/plant",
	"ninja/deco/quick-sand",
	"ninja/deco/water-mill-watermill-a",
	"ninja/deco/water-mill-watermill-b",
	"ninja/deco/water-ripples",
	"ninja/deco/water-ripples-purple",
	"ninja/deco/waterfall-bottom-sheet",
	"ninja/deco/waterfall-middle-sheet",
	"ninja/deco/waterfall-top-sheet",
	"ninja/equip/anvil",
	"ninja/equip/armor-copper",
	"ninja/equip/armor-dark",
	"ninja/equip/armor-gold",
	"ninja/equip/armor-iron",
	"ninja/equip/armor-ninja",
	"ninja/equip/armor-ninja-copper",
	"ninja/equip/armor-ninja-dark",
	"ninja/equip/armor-ninja-gold",
	"ninja/equip/armor-ninja-iron",
	"ninja/equip/armor-samurai-black",
	"ninja/equip/armor-samurai-blue",
	"ninja/equip/armor-samurai-iron",
	"ninja/equip/armor-samurai-red",
	"ninja/equip/arrow2",
	"ninja/equip/axe",
	"ninja/equip/bandage",
	"ninja/equip/bandage-blood",
	"ninja/equip/bandage-gray",
	"ninja/equip/bandage-old",
	"ninja/equip/belt",
	"ninja/equip/belt-blue",
	"ninja/equip/belt-dark",
	"ninja/equip/belt-leather",
	"ninja/equip/belt-pouch",
	"ninja/equip/belt-pouch-dark",
	"ninja/equip/belt-pouch-leather",
	"ninja/equip/book-darkness",
	"ninja/equip/book-death",
	"ninja/equip/book-fire",
	"ninja/equip/book-ice",
	"ninja/equip/book-light",
	"ninja/equip/book-plant",
	"ninja/equip/book-rock",
	"ninja/equip/book-thunder",
	"ninja/equip/book-wind",
	"ninja/equip/boots",
	"ninja/equip/boots-iron",
	"ninja/equip/boots-leather",
	"ninja/equip/boots-winged",
	"ninja/equip/bracelet-copper",
	"ninja/equip/bracelet-dark",
	"ninja/equip/bracelet-gold",
	"ninja/equip/bracelet-iron",
	"ninja/equip/bracelet-purple",
	"ninja/equip/cape-damaged",
	"ninja/equip/cape-dark",
	"ninja/equip/cape-green",
	"ninja/equip/cape-patched",
	"ninja/equip/cape-red",
	"ninja/equip/cape-yellow",
	"ninja/equip/earring-pearl-blue",
	"ninja/equip/earring-pearl-blue-double",
	"ninja/equip/earring-pearl-red",
	"ninja/equip/earring-pearl-red-double",
	"ninja/equip/fez",
	"ninja/equip/fez-blue",
	"ninja/equip/fez-dark",
	"ninja/equip/gauntlet-knight-copper",
	"ninja/equip/gauntlet-knight-dark",
	"ninja/equip/gauntlet-knight-gold",
	"ninja/equip/gauntlet-knight-iron",
	"ninja/equip/gauntlet-spike-copper",
	"ninja/equip/gauntlet-spike-dark",
	"ninja/equip/gauntlet-spike-gold",
	"ninja/equip/gauntlet-spike-iron",
	"ninja/equip/geta-dark",
	"ninja/equip/geta-wood",
	"ninja/equip/geta-wood-clear",
	"ninja/equip/glasses",
	"ninja/equip/gloves",
	"ninja/equip/gloves-iron",
	"ninja/equip/gloves-leather",
	"ninja/equip/gloves-yellow",
	"ninja/equip/hammer",
	"ninja/equip/hat-brown",
	"ninja/equip/hat-dark",
	"ninja/equip/hat-douli",
	"ninja/equip/hat-douli-blue",
	"ninja/equip/hat-douli-brown",
	"ninja/equip/hat-douli-dotted",
	"ninja/equip/hat-elf-blue",
	"ninja/equip/hat-elf-dark",
	"ninja/equip/hat-elf-green",
	"ninja/equip/hat-elf-red",
	"ninja/equip/hat-elf-yellow",
	"ninja/equip/hat-round-copper",
	"ninja/equip/hat-round-dark",
	"ninja/equip/hat-round-gold",
	"ninja/equip/hat-round-iron",
	"ninja/equip/hat-round-red",
	"ninja/equip/hat-top-dark",
	"ninja/equip/hat-top-gray",
	"ninja/equip/hat-top-white",
	"ninja/equip/hat-witch",
	"ninja/equip/hat-witch-blue",
	"ninja/equip/hat-witch-gray",
	"ninja/equip/hat-witch-red",
	"ninja/equip/headband-blue",
	"ninja/equip/headband-dark",
	"ninja/equip/headband-red",
	"ninja/equip/headband-white",
	"ninja/equip/helmet-gladiator-copper",
	"ninja/equip/helmet-gladiator-dark",
	"ninja/equip/helmet-gladiator-gold",
	"ninja/equip/helmet-gladiator-iron",
	"ninja/equip/helmet-horn-copper",
	"ninja/equip/helmet-horn-dark",
	"ninja/equip/helmet-horn-gold",
	"ninja/equip/helmet-horn-iron",
	"ninja/equip/helmet-knight-copper",
	"ninja/equip/helmet-knight-dark",
	"ninja/equip/helmet-knight-gold",
	"ninja/equip/helmet-knight-iron",
	"ninja/equip/helmet-round-copper",
	"ninja/equip/helmet-round-dark",
	"ninja/equip/helmet-round-gold",
	"ninja/equip/helmet-round-iron",
	"ninja/equip/helmet-samurai-blue",
	"ninja/equip/helmet-samurai-dark",
	"ninja/equip/helmet-samurai-iron",
	"ninja/equip/helmet-samurai-red",
	"ninja/equip/helmet-solid-copper",
	"ninja/equip/helmet-solid-dark",
	"ninja/equip/helmet-solid-gold",
	"ninja/equip/helmet-solid-iron",
	"ninja/equip/helmet-spike-copper",
	"ninja/equip/helmet-spike-dark",
	"ninja/equip/helmet-spike-gold",
	"ninja/equip/helmet-spike-iron",
	"ninja/equip/hoe",
	"ninja/equip/hood-blue",
	"ninja/equip/hood-dark",
	"ninja/equip/hood-green",
	"ninja/equip/hood-leather",
	"ninja/equip/hood-ninja-blue",
	"ninja/equip/hood-ninja-dark",
	"ninja/equip/hood-ninja-green",
	"ninja/equip/hood-ninja-leather",
	"ninja/equip/hood-ninja-red",
	"ninja/equip/hood-ninja-white",
	"ninja/equip/hood-ninja-yellow",
	"ninja/equip/hood-red",
	"ninja/equip/hood-shinobi-blue",
	"ninja/equip/hood-shinobi-brown",
	"ninja/equip/hood-shinobi-dark",
	"ninja/equip/hood-shinobi-green",
	"ninja/equip/hood-shinobi-red",
	"ninja/equip/hood-shinobi-yellow",
	"ninja/equip/hood-snow-blue",
	"ninja/equip/hood-snow-dark",
	"ninja/equip/hood-snow-green",
	"ninja/equip/hood-snow-leather",
	"ninja/equip/hood-snow-red",
	"ninja/equip/hood-snow-yellow",
	"ninja/equip/hood-white",
	"ninja/equip/hood-yellow",
	"ninja/equip/hook",
	"ninja/equip/kimono-blue",
	"ninja/equip/kimono-dark",
	"ninja/equip/kimono-green",
	"ninja/equip/kimono-purple",
	"ninja/equip/kimono-white",
	"ninja/equip/kimono-yellow",
	"ninja/equip/kunai",
	"ninja/equip/magic-sword",
	"ninja/equip/mask-frog",
	"ninja/equip/mask-frog-blue",
	"ninja/equip/mask-frog-dark",
	"ninja/equip/mask-raccoon",
	"ninja/equip/mask-raccoon-dark",
	"ninja/equip/mask-wolf-red",
	"ninja/equip/mask-wolf-white",
	"ninja/equip/mitten",
	"ninja/equip/mitten-blue",
	"ninja/equip/mitten-gray",
	"ninja/equip/mitten-leather",
	"ninja/equip/pendant-blue",
	"ninja/equip/pendant-jewel-copper",
	"ninja/equip/pendant-jewel-dark",
	"ninja/equip/pendant-jewel-gold",
	"ninja/equip/pendant-jewel-iron",
	"ninja/equip/pendant-jewel-purple",
	"ninja/equip/pendant-kunai",
	"ninja/equip/pendant-water",
	"ninja/equip/pickaxe",
	"ninja/equip/pin-copper",
	"ninja/equip/pin-dark",
	"ninja/equip/pin-gold",
	"ninja/equip/pin-iron",
	"ninja/equip/pin-purple",
	"ninja/equip/poncho-blue",
	"ninja/equip/poncho-damaged",
	"ninja/equip/poncho-dark",
	"ninja/equip/poncho-green",
	"ninja/equip/poncho-red",
	"ninja/equip/repair",
	"ninja/equip/ring-jewel-copper",
	"ninja/equip/ring-jewel-dark",
	"ninja/equip/ring-jewel-gold",
	"ninja/equip/ring-jewel-iron",
	"ninja/equip/ring-jewel-purple",
	"ninja/equip/ring-pearl-copper",
	"ninja/equip/ring-pearl-gold",
	"ninja/equip/ring-pearl-iron",
	"ninja/equip/ring-pearl-purple",
	"ninja/equip/ring-shuriken-copper",
	"ninja/equip/ring-shuriken-dark",
	"ninja/equip/ring-shuriken-gold",
	"ninja/equip/ring-shurinken-iron",
	"ninja/equip/ring-skull-dark",
	"ninja/equip/ring-skull-gold",
	"ninja/equip/ring-skull-green",
	"ninja/equip/ring-skull-purple",
	"ninja/equip/ring-spike-bramble",
	"ninja/equip/ring-spike-gold",
	"ninja/equip/ring-spike-iron",
	"ninja/equip/ring-spike-red",
	"ninja/equip/scarf-blue",
	"ninja/equip/scarf-dark",
	"ninja/equip/scarf-green",
	"ninja/equip/scarf-red",
	"ninja/equip/scarf-yellow",
	"ninja/equip/scythe",
	"ninja/equip/shield",
	"ninja/equip/shoes-black",
	"ninja/equip/shoes-copper",
	"ninja/equip/shoes-gold",
	"ninja/equip/shoes-iron",
	"ninja/equip/shoes-ninja",
	"ninja/equip/shoes-ninja-blue",
	"ninja/equip/shoes-ninja-green",
	"ninja/equip/shoes-ninja-leather",
	"ninja/equip/shoes-ninja-red",
	"ninja/equip/shoes-ninja-yellow",
	"ninja/equip/shovel",
	"ninja/equip/shuriken2",
	"ninja/equip/sickle",
	"ninja/equip/sunglasses",
	"ninja/equip/sword",
	"ninja/equip/sword2",
	"ninja/equip/tiara-copper",
	"ninja/equip/tiara-dark",
	"ninja/equip/tiara-gold",
	"ninja/equip/tiara-iron",
	"ninja/equip/tiara-jewel-copper",
	"ninja/equip/tiara-jewel-dark",
	"ninja/equip/tiara-jewel-gold",
	"ninja/equip/tiara-jewel-iron",
	"ninja/equip/tiara-jewel-purple",
	"ninja/equip/tiara-purple",
	"ninja/equip/tunic",
	"ninja/equip/tunic-damaged",
	"ninja/equip/tunic-purple",
	"ninja/equip/tunic-red",
	"ninja/equip/tunic-yellow",
	"ninja/equip/turban-blue",
	"ninja/equip/turban-dark",
	"ninja/equip/turban-white",
	"ninja/equip/turban-yellow",
	"ninja/equip/watering-can",
	"ninja/face/boy",
	"ninja/face/camouflage-green",
	"ninja/face/camouflage-red",
	"ninja/face/cave-lion",
	"ninja/face/cave-lion2",
	"ninja/face/cavegirl",
	"ninja/face/cavegirl2",
	"ninja/face/caveman",
	"ninja/face/caveman2",
	"ninja/face/child",
	"ninja/face/demon-green",
	"ninja/face/demon-red",
	"ninja/face/egg-boy",
	"ninja/face/egg-girl",
	"ninja/face/eskimo",
	"ninja/face/fighter-red",
	"ninja/face/fighter-white",
	"ninja/face/flam",
	"ninja/face/gladiator-blue",
	"ninja/face/gold-statue",
	"ninja/face/green-pig",
	"ninja/face/hunter",
	"ninja/face/inspector",
	"ninja/face/knight",
	"ninja/face/knight-gold",
	"ninja/face/lion",
	"ninja/face/lion-boy",
	"ninja/face/lion-orange",
	"ninja/face/lion-yellow",
	"ninja/face/mask-frog",
	"ninja/face/mask-gold-racoon",
	"ninja/face/mask-racoon",
	"ninja/face/master",
	"ninja/face/monk",
	"ninja/face/monk2",
	"ninja/face/monkey",
	"ninja/face/monkey-boxer-blue",
	"ninja/face/monkey-boxer-red",
	"ninja/face/ninja-blue",
	"ninja/face/ninja-blue2",
	"ninja/face/ninja-bomb",
	"ninja/face/ninja-dark",
	"ninja/face/ninja-eskimo",
	"ninja/face/ninja-fire",
	"ninja/face/ninja-gray",
	"ninja/face/ninja-green",
	"ninja/face/ninja-leaf",
	"ninja/face/ninja-mage-black",
	"ninja/face/ninja-mage-orange",
	"ninja/face/ninja-masked",
	"ninja/face/ninja-red",
	"ninja/face/ninja-red2",
	"ninja/face/ninja-thunder",
	"ninja/face/ninja-water",
	"ninja/face/ninja-yellow",
	"ninja/face/noble",
	"ninja/face/old-man",
	"ninja/face/old-man2",
	"ninja/face/old-man3",
	"ninja/face/old-woman",
	"ninja/face/pig",
	"ninja/face/princess",
	"ninja/face/red-gladiator",
	"ninja/face/red-ninja3",
	"ninja/face/robot-camouflage",
	"ninja/face/robot-green",
	"ninja/face/robot-grey",
	"ninja/face/samurai",
	"ninja/face/samurai-blue",
	"ninja/face/samurai-red",
	"ninja/face/shaman",
	"ninja/face/shaman-lion",
	"ninja/face/skeleton",
	"ninja/face/skeleton-demon",
	"ninja/face/sorcerer-black",
	"ninja/face/sorcerer-orange",
	"ninja/face/spirit",
	"ninja/face/statue",
	"ninja/face/sultan",
	"ninja/face/sultan2",
	"ninja/face/tengu",
	"ninja/face/tengu2",
	"ninja/face/vampire",
	"ninja/face/village6",
	"ninja/face/villager",
	"ninja/face/villager2",
	"ninja/face/villager3",
	"ninja/face/villager4",
	"ninja/face/villager5",
	"ninja/face/villager6",
	"ninja/face/woman",
	"ninja/food/beaf",
	"ninja/food/calamari",
	"ninja/food/cook",
	"ninja/food/dish",
	"ninja/food/fish",
	"ninja/food/fortune-cookie",
	"ninja/food/honey",
	"ninja/food/meat",
	"ninja/food/noodle",
	"ninja/food/nut",
	"ninja/food/nut2",
	"ninja/food/octopus",
	"ninja/food/onigiri",
	"ninja/food/seed-big1",
	"ninja/food/seed-big2",
	"ninja/food/seed-big3",
	"ninja/food/seed-large",
	"ninja/food/seed-large-white",
	"ninja/food/seed1",
	"ninja/food/seed2",
	"ninja/food/seed3",
	"ninja/food/shrimp",
	"ninja/food/sushi",
	"ninja/food/sushi2",
	"ninja/food/tea-leaf",
	"ninja/food/yakitori",
	"ninja/fx/aura",
	"ninja/fx/boost",
	"ninja/fx/circle-orange",
	"ninja/fx/circle-spark",
	"ninja/fx/circle-spark2",
	"ninja/fx/circle-white",
	"ninja/fx/circular-slash",
	"ninja/fx/claw",
	"ninja/fx/claw-double",
	"ninja/fx/cut",
	"ninja/fx/cut-double",
	"ninja/fx/cut-x",
	"ninja/fx/explosion",
	"ninja/fx/flam",
	"ninja/fx/ice",
	"ninja/fx/ice-b",
	"ninja/fx/ice-flake",
	"ninja/fx/kunai",
	"ninja/fx/particle-bamboo",
	"ninja/fx/particle-clouds",
	"ninja/fx/particle-fire",
	"ninja/fx/particle-grass",
	"ninja/fx/particle-leaf",
	"ninja/fx/particle-leaf-pink",
	"ninja/fx/particle-rain",
	"ninja/fx/particle-rain-on-floor",
	"ninja/fx/particle-rock",
	"ninja/fx/particle-rock-gray",
	"ninja/fx/particle-snow",
	"ninja/fx/particle-spark",
	"ninja/fx/particle-vase",
	"ninja/fx/particle-wood",
	"ninja/fx/plant",
	"ninja/fx/plant-b",
	"ninja/fx/projectile-arrow",
	"ninja/fx/projectile-big-energy-ball",
	"ninja/fx/projectile-big-kunai",
	"ninja/fx/projectile-big-shuriken",
	"ninja/fx/projectile-canon-ball",
	"ninja/fx/projectile-energy-ball",
	"ninja/fx/projectile-fireball",
	"ninja/fx/projectile-ice-spike",
	"ninja/fx/projectile-kunai",
	"ninja/fx/projectile-plant-spike",
	"ninja/fx/projectile-rock",
	"ninja/fx/projectile-shuriken",
	"ninja/fx/projectile-shuriken-magic",
	"ninja/fx/rock",
	"ninja/fx/rock-b",
	"ninja/fx/rock-spike",
	"ninja/fx/shield-blue",
	"ninja/fx/shield-yellow",
	"ninja/fx/shuriken",
	"ninja/fx/slash-arc",
	"ninja/fx/slash-circular",
	"ninja/fx/slash-curved",
	"ninja/fx/slash-double-curved",
	"ninja/fx/slash-multi",
	"ninja/fx/slash-slash01",
	"ninja/fx/slash-slash02",
	"ninja/fx/slash-slash03",
	"ninja/fx/smoke",
	"ninja/fx/smoke-circular",
	"ninja/fx/spark",
	"ninja/fx/spirit",
	"ninja/fx/spirit-blue",
	"ninja/fx/spirit-double",
	"ninja/fx/thunder",
	"ninja/fx/water",
	"ninja/fx/water-pillar",
	"ninja/item/alchemy-circle",
	"ninja/item/arrow",
	"ninja/item/bag",
	"ninja/item/bar-copper",
	"ninja/item/bar-gold",
	"ninja/item/bar-iron",
	"ninja/item/bar-mithril",
	"ninja/item/bar-purple",
	"ninja/item/bar-silver",
	"ninja/item/big-treasure-chest",
	"ninja/item/bomb",
	"ninja/item/book",
	"ninja/item/branch",
	"ninja/item/bush",
	"ninja/item/caltrop",
	"ninja/item/clover",
	"ninja/item/coin2",
	"ninja/item/crate-dynamite",
	"ninja/item/crate-empty",
	"ninja/item/dice-20",
	"ninja/item/dice-4",
	"ninja/item/dice-6",
	"ninja/item/dice-8",
	"ninja/item/downgrade",
	"ninja/item/dynamite",
	"ninja/item/empty-pot",
	"ninja/item/explosion",
	"ninja/item/feather",
	"ninja/item/gem-green",
	"ninja/item/gem-purple",
	"ninja/item/gem-red",
	"ninja/item/gem-yellow",
	"ninja/item/gold-coin",
	"ninja/item/gold-cup",
	"ninja/item/gold-key",
	"ninja/item/gourd",
	"ninja/item/grass",
	"ninja/item/heal",
	"ninja/item/heart",
	"ninja/item/hit",
	"ninja/item/hourglass",
	"ninja/item/interact",
	"ninja/item/interact2",
	"ninja/item/kunai",
	"ninja/item/letter",
	"ninja/item/letter2",
	"ninja/item/letter3",
	"ninja/item/life-pot",
	"ninja/item/little-treasure-chest",
	"ninja/item/log",
	"ninja/item/medipack",
	"ninja/item/milk-pot",
	"ninja/item/mirror",
	"ninja/item/money",
	"ninja/item/money-bag",
	"ninja/item/moon",
	"ninja/item/note",
	"ninja/item/pan-flute",
	"ninja/item/paper",
	"ninja/item/plant",
	"ninja/item/pot",
	"ninja/item/punch",
	"ninja/item/resource-water",
	"ninja/item/rock",
	"ninja/item/scroll",
	"ninja/item/scroll-empty",
	"ninja/item/scroll-fire",
	"ninja/item/scroll-ice",
	"ninja/item/scroll-plant",
	"ninja/item/scroll-rock",
	"ninja/item/scroll-thunder",
	"ninja/item/shuriken",
	"ninja/item/silver-coin",
	"ninja/item/silver-cup",
	"ninja/item/silver-key",
	"ninja/item/skull",
	"ninja/item/stamp",
	"ninja/item/sun",
	"ninja/item/talk",
	"ninja/item/upgrade",
	"ninja/item/vision",
	"ninja/item/water",
	"ninja/item/water-canon",
	"ninja/item/water-pot",
	"ninja/monster-face/axolot",
	"ninja/monster-face/axolot-blue",
	"ninja/monster-face/bamboo",
	"ninja/monster-face/bamboo-yellow",
	"ninja/monster-face/bear",
	"ninja/monster-face/beast",
	"ninja/monster-face/beast2",
	"ninja/monster-face/blue-bat",
	"ninja/monster-face/butterfly",
	"ninja/monster-face/butterfly-blue",
	"ninja/monster-face/cyclope",
	"ninja/monster-face/cyclope2",
	"ninja/monster-face/dragon",
	"ninja/monster-face/dragon-yellow",
	"ninja/monster-face/eye",
	"ninja/monster-face/eye2",
	"ninja/monster-face/fish",
	"ninja/monster-face/fish-red",
	"ninja/monster-face/flam",
	"ninja/monster-face/flam2",
	"ninja/monster-face/gold-racoon",
	"ninja/monster-face/green-octopus",
	"ninja/monster-face/grey-trex",
	"ninja/monster-face/heart-green",
	"ninja/monster-face/heart-red",
	"ninja/monster-face/kappa-green",
	"ninja/monster-face/kappa-red",
	"ninja/monster-face/lantern-green",
	"ninja/monster-face/lantern-red",
	"ninja/monster-face/larva",
	"ninja/monster-face/larva2",
	"ninja/monster-face/lizard",
	"ninja/monster-face/lizard2",
	"ninja/monster-face/mole",
	"ninja/monster-face/mole2",
	"ninja/monster-face/mollusc",
	"ninja/monster-face/mollusc2",
	"ninja/monster-face/mouse",
	"ninja/monster-face/mouse-black",
	"ninja/monster-face/mushroom",
	"ninja/monster-face/mushroom2",
	"ninja/monster-face/octopus",
	"ninja/monster-face/octopus2",
	"ninja/monster-face/owl",
	"ninja/monster-face/owl2",
	"ninja/monster-face/panda",
	"ninja/monster-face/racoon",
	"ninja/monster-face/red-octopus",
	"ninja/monster-face/reptile",
	"ninja/monster-face/reptile2",
	"ninja/monster-face/skull",
	"ninja/monster-face/skull-blue",
	"ninja/monster-face/slime",
	"ninja/monster-face/slime2",
	"ninja/monster-face/slime3",
	"ninja/monster-face/slime4",
	"ninja/monster-face/snake",
	"ninja/monster-face/snake2",
	"ninja/monster-face/snake3",
	"ninja/monster-face/snake4",
	"ninja/monster-face/spider-red",
	"ninja/monster-face/spider-yellow",
	"ninja/monster-face/spirit",
	"ninja/monster-face/spirit2",
	"ninja/monster-face/trex",
	"ninja/monster-face/yellows-bat",
	"ninja/monster/axolot",
	"ninja/monster/axolot-blue",
	"ninja/monster/bamboo",
	"ninja/monster/bamboo-yellow",
	"ninja/monster/bear",
	"ninja/monster/beast",
	"ninja/monster/beast2",
	"ninja/monster/blue-bat",
	"ninja/monster/butterfly",
	"ninja/monster/butterfly-blue",
	"ninja/monster/cyclope",
	"ninja/monster/cyclope2",
	"ninja/monster/dragon",
	"ninja/monster/dragon-yellow",
	"ninja/monster/eye",
	"ninja/monster/eye2",
	"ninja/monster/fish",
	"ninja/monster/fish-red",
	"ninja/monster/flam",
	"ninja/monster/flam2",
	"ninja/monster/gold-racoon",
	"ninja/monster/green-octopus",
	"ninja/monster/grey-trex",
	"ninja/monster/heart-green",
	"ninja/monster/heart-red",
	"ninja/monster/kappa-green",
	"ninja/monster/kappa-red",
	"ninja/monster/lantern-green",
	"ninja/monster/lantern-red",
	"ninja/monster/larva",
	"ninja/monster/larva2",
	"ninja/monster/lizard",
	"ninja/monster/lizard2",
	"ninja/monster/mole",
	"ninja/monster/mole2",
	"ninja/monster/mollusc",
	"ninja/monster/mollusc2",
	"ninja/monster/mouse",
	"ninja/monster/mouse-black",
	"ninja/monster/mushroom",
	"ninja/monster/mushroom2",
	"ninja/monster/octopus",
	"ninja/monster/octopus2",
	"ninja/monster/owl",
	"ninja/monster/owl2",
	"ninja/monster/panda",
	"ninja/monster/racoon",
	"ninja/monster/red-octopus",
	"ninja/monster/reptile",
	"ninja/monster/reptile2",
	"ninja/monster/skull",
	"ninja/monster/skull-blue",
	"ninja/monster/slime",
	"ninja/monster/slime2",
	"ninja/monster/slime3",
	"ninja/monster/slime4",
	"ninja/monster/snake",
	"ninja/monster/snake2",
	"ninja/monster/snake3",
	"ninja/monster/snake4",
	"ninja/monster/spider-red",
	"ninja/monster/spider-yellow",
	"ninja/monster/spirit",
	"ninja/monster/spirit2",
	"ninja/monster/trex",
	"ninja/monster/yellows-bat",
	"ninja/tiles-dungeon",
	"ninja/tiles-field",
	"ninja/tiles/bed",
	"ninja/tiles/camp",
	"ninja/tiles/desert",
	"ninja/tiles/dungeon",
	"ninja/tiles/element",
	"ninja/tiles/elements",
	"ninja/tiles/field",
	"ninja/tiles/floor-b",
	"ninja/tiles/floor-detail",
	"ninja/tiles/floor1",
	"ninja/tiles/floor2",
	"ninja/tiles/hole",
	"ninja/tiles/house1",
	"ninja/tiles/house2",
	"ninja/tiles/house3",
	"ninja/tiles/interior-floor1",
	"ninja/tiles/interior-floor2",
	"ninja/tiles/logic",
	"ninja/tiles/nature1",
	"ninja/tiles/nature2",
	"ninja/tiles/pipes",
	"ninja/tiles/relief",
	"ninja/tiles/relief-detail",
	"ninja/tiles/temple1",
	"ninja/tiles/temple2",
	"ninja/tiles/towers",
	"ninja/tiles/village-abandoned",
	"ninja/tiles/volcan",
	"ninja/tiles/volcano",
	"ninja/tiles/wall-simple",
	"ninja/tiles/water1",
	"ninja/tiles/water2",
	"ninja/tiles/world-map1",
	"ninja/tiles/world-map2",
	"ninja/ui/button-a-disabled",
	"ninja/ui/button-a-hovered",
	"ninja/ui/button-a-idle",
	"ninja/ui/button-a-pressed",
	"ninja/ui/button-b-disabled",
	"ninja/ui/button-b-hovered",
	"ninja/ui/button-b-idle",
	"ninja/ui/button-b-pressed",
	"ninja/ui/button-x-disabled",
	"ninja/ui/button-x-hovered",
	"ninja/ui/button-x-idle",
	"ninja/ui/button-x-pressed",
	"ninja/ui/button-y-button-y",
	"ninja/ui/button-y-disabled",
	"ninja/ui/button-y-hovered",
	"ninja/ui/button-y-pressed",
	"ninja/ui/dialog-choice-box",
	"ninja/ui/dialog-dialog-box",
	"ninja/ui/dialog-dialog-box-faceset",
	"ninja/ui/dialog-dialog-info",
	"ninja/ui/dialog-dialogue-box-simple",
	"ninja/ui/dialog-faceset-box",
	"ninja/ui/dialog-no-button",
	"ninja/ui/dialog-yes-button",
	"ninja/ui/emote-1",
	"ninja/ui/emote-10",
	"ninja/ui/emote-11",
	"ninja/ui/emote-12",
	"ninja/ui/emote-13",
	"ninja/ui/emote-14",
	"ninja/ui/emote-15",
	"ninja/ui/emote-16",
	"ninja/ui/emote-17",
	"ninja/ui/emote-18",
	"ninja/ui/emote-19",
	"ninja/ui/emote-2",
	"ninja/ui/emote-20",
	"ninja/ui/emote-21",
	"ninja/ui/emote-22",
	"ninja/ui/emote-23",
	"ninja/ui/emote-24",
	"ninja/ui/emote-25",
	"ninja/ui/emote-26",
	"ninja/ui/emote-27",
	"ninja/ui/emote-28",
	"ninja/ui/emote-29",
	"ninja/ui/emote-3",
	"ninja/ui/emote-30",
	"ninja/ui/emote-4",
	"ninja/ui/emote-5",
	"ninja/ui/emote-6",
	"ninja/ui/emote-7",
	"ninja/ui/emote-8",
	"ninja/ui/emote-9",
	"ninja/ui/gamepad-button-down",
	"ninja/ui/gamepad-button-lb",
	"ninja/ui/gamepad-button-left",
	"ninja/ui/gamepad-button-lt",
	"ninja/ui/gamepad-button-minus",
	"ninja/ui/gamepad-button-plus",
	"ninja/ui/gamepad-button-rb",
	"ninja/ui/gamepad-button-right",
	"ninja/ui/gamepad-button-rt",
	"ninja/ui/gamepad-button-up",
	"ninja/ui/gamepad-dpad",
	"ninja/ui/gamepad-dpad-down",
	"ninja/ui/gamepad-dpad-left",
	"ninja/ui/gamepad-dpad-right",
	"ninja/ui/gamepad-dpad-up",
	"ninja/ui/gamepad-joystick-left",
	"ninja/ui/gamepad-joystick-left-pressed",
	"ninja/ui/gamepad-joystick-right",
	"ninja/ui/gamepad-joystick-right-pressed",
	"ninja/ui/gamepad-select",
	"ninja/ui/gamepad-start",
	"ninja/ui/heart",
	"ninja/ui/heart-2",
	"ninja/ui/heart-3",
	"ninja/ui/input-icon-gamepad",
	"ninja/ui/input-icon-keyboard",
	"ninja/ui/input-icon-mouse",
	"ninja/ui/items-and-weapon-amulet",
	"ninja/ui/items-and-weapon-amulet-disabled",
	"ninja/ui/items-and-weapon-armor",
	"ninja/ui/items-and-weapon-armor-disabled",
	"ninja/ui/items-and-weapon-arrow",
	"ninja/ui/items-and-weapon-arrow-disabled",
	"ninja/ui/items-and-weapon-boot",
	"ninja/ui/items-and-weapon-boot-disabled",
	"ninja/ui/items-and-weapon-guard",
	"ninja/ui/items-and-weapon-guard-disabled",
	"ninja/ui/items-and-weapon-helmet",
	"ninja/ui/items-and-weapon-helmet-disabled",
	"ninja/ui/items-and-weapon-hook",
	"ninja/ui/items-and-weapon-hook-disabled",
	"ninja/ui/items-and-weapon-kunai",
	"ninja/ui/items-and-weapon-kunai-disabled",
	"ninja/ui/items-and-weapon-money",
	"ninja/ui/items-and-weapon-money-disabled",
	"ninja/ui/items-and-weapon-ring",
	"ninja/ui/items-and-weapon-ring-disabled",
	"ninja/ui/items-and-weapon-scroll",
	"ninja/ui/items-and-weapon-scroll-disabled",
	"ninja/ui/items-and-weapon-shuriken",
	"ninja/ui/items-and-weapon-shuriken-disabled",
	"ninja/ui/job-and-action-cook",
	"ninja/ui/job-and-action-cook-disabled",
	"ninja/ui/job-and-action-dish",
	"ninja/ui/job-and-action-dish-disabled",
	"ninja/ui/job-and-action-harvest",
	"ninja/ui/job-and-action-harvest-disabled",
	"ninja/ui/job-and-action-interact",
	"ninja/ui/job-and-action-interact-disabled",
	"ninja/ui/job-and-action-mine",
	"ninja/ui/job-and-action-mine-disabled",
	"ninja/ui/job-and-action-plant",
	"ninja/ui/job-and-action-plant-disabled",
	"ninja/ui/job-and-action-potion",
	"ninja/ui/job-and-action-potion-disabled",
	"ninja/ui/job-and-action-punch",
	"ninja/ui/job-and-action-punch-disabled",
	"ninja/ui/job-and-action-repair",
	"ninja/ui/job-and-action-repair-disabled",
	"ninja/ui/job-and-action-sing",
	"ninja/ui/job-and-action-sing-disabled",
	"ninja/ui/job-and-action-talk",
	"ninja/ui/job-and-action-talk-disabled",
	"ninja/ui/job-and-action-water",
	"ninja/ui/job-and-action-water-disabled",
	"ninja/ui/key-0",
	"ninja/ui/key-1",
	"ninja/ui/key-2",
	"ninja/ui/key-3",
	"ninja/ui/key-4",
	"ninja/ui/key-5",
	"ninja/ui/key-6",
	"ninja/ui/key-7",
	"ninja/ui/key-8",
	"ninja/ui/key-9",
	"ninja/ui/key-a",
	"ninja/ui/key-alt",
	"ninja/ui/key-b",
	"ninja/ui/key-c",
	"ninja/ui/key-ctrl",
	"ninja/ui/key-d",
	"ninja/ui/key-delete",
	"ninja/ui/key-down",
	"ninja/ui/key-e",
	"ninja/ui/key-enter",
	"ninja/ui/key-escape",
	"ninja/ui/key-f",
	"ninja/ui/key-f1",
	"ninja/ui/key-f10",
	"ninja/ui/key-f11",
	"ninja/ui/key-f12",
	"ninja/ui/key-f2",
	"ninja/ui/key-f3",
	"ninja/ui/key-f4",
	"ninja/ui/key-f5",
	"ninja/ui/key-f6",
	"ninja/ui/key-f7",
	"ninja/ui/key-f8",
	"ninja/ui/key-f9",
	"ninja/ui/key-g",
	"ninja/ui/key-h",
	"ninja/ui/key-i",
	"ninja/ui/key-j",
	"ninja/ui/key-k",
	"ninja/ui/key-l",
	"ninja/ui/key-left",
	"ninja/ui/key-m",
	"ninja/ui/key-n",
	"ninja/ui/key-o",
	"ninja/ui/key-p",
	"ninja/ui/key-q",
	"ninja/ui/key-r",
	"ninja/ui/key-right",
	"ninja/ui/key-s",
	"ninja/ui/key-shift",
	"ninja/ui/key-space",
	"ninja/ui/key-t",
	"ninja/ui/key-tab",
	"ninja/ui/key-u",
	"ninja/ui/key-up",
	"ninja/ui/key-v",
	"ninja/ui/key-w",
	"ninja/ui/key-x",
	"ninja/ui/key-y",
	"ninja/ui/key-z",
	"ninja/ui/meteo-moon",
	"ninja/ui/meteo-moon-disabled",
	"ninja/ui/meteo-rain",
	"ninja/ui/meteo-rain-disabled",
	"ninja/ui/meteo-snow",
	"ninja/ui/meteo-snow-disabled",
	"ninja/ui/meteo-sun",
	"ninja/ui/meteo-sun-disabled",
	"ninja/ui/mouse-mouse",
	"ninja/ui/mouse-mouse-button-left",
	"ninja/ui/mouse-mouse-button-middle",
	"ninja/ui/mouse-mouse-button-right",
	"ninja/ui/mouse-mouse-disabled",
	"ninja/ui/mouse-mouse-wheel-down",
	"ninja/ui/mouse-mouse-wheel-up",
	"ninja/ui/receptacle-icon-heart",
	"ninja/ui/receptacle-life-bar-mini-progress",
	"ninja/ui/receptacle-life-bar-mini-under",
	"ninja/ui/receptacle-rectangle-ammo-skill",
	"ninja/ui/receptacle-rectangle-ammo-special",
	"ninja/ui/receptacle-rectangle-ammokunai",
	"ninja/ui/receptacle-rectangle-background-bag",
	"ninja/ui/receptacle-rectangle-background-bamboo",
	"ninja/ui/receptacle-rectangle-background-bottle",
	"ninja/ui/receptacle-rectangle-background-scroll",
	"ninja/ui/receptacle-rectangle-background-wood",
	"ninja/ui/receptacle-rectangle-progress-health",
	"ninja/ui/receptacle-rectangle-progress-white",
	"ninja/ui/receptacle-sphere-background-bamboo",
	"ninja/ui/receptacle-sphere-background-flask",
	"ninja/ui/receptacle-sphere-background-iron",
	"ninja/ui/receptacle-sphere-background-iron2",
	"ninja/ui/receptacle-sphere-background-metal",
	"ninja/ui/receptacle-sphere-background-red",
	"ninja/ui/receptacle-sphere-background-wood",
	"ninja/ui/receptacle-sphere-over",
	"ninja/ui/receptacle-sphere-progress-black",
	"ninja/ui/receptacle-sphere-progress-green",
	"ninja/ui/receptacle-sphere-progress-health",
	"ninja/ui/receptacle-sphere-progress-mana",
	"ninja/ui/receptacle-sphere-progress-purple",
	"ninja/ui/receptacle-sphere-progress-white",
	"ninja/ui/receptacle-sphere-progress-yellow",
	"ninja/ui/spell-alchemy",
	"ninja/ui/spell-alchemy-disabled",
	"ninja/ui/spell-attack-upgrade",
	"ninja/ui/spell-attack-upgrade-disabled",
	"ninja/ui/spell-book-darkness",
	"ninja/ui/spell-book-darkness-disabled",
	"ninja/ui/spell-book-death",
	"ninja/ui/spell-book-death-disabled",
	"ninja/ui/spell-book-fire",
	"ninja/ui/spell-book-fire-disabled",
	"ninja/ui/spell-book-ice",
	"ninja/ui/spell-book-ice-disabled",
	"ninja/ui/spell-book-light",
	"ninja/ui/spell-book-light-disabled",
	"ninja/ui/spell-book-plant",
	"ninja/ui/spell-book-plant-disabled",
	"ninja/ui/spell-book-rock",
	"ninja/ui/spell-book-rock-disabled",
	"ninja/ui/spell-book-thunder",
	"ninja/ui/spell-book-thunder-disabled",
	"ninja/ui/spell-book-wind",
	"ninja/ui/spell-book-wind-disabled",
	"ninja/ui/spell-camouflage",
	"ninja/ui/spell-camouflage-disabled",
	"ninja/ui/spell-counter",
	"ninja/ui/spell-counter-disabled",
	"ninja/ui/spell-cut",
	"ninja/ui/spell-cut-disabled",
	"ninja/ui/spell-death",
	"ninja/ui/spell-death-disabled",
	"ninja/ui/spell-defense-upgrade",
	"ninja/ui/spell-defense-upgrade-disabled",
	"ninja/ui/spell-downgrade",
	"ninja/ui/spell-downgrade-disabled",
	"ninja/ui/spell-explosion",
	"ninja/ui/spell-explosion-disabled",
	"ninja/ui/spell-fireball",
	"ninja/ui/spell-fireball-disabled",
	"ninja/ui/spell-heal",
	"ninja/ui/spell-heal-disabled",
	"ninja/ui/spell-luck-upgrade",
	"ninja/ui/spell-luck-upgrade-disabled",
	"ninja/ui/spell-magic-weapon",
	"ninja/ui/spell-magic-weapon-disabled",
	"ninja/ui/spell-mist",
	"ninja/ui/spell-mist-disabled",
	"ninja/ui/spell-necromancy",
	"ninja/ui/spell-necromancy-disabled",
	"ninja/ui/spell-orb-darkness",
	"ninja/ui/spell-orb-disabled",
	"ninja/ui/spell-orb-fire",
	"ninja/ui/spell-orb-light",
	"ninja/ui/spell-orb-plant",
	"ninja/ui/spell-orb-water",
	"ninja/ui/spell-permutation",
	"ninja/ui/spell-permutation-disabled",
	"ninja/ui/spell-rock-spike",
	"ninja/ui/spell-rock-spike-disabled",
	"ninja/ui/spell-upgrade",
	"ninja/ui/spell-upgrade-disabled",
	"ninja/ui/spell-vision",
	"ninja/ui/spell-vision-disabled",
	"ninja/ui/spell-water-canon",
	"ninja/ui/spell-water-canon-disabled",
	"ninja/ui/theme-wood-arrow-left",
	"ninja/ui/theme-wood-arrow-left-hover",
	"ninja/ui/theme-wood-arrow-right",
	"ninja/ui/theme-wood-arrow-right-hover",
	"ninja/ui/theme-wood-button-checked",
	"ninja/ui/theme-wood-button-checked-disabled",
	"ninja/ui/theme-wood-button-disabled",
	"ninja/ui/theme-wood-button-hover",
	"ninja/ui/theme-wood-button-normal",
	"ninja/ui/theme-wood-button-pressed",
	"ninja/ui/theme-wood-button-unchecked",
	"ninja/ui/theme-wood-button-unchecked-disabled",
	"ninja/ui/theme-wood-checked",
	"ninja/ui/theme-wood-checked-disabled",
	"ninja/ui/theme-wood-h-slidder-grabber",
	"ninja/ui/theme-wood-h-slidder-grabber-disabled",
	"ninja/ui/theme-wood-h-slidder-grabber-hover",
	"ninja/ui/theme-wood-inventory-cell",
	"ninja/ui/theme-wood-nine-path-bg",
	"ninja/ui/theme-wood-nine-path-bg-2",
	"ninja/ui/theme-wood-nine-path-focus",
	"ninja/ui/theme-wood-nine-path-panel",
	"ninja/ui/theme-wood-nine-path-panel-2",
	"ninja/ui/theme-wood-nine-path-panel-3",
	"ninja/ui/theme-wood-nine-path-panel-disabled",
	"ninja/ui/theme-wood-nine-path-panel-interior",
	"ninja/ui/theme-wood-radio-checked",
	"ninja/ui/theme-wood-radio-checked-disabled",
	"ninja/ui/theme-wood-radio-unchecked",
	"ninja/ui/theme-wood-radio-unchecked-disabled",
	"ninja/ui/theme-wood-slider-progress",
	"ninja/ui/theme-wood-slider-progress-hover",
	"ninja/ui/theme-wood-tab",
	"ninja/ui/theme-wood-tab-disabled",
	"ninja/ui/theme-wood-tab-hover",
	"ninja/ui/theme-wood-tab-selected",
	"ninja/ui/theme-wood-tab-unselected",
	"ninja/ui/theme-wood-unchecked",
	"ninja/ui/theme-wood-unchecked-disabled",
	"ninja/ui/theme-wood-v-slidder-grabber",
	"ninja/ui/theme-wood-v-slidder-grabber-disabled",
	"ninja/ui/theme-wood-v-slidder-grabber-hover",
	"ninja/ui/ui-arrow",
	"ninja/vehicle/boat",
	"ninja/vehicle/crane",
	"ninja/vehicle/fish-net",
	"ninja/vehicle/fish-net-full",
	"ninja/vehicle/sail",
	"ninja/weapon/axe",
	"ninja/weapon/axe-in-hand",
	"ninja/weapon/axe-tool",
	"ninja/weapon/axe-tool-in-hand",
	"ninja/weapon/big-sword",
	"ninja/weapon/big-sword-in-hand",
	"ninja/weapon/bone",
	"ninja/weapon/bone-in-hand",
	"ninja/weapon/book",
	"ninja/weapon/book-in-hand",
	"ninja/weapon/bow",
	"ninja/weapon/bow-arrow",
	"ninja/weapon/bow2",
	"ninja/weapon/bow2-arrow",
	"ninja/weapon/club",
	"ninja/weapon/club-in-hand",
	"ninja/weapon/fishing-rod",
	"ninja/weapon/fork",
	"ninja/weapon/fork-in-hand",
	"ninja/weapon/hammer",
	"ninja/weapon/hammer-in-hand",
	"ninja/weapon/katana",
	"ninja/weapon/katana-in-hand",
	"ninja/weapon/lance",
	"ninja/weapon/lance-in-hand",
	"ninja/weapon/lance2",
	"ninja/weapon/lance2-in-hand",
	"ninja/weapon/magic-wand",
	"ninja/weapon/magic-wand-in-hand",
	"ninja/weapon/ninjaku",
	"ninja/weapon/ninjaku-in-hand",
	"ninja/weapon/pickaxe",
	"ninja/weapon/pickaxe-in-hand",
	"ninja/weapon/rapier",
	"ninja/weapon/rapier-in-hand",
	"ninja/weapon/sai",
	"ninja/weapon/sai-in-hand",
	"ninja/weapon/stick",
	"ninja/weapon/stick-in-hand",
	"ninja/weapon/sword",
	"ninja/weapon/sword-in-hand",
	"ninja/weapon/sword2",
	"ninja/weapon/sword2-in-hand",
	"ninja/weapon/whip",
	"ninja/weapon/whip-in-hand",
	"shmup/ship/0",
	"shmup/ship/1",
	"shmup/ship/10",
	"shmup/ship/11",
	"shmup/ship/12",
	"shmup/ship/13",
	"shmup/ship/14",
	"shmup/ship/15",
	"shmup/ship/16",
	"shmup/ship/17",
	"shmup/ship/18",
	"shmup/ship/19",
	"shmup/ship/2",
	"shmup/ship/20",
	"shmup/ship/21",
	"shmup/ship/22",
	"shmup/ship/23",
	"shmup/ship/3",
	"shmup/ship/4",
	"shmup/ship/5",
	"shmup/ship/6",
	"shmup/ship/7",
	"shmup/ship/8",
	"shmup/ship/9",
	"shmup/tiles",
	"space/fx/3",
	"space/fx/5",
	"space/fx/shield-1",
	"space/fx/shield-2",
	"space/hud/energy-bar",
	"space/hud/energy-bar-fill",
	"space/hud/health-bar",
	"space/hud/health-bar-fill",
	"space/hud/life-empty",
	"space/hud/life-full",
	"space/hud/lives-icon",
	"space/hud/number",
	"space/item/ball",
	"space/item/bomb",
	"space/item/bubble",
	"space/item/crate-1",
	"space/item/crate-2",
	"space/item/gem-1",
	"space/item/gem-2",
	"space/item/gem-3",
	"space/item/gem-4",
	"space/item/power-up-1",
	"space/item/power-up-2",
	"space/item/power-up-3",
	"space/item/power-up-4",
	"space/item/power-up-5",
	"space/item/rocket-1",
	"space/item/rocket-2",
	"space/obj/black-hole",
	"space/obj/meteor-1",
	"space/obj/meteor-2",
	"space/obj/meteor-3",
	"space/obj/meteor-4",
	"space/obj/meteor-5",
	"space/obj/moon",
	"space/obj/planet-1",
	"space/obj/planet-2",
	"space/obj/star-1",
	"space/obj/star-2",
	"space/ship/1",
	"space/ship/10",
	"space/ship/2",
	"space/ship/3",
	"space/ship/4",
	"space/ship/5",
	"space/ship/6",
	"space/ship/7",
	"space/ship/8",
	"space/ship/9",
	"space/shot/1",
	"space/shot/10",
	"space/shot/11",
	"space/shot/12",
	"space/shot/2",
	"space/shot/3",
	"space/shot/4",
	"space/shot/5",
	"space/shot/6",
	"space/shot/7",
	"space/shot/8",
	"space/shot/9",
	"space/tiles",
	"sunny/bg/back",
	"sunny/bg/middle",
	"sunny/enemy/eagle-attack",
	"sunny/enemy/frog-idle",
	"sunny/enemy/frog-jump",
	"sunny/enemy/opossum",
	"sunny/fox/climb",
	"sunny/fox/crouch",
	"sunny/fox/dizzy",
	"sunny/fox/hurt",
	"sunny/fox/hurt2",
	"sunny/fox/idle",
	"sunny/fox/jump",
	"sunny/fox/look-up",
	"sunny/fox/roll",
	"sunny/fox/run",
	"sunny/fox/victory",
	"sunny/fox/wall-grab",
	"sunny/fx/enemy-death",
	"sunny/fx/item-feedback",
	"sunny/item/cherry",
	"sunny/item/gem",
	"sunny/prop/big-crate",
	"sunny/prop/block",
	"sunny/prop/block-big",
	"sunny/prop/bush",
	"sunny/prop/crank-down",
	"sunny/prop/crank-up",
	"sunny/prop/crate",
	"sunny/prop/door",
	"sunny/prop/door-opened",
	"sunny/prop/face-block",
	"sunny/prop/house",
	"sunny/prop/palm",
	"sunny/prop/pine",
	"sunny/prop/plant-house",
	"sunny/prop/platform-long",
	"sunny/prop/rock",
	"sunny/prop/rock-1",
	"sunny/prop/rock-2",
	"sunny/prop/shrooms",
	"sunny/prop/sign",
	"sunny/prop/skulls",
	"sunny/prop/small-platform",
	"sunny/prop/spike-skull",
	"sunny/prop/spikes",
	"sunny/prop/spikes-top",
	"sunny/prop/straw-house",
	"sunny/prop/tree",
	"sunny/prop/tree-house",
	"sunny/prop/wooden-house",
	"sunny/tiles",
	"tiny/battle",
	"tiny/dungeon",
	"tiny/ski",
	"tiny/town"
];
new Set(BUILTIN_ASSET_NAMES);
new RegExp(`^(${[
	"if",
	"elif",
	"else",
	"for",
	"while",
	"def",
	"class",
	"try",
	"except",
	"finally",
	"with"
].join("|")})(\\s|$|\\()`);
/**
* CircuitBoy で使えない / 推奨しないモジュール (import 時に warning)。
* 未知のモジュールは SD の /lib に置いた自作ライブラリかもしれないので警告しない。
* 補完側の一覧は editorUtils.ts の MP_IMPORT_MODULES。
*/
var NET_ALTERNATIVE = ["Wi-Fi は OS が管理しています。通信は cb_http_get() / cb_http_post() / cb_dashboard_put() を使ってください", "Wi-Fi is managed by the OS. Use cb_http_get() / cb_http_post() / cb_dashboard_put() for networking"];
var OS_FILE_ALTERNATIVE = ["SD のファイル操作に対応していません。ファイルの読み書きは組み込みの open() を使ってください", "does not support SD file operations here. Use the built-in open() to read and write files"];
var noModule = (m) => [`実機に ${m} モジュールはありません。${NET_ALTERNATIVE[0]}`, `There is no ${m} module on the device. ${NET_ALTERNATIVE[1]}`];
var noFileOps = (m) => [`${m} モジュールは ${OS_FILE_ALTERNATIVE[0]}`, `The ${m} module ${OS_FILE_ALTERNATIVE[1]}`];
noModule("network"), noModule("socket"), noModule("requests"), noModule("urequests"), noModule("ssl"), noModule("tls"), noModule("espnow"), noModule("webrepl"), noFileOps("vfs");
var fn = (required = [], optional = [], returns) => ({
	required,
	optional,
	positionalOnly: true,
	returns
});
var CB_FUNCTION_SPECS = {
	cb_cls: fn([], ["color"]),
	cb_draw_pixel: fn(["x", "y"], ["color"]),
	cb_draw_line: fn([
		"x1",
		"y1",
		"x2",
		"y2"
	], ["color"]),
	cb_draw_rect: fn([
		"x",
		"y",
		"w",
		"h"
	], ["color"]),
	cb_fill_rect: fn([
		"x",
		"y",
		"w",
		"h"
	], ["color"]),
	cb_draw_circle: fn([
		"x",
		"y",
		"r"
	], ["color"]),
	cb_fill_circle: fn([
		"x",
		"y",
		"r"
	], ["color"]),
	cb_draw_triangle: fn([
		"x1",
		"y1",
		"x2",
		"y2",
		"x3",
		"y3"
	], ["color"]),
	cb_fill_triangle: fn([
		"x1",
		"y1",
		"x2",
		"y2",
		"x3",
		"y3"
	], ["color"]),
	cb_screen: {
		...fn([], [
			"mode",
			"color",
			"rotate"
		]),
		positionalOnly: false
	},
	cb_screen_auto_off: fn([], ["enable"]),
	cb_text: fn([
		"x",
		"y",
		"text"
	], [
		"color",
		"size",
		"bg_color"
	]),
	cb_set_text: fn([
		"x",
		"y",
		"text"
	], [
		"color",
		"size",
		"bg_color"
	]),
	cb_sprite: fn(["id", "data"]),
	cb_sprite_draw: fn([
		"id",
		"x",
		"y"
	], ["frame", "flags"]),
	cb_sprite_rotate: fn([
		"id",
		"cx",
		"cy",
		"angle"
	], [
		"scale",
		"frame",
		"flags"
	]),
	cb_sprite_w: fn(["id"]),
	cb_sprite_h: fn(["id"]),
	cb_sprite_hit: fn([
		"id1",
		"x1",
		"y1",
		"id2",
		"x2",
		"y2"
	], [
		"frame1",
		"flags1",
		"frame2",
		"flags2"
	], "bool"),
	cb_tilemap: fn([
		"id",
		"data",
		"tiles_or_cols"
	], ["rows"]),
	cb_tile: fn(["x", "y"]),
	cb_tile_hit: fn([
		"x",
		"y",
		"w",
		"h"
	], ["walls"]),
	cb_tile_set: fn([
		"x",
		"y",
		"n"
	], [], "bool"),
	cb_tilemap_draw: fn([], [
		"sx",
		"sy",
		"x",
		"y",
		"w",
		"h"
	]),
	cb_asset: fn(["name"]),
	cb_flip: fn(),
	cb_get_pixel: fn(["x", "y"]),
	cb_camera: {
		...fn([], [
			"x",
			"y",
			"roll"
		]),
		positionalOnly: false
	},
	cb_roll: fn(["dx"], ["dy", "color"]),
	cb_touch_x: fn([], [], "touch-coord"),
	cb_touch_y: fn([], [], "touch-coord"),
	cb_touch: fn([], [], "bool"),
	cb_touch_event: fn(),
	cb_input: fn([], ["prompt"]),
	cb_get_key: fn(),
	cb_key_down: fn(["key"], [], "bool"),
	cb_key_pressed: fn(["key"], [], "bool"),
	cb_key_released: fn(["key"], [], "bool"),
	cb_frame: fn([], ["fps"]),
	cb_save: fn(["key", "value"], []),
	cb_load: fn(["key"], ["default"]),
	cb_http_get: fn(["url"]),
	cb_http_post: fn(["url", "data"], ["content_type"]),
	cb_dashboard_put: fn(["key_or_dict"], ["val", "unit"]),
	cb_http_server: {
		...fn(["buttons"], [
			"title",
			"text_input",
			"repeat"
		]),
		positionalOnly: false
	},
	cb_http_event: fn(),
	cb_http_text: fn(),
	cb_http_status: fn(["text"]),
	cb_http_server_stop: fn(),
	cb_qr_dialog: fn([], ["text", "wait"]),
	cb_wifi_pause: fn(),
	cb_wifi_sleep: fn(),
	cb_wifi_resume: fn(),
	cb_wifi_wakeup: fn(),
	cb_reset_vm: fn(),
	cb_get_current: fn(["ch"]),
	cb_get_voltage: fn(["ch"]),
	cb_play: fn([], ["mml"]),
	cb_tone: fn(["freq", "duration_ms"]),
	cb_sfx: fn(["name"], ["end_freq", "ms"]),
	cb_play_wav: {
		...fn([], [
			"path",
			"background",
			"loop",
			"gain",
			"start"
		]),
		positionalOnly: false
	},
	cb_wav_seek: fn(["sec"]),
	cb_wav_pos: fn(),
	cb_wav_len: fn(),
	cb_is_playing: fn(),
	cb_mic_level: fn(),
	cb_mic_dir: fn(),
	cb_mic_read: fn(["buf"], ["stereo"]),
	cb_rec: fn(["path", "sec"], ["gain"]),
	cb_play_midi: {
		...fn([], ["path", "loop"]),
		positionalOnly: false
	},
	cb_note_on: fn(["ch", "note"], ["vel"]),
	cb_note_off: fn(["ch", "note"]),
	cb_program: fn(["ch", "prog"]),
	cb_sound: fn(["id", "path"]),
	cb_sound_play: {
		...fn(["id"], [
			"gain",
			"pan",
			"loop"
		]),
		positionalOnly: false
	},
	cb_sound_stop: fn([], ["voice"])
};
//#endregion
//#region src/sandbox/functions.ts
var DEVICE_ARITY = { cb_sfx: [0, 3] };
function sandboxFunctions() {
	const out = {};
	for (const [name, spec] of Object.entries(CB_FUNCTION_SPECS)) out[name] = DEVICE_ARITY[name] ?? [spec.required.length, spec.required.length + spec.optional.length];
	return out;
}
//#endregion
//#region src/bootLogo.ts
function rgb565(r, g, b) {
	return (r & 248) << 8 | (g & 252) << 3 | b >> 3;
}
[
	[
		0,
		0,
		0
	],
	[
		0,
		0,
		0
	],
	[
		255,
		255,
		255
	],
	[
		136,
		136,
		136
	],
	[
		255,
		0,
		0
	],
	[
		255,
		136,
		0
	],
	[
		255,
		238,
		0
	],
	[
		0,
		204,
		0
	],
	[
		0,
		102,
		0
	],
	[
		0,
		204,
		255
	],
	[
		0,
		68,
		255
	],
	[
		153,
		0,
		255
	],
	[
		255,
		102,
		204
	],
	[
		153,
		85,
		34
	],
	[
		255,
		204,
		153
	],
	[
		68,
		68,
		68
	]
].map(([r, g, b]) => rgb565(r, g, b));
//#endregion
//#region src/builtinAssets.ts
var nameSet = new Set(BUILTIN_ASSET_NAMES);
new Set(BUILTIN_TILESETS.map((a) => a.name));
/** 内蔵素材のパック (名前の頭) */
var assetPackOf = (name) => name.slice(0, name.indexOf("/"));
/** タイルセットの並びの空きを詰める (タイル番号は変えず、並べる場所だけ)。
*  元の画像の外枠のままだと、絵のない所が空きのマスとして並ぶ (dungeon/ext3 は 64x50 の枠に絵は 41x13)。
*  外側の空の行・列を切り、中の空の行・列が 2 本以上続くところは 1 本 (絵の組の区切り) にする。
*  マップ作成のタイル選びと、内蔵素材の表示で使う。col0 / row0 は元の画像の位置のまま (使っていない) */
function compactTileSheet(t) {
	const at = (x, y) => t.cells[y * t.cols + x];
	const rowUsed = Array.from({ length: t.rows }, (_, y) => Array.from({ length: t.cols }, (_, x) => at(x, y)).some((v) => v !== 255));
	const colUsed = Array.from({ length: t.cols }, (_, x) => Array.from({ length: t.rows }, (_, y) => at(x, y)).some((v) => v !== 255));
	const keep = (used) => {
		const first = used.indexOf(true), last = used.lastIndexOf(true);
		if (first < 0) return [];
		const out = [];
		for (let i = first; i <= last; i++) if (used[i] || used[i - 1]) out.push(i);
		return out;
	};
	const ys = keep(rowUsed), xs = keep(colUsed);
	if (ys.length === t.rows && xs.length === t.cols) return t;
	return {
		...t,
		cols: xs.length,
		rows: ys.length,
		cells: ys.flatMap((y) => xs.map((x) => at(x, y)))
	};
}
var listCache = /* @__PURE__ */ new Map();
var byName = /* @__PURE__ */ new Map();
/** パックの素材の一覧を読む (1 回だけ) */
function loadPackAssets(packId) {
	let p = listCache.get(packId);
	if (!p) {
		const load = BUILTIN_ASSET_LOADERS[packId];
		if (!load) return Promise.reject(/* @__PURE__ */ new Error(`unknown pack ${packId}`));
		p = load().then((m) => {
			const list = m.default.map((a) => a.tiles ? {
				...a,
				tiles: compactTileSheet(a.tiles)
			} : a);
			for (const a of list) byName.set(a.name, a);
			return list;
		});
		p.catch(() => listCache.delete(packId));
		listCache.set(packId, p);
	}
	return p;
}
/** 素材の大きさ・コマ数などを読む (ない名前は undefined) */
async function loadBuiltinAsset(name) {
	if (!nameSet.has(name)) return void 0;
	await loadPackAssets(assetPackOf(name));
	return byName.get(name);
}
/** 一覧の絞り込み用の種類 (名前の 2 つ目。タイルセットは 1 つにまとめる) */
function assetCategory(a) {
	if (a.kind === "tiles") return "tiles";
	const parts = a.name.split("/");
	return parts.length > 2 ? parts[1] : "other";
}
//#endregion
//#region src/sandbox/sim/assetCatalog.ts
init_builtinSoundsData();
var ja = (s) => s ? s[0] : "";
var oneLine = (s) => s.replace(/\s+/g, " ").trim();
function packOf(id) {
	return BUILTIN_ASSET_PACKS.find((p) => p.id === id);
}
function describe(a) {
	const size = `${a.w}x${a.h}`;
	const body = a.kind === "tiles" ? `タイルセット ${size} の ${a.frames} 枚${a.tiles ? ` (並び ${a.tiles.cols}x${a.tiles.rows})` : ""}` : `スプライト ${size}・${a.frames} コマ${a.ms ? `・1 コマ ${a.ms}ms` : ""}`;
	const note = ja(a.note);
	return `- ${a.name} — ${body}${note ? ` — ${oneLine(note)}` : ""}`;
}
function soundEntries() {
	return Object.entries(BUILTIN_SOUNDS).map(([name, [kind, sec]]) => ({
		name,
		kind,
		sec
	}));
}
/** 見出し: パックごとの数と種類、音の数。まずこれを見て、listAssets で絞る */
async function assetOverview() {
	const lines = [
		"# 内蔵素材 (cb_asset)",
		"",
		"絵は本体のフラッシュに入っている。cb_asset(\"名前\") が絵の bytes を返すので、cb_sprite(番号, cb_asset(\"名前\")) で入れて、",
		"スプライトは cb_sprite_draw(番号, x, y, コマ)、タイルセットは cb_tilemap(番号, 文字のマップ, {記号: タイルの番号}) → cb_tilemap_draw() で描く。",
		"どれも CC0 (クレジットの表示は要らない。cb-1 の設定 > ライセンスに載っている)。",
		""
	];
	for (const p of BUILTIN_ASSET_PACKS) {
		const list = await loadPackAssets(p.id);
		const cats = /* @__PURE__ */ new Map();
		for (const a of list) cats.set(assetCategory(a), (cats.get(assetCategory(a)) ?? 0) + 1);
		const catText = [...cats.entries()].map(([c, n]) => `${c === "tiles" ? "タイルセット (tiles)" : c} ${n}`).join("・");
		lines.push(`## ${p.id} — ${ja(p.title)} (${list.length} 個)`, `- 種類: ${catText}`);
	}
	const sounds = soundEntries();
	const sfx = sounds.filter((s) => s.kind === "wav").length;
	const bgm = sounds.filter((s) => s.kind === "mid").length;
	lines.push("", "# 内蔵の音 (名前の頭に @)", "", `- 効果音 ${sfx} (@sfx/…。WAV): cb_play_wav("@sfx/名前") か、cb_sound(番号, "@sfx/名前") で入れて cb_sound_play(番号)`, `- BGM ${bgm} (@bgm/…。MIDI): cb_play_midi("@bgm/名前", True) (True でくり返す)`, "", "次に: assets の pack と category で名前の一覧を見る (例 pack=\"ninja\", category=\"char\")。音は sounds=true。", "見た目は asset_image で名前を渡すと、コマ・タイルの番号付きの絵で見られる。");
	return lines.join("\n") + "\n";
}
/** 名前の一覧 (大きさ・コマ数・使い方の注)。pack・category・query (名前に含む文字) で絞る */
async function listAssets(o = {}) {
	if (o.pack && !packOf(o.pack)) throw new Error(`知らないパック: ${o.pack} (あるのは ${BUILTIN_ASSET_PACKS.map((p) => p.id).join(", ")})`);
	const packs = o.pack ? [o.pack] : BUILTIN_ASSET_PACKS.map((p) => p.id);
	const q = o.query?.toLowerCase();
	let all = [];
	for (const id of packs) all = all.concat(await loadPackAssets(id));
	const hit = all.filter((a) => (!o.category || assetCategory(a) === o.category) && (!q || a.name.toLowerCase().includes(q)));
	const offset = Math.max(0, Math.floor(o.offset ?? 0));
	const limit = Math.min(500, Math.max(1, Math.floor(o.limit ?? 150)));
	const page = hit.slice(offset, offset + limit);
	const lines = [`# 内蔵素材 ${[
		o.pack && `pack=${o.pack}`,
		o.category && `category=${o.category}`,
		q && `query=${o.query}`
	].filter(Boolean).join("・") || "全部"}: ${hit.length} 個中 ${hit.length ? offset + 1 : 0}〜${offset + page.length}`, ""];
	for (const a of page) lines.push(describe(a));
	if (!hit.length) lines.push("見つからない。category は assets (引数なし) の「種類」の名前、query は名前の一部で探す。");
	if (offset + page.length < hit.length) lines.push("", `続きは offset=${offset + page.length}`);
	return lines.join("\n") + "\n";
}
/** 内蔵の音の一覧 */
function listSounds(query) {
	const q = query?.toLowerCase();
	const list = soundEntries().filter((s) => !q || s.name.toLowerCase().includes(q));
	const lines = [`# 内蔵の音: ${list.length} 個`, ""];
	for (const s of list) {
		const how = s.kind === "mid" ? `cb_play_midi("@${s.name}", True)` : `cb_play_wav("@${s.name}")`;
		lines.push(`- @${s.name} — ${s.kind === "mid" ? "BGM (MIDI)" : "効果音 (WAV)"} ${s.sec.toFixed(1)} 秒 — ${how}`);
	}
	return lines.join("\n") + "\n";
}
var DIGITS = [
	"111101101101111",
	"010110010010111",
	"111001111100111",
	"111001111001111",
	"101101111001001",
	"111100111001111",
	"111100111101111",
	"111001001001001",
	"111101111101111",
	"111101111001111"
];
var LABEL_H = 7;
var GAP = 2;
var MAX_SIDE = 2048;
var MAX_CELLS = 256;
var rgb = (c) => [
	Math.floor((c >> 11 & 31) * 255 / 31),
	Math.floor((c >> 5 & 63) * 255 / 63),
	Math.floor((c & 31) * 255 / 31)
];
/** 2 つの文字列の編集距離 */
function distance(a, b) {
	let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		const cur = [i];
		for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
		prev = cur;
	}
	return prev[b.length];
}
/** 似た名前 (知らない名前を渡されたとき)。つづりの近い順 */
function similarNames(name) {
	const n = name.toLowerCase();
	const last = n.split("/").pop() ?? n;
	const contains = last.length >= 3 ? BUILTIN_ASSET_NAMES.filter((c) => c.toLowerCase().includes(last)) : [];
	if (contains.length) return contains.slice(0, 8);
	return BUILTIN_ASSET_NAMES.map((c) => ({
		c,
		d: distance(n, c.toLowerCase())
	})).filter((x) => x.d <= Math.max(3, Math.floor(n.length / 3))).sort((x, y) => x.d - y.d).slice(0, 8).map((x) => x.c);
}
/** 素材を番号付きで並べた絵。スプライトはコマを並べ (下の数字 = コマ)、タイルセットは元の並びのまま (下の数字 = タイルの番号) */
async function renderAsset(name, loadPack, o = {}) {
	const a = await loadBuiltinAsset(name);
	if (!a) {
		const near = similarNames(name);
		throw new Error(`内蔵素材にない名前: ${name}${near.length ? ` (似た名前: ${near.join(", ")})` : " (assets の query で名前の一部から探す)"}`);
	}
	const pack = packOf(a.pack);
	if (!pack) throw new Error(`パックがない: ${a.pack}`);
	const sp = decodeCbs((await loadPack(pack.file)).subarray(a.off, a.off + a.len));
	const cells = [];
	let cols;
	let rows;
	let shownText;
	if (a.kind === "tiles" && a.tiles) {
		({cols, rows} = a.tiles);
		a.tiles.cells.forEach((f, i) => {
			if (f !== 255 && f < sp.frames.length) cells.push([
				f,
				i % cols,
				Math.floor(i / cols)
			]);
		});
		shownText = `全 ${sp.frames.length} 枚を元の絵の並びで (空きの行・列は詰めた)`;
	} else {
		const from = Math.min(Math.max(0, Math.floor(o.from ?? 0)), sp.frames.length - 1);
		const count = Math.min(MAX_CELLS, sp.frames.length - from, Math.max(1, Math.floor(o.count ?? sp.frames.length)));
		cols = a.cols ?? Math.min(count, 8);
		if (sp.w * cols > MAX_SIDE) cols = Math.max(1, Math.floor(MAX_SIDE / sp.w));
		for (let i = 0; i < count; i++) cells.push([
			from + i,
			i % cols,
			Math.floor(i / cols)
		]);
		rows = Math.ceil(count / cols);
		shownText = `コマ ${from}〜${from + count - 1} (全 ${sp.frames.length} コマ)${from + count < sp.frames.length ? `。続きは from=${from + count}` : ""}`;
	}
	const fit = (s) => Math.max(cols * (sp.w * s + GAP), rows * (sp.h * s + LABEL_H + GAP)) <= MAX_SIDE;
	let scale = Math.min(8, Math.max(1, Math.floor(o.scale ?? Math.max(1, Math.floor(32 / Math.max(sp.w, sp.h))))));
	while (scale > 1 && !fit(scale)) scale--;
	const cw = sp.w * scale + GAP;
	const ch = sp.h * scale + LABEL_H + GAP;
	const width = Math.min(MAX_SIDE, cols * cw + GAP);
	const height = Math.min(MAX_SIDE, rows * ch + GAP);
	const out = new Uint8ClampedArray(width * height * 4);
	const put = (x, y, r, g, b) => {
		if (x < 0 || y < 0 || x >= width || y >= height) return;
		const p = (y * width + x) * 4;
		out[p] = r;
		out[p + 1] = g;
		out[p + 2] = b;
		out[p + 3] = 255;
	};
	for (let i = 0; i < out.length; i += 4) [out[i], out[i + 1], out[i + 2], out[i + 3]] = [
		24,
		24,
		32,
		255
	];
	for (const [f, cx, cy] of cells) {
		const ox = GAP + cx * cw;
		const oy = GAP + cy * ch;
		const img = sp.frames[f];
		for (let y = 0; y < sp.h * scale; y++) for (let x = 0; x < sp.w * scale; x++) {
			const v = img[Math.floor(y / scale) * sp.w + Math.floor(x / scale)];
			if (v === -1) {
				const light = (x >> 3) + (y >> 3) & 1;
				put(ox + x, oy + y, light ? 92 : 64, light ? 92 : 64, light ? 100 : 72);
			} else put(ox + x, oy + y, ...rgb(v));
		}
		const s = String(f);
		const lx = ox + Math.max(0, Math.floor((sp.w * scale - s.length * 4 + 1) / 2));
		const ly = oy + sp.h * scale + 1;
		[...s].forEach((d, k) => {
			const bits = DIGITS[Number(d)];
			for (let i = 0; i < 15; i++) if (bits[i] === "1") put(lx + k * 4 + i % 3, ly + Math.floor(i / 3), 230, 230, 120);
		});
	}
	const usage = a.kind === "tiles" ? `cb_sprite(0, cb_asset("${a.name}"))\nMAP = '''\n####\n#..#\n####\n'''\ncb_tilemap(0, MAP, {'#': 番号, '.': 番号})   # 1 文字 = 1 マス。値は上の絵の番号 ((下, 上) の組で 2 枚重ね)\ncb_tilemap_draw()` : `cb_sprite(0, cb_asset("${a.name}"))\ncb_sprite_draw(0, x, y, コマ)`;
	const note = ja(a.note);
	return {
		rgba: out,
		width,
		height,
		text: [
			`${a.name} — ${a.kind === "tiles" ? "タイルセット" : "スプライト"} ${sp.w}x${sp.h}・${sp.frames.length} ${a.kind === "tiles" ? "枚" : "コマ"} (${ja(pack.title)})`,
			note ? `注: ${oneLine(note)}` : "",
			`絵: ${shownText}。${scale} 倍。下の数字は ${a.kind === "tiles" ? "タイルの番号 (cb_tilemap のマップに書く値)" : "コマ (cb_sprite_draw の 4 つ目の引数)"}。市松は透明`,
			`使い方:\n${usage}`
		].filter(Boolean).join("\n")
	};
}
//#endregion
export { ScriptError, assetOverview, listAssets, listSounds, loadFont, planScript, renderAsset, sandboxFunctions, simulate };
