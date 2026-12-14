// RGBA を PNG にする (外部のライブラリを使わない)。完成イメージの撮影 (curriculum_screens/make_screens.mjs) と
// AI が使うシミュレータ (cbsim/) が使う
import zlib from 'node:zlib';

const CRC_TABLE = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});

function crc32(buf) {
  let c = -1;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

/** RGBA (不透明) を PNG にする。色が 256 以下ならパレットの PNG (同じ絵のまま小さくなる) */
export function encodePng(rgba, w, h) {
  const colors = new Map();
  for (let i = 0; i < w * h && colors.size <= 256; i++) {
    const c = (rgba[i * 4] << 16) | (rgba[i * 4 + 1] << 8) | rgba[i * 4 + 2];
    if (!colors.has(c)) colors.set(c, colors.size);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  const chunks = [];
  let raw;
  if (colors.size <= 256) {
    ihdr[9] = 3;
    const plte = Buffer.alloc(colors.size * 3);
    for (const [c, i] of colors) {
      plte[i * 3] = c >> 16;
      plte[i * 3 + 1] = (c >> 8) & 255;
      plte[i * 3 + 2] = c & 255;
    }
    chunks.push(chunk('PLTE', plte));
    raw = Buffer.alloc((w + 1) * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        raw[y * (w + 1) + 1 + x] = colors.get((rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2]);
      }
    }
  } else {
    ihdr[9] = 2;
    raw = Buffer.alloc((w * 3 + 1) * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        raw.set([rgba[i], rgba[i + 1], rgba[i + 2]], y * (w * 3 + 1) + 1 + x * 3);
      }
    }
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), ...chunks, chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0)),
  ]);
}
