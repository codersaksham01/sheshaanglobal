/* Generates public/og-sheshaan-global-1200x630.png from
 * public/assets/golden-harvest-with-sheshaan-global.png.
 * Pure Node (zlib + manual PNG filter/CRC). No dependencies.
 * Steps: decode source PNG -> center-crop to 1200:630 aspect -> bilinear
 * rescale to 1200x630 -> bottom-left dark gradient scrim -> "SHESHAAN
 * GLOBAL" wordmark (tiny 5x7 pixel font, scaled 4x) -> encode PNG.
 */
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const SRC = path.join(__dirname, "..", "public/assets/golden-harvest-with-sheshaan-global.png");
const OUT = path.join(__dirname, "..", "public/og-sheshaan-global-1200x630.png");
const W = 1200, H = 630;

/* ---------- PNG decode ---------- */
function readPng(file) {
  const buf = fs.readFileSync(file);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error("not a PNG");
  let off = 8;
  let w = 0, h = 0, bitDepth = 0, colorType = 0, idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") {
      w = data.readUInt32BE(0);
      h = data.readUInt32BE(4);
      bitDepth = data.readUInt8(8);
      colorType = data.readUInt8(9);
    } else if (type === "IDAT") {
      idat.push(Buffer.from(data));
    } else if (type === "IEND") {
      break;
    }
    off += 12 + len;
  }
  if (bitDepth !== 8 || colorType !== 6) throw new Error(`unsupported PNG: depth=${bitDepth} colorType=${colorType}`);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * 4 + 1;
  const px = Buffer.alloc(w * h * 4);
  // unfilter
  for (let y = 0; y < h; y++) {
    const filter = raw[y * stride];
    const rowIn = raw.subarray(y * stride + 1, y * stride + 1 + w * 4);
    const rowOut = px.subarray(y * w * 4, (y + 1) * w * 4);
    for (let i = 0; i < w * 4; i++) {
      const x = rowIn[i];
      const a = i >= 4 ? rowOut[i - 4] : 0;
      const b = y > 0 ? px[(y - 1) * w * 4 + i] : 0;
      const c = i >= 4 && y > 0 ? px[(y - 1) * w * 4 + i - 4] : 0;
      let v;
      switch (filter) {
        case 0: v = x; break;
        case 1: v = x + a; break;
        case 2: v = x + b; break;
        case 3: v = x + ((a + b) >> 1); break;
        case 4: {
          const p = a + b - c;
          const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
          v = x + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
          break;
        }
        default: throw new Error("bad filter " + filter);
      }
      rowOut[i] = v & 0xff;
    }
  }
  return { w, h, px };
}

/* ---------- helpers ---------- */
function cropCenter(src, arW, arH) {
  // crop the largest region of src matching aspect arW:arH, centered
  let cw = src.w, ch = src.h;
  if (cw / ch > arW / arH) {
    cw = Math.round(ch * (arW / arH));
  } else {
    ch = Math.round(cw / (arW / arH));
  }
  const x0 = Math.round((src.w - cw) / 2);
  const y0 = Math.round((src.h - ch) / 2);
  const out = Buffer.alloc(W * H * 4);
  // bilinear rescale cropped region -> W x H
  for (let y = 0; y < H; y++) {
    const fy = y / H * ch + 0.5 - 0.5; // source y in crop coords
    const y1 = Math.floor(fy), y2 = Math.min(y1 + 1, ch - 1), ty = fy - y1;
    for (let x = 0; x < W; x++) {
      const fx = x / W * cw + 0.5 - 0.5;
      const x1 = Math.floor(fx), x2 = Math.min(x1 + 1, cw - 1), tx = fx - x1;
      const c = (yy, xx, k) => src.px[((yy + y0) * src.w + xx + x0) * 4 + k];
      for (let k = 0; k < 4; k++) {
        const p00 = c(y1, x1, k), p10 = c(y1, x2, k), p01 = c(y2, x1, k), p11 = c(y2, x2, k);
        const top = p00 + (p10 - p00) * tx;
        const bot = p01 + (p11 - p01) * tx;
        const v = top + (bot - top) * ty;
        out[(y * W + x) * 4 + k] = Math.max(0, Math.min(255, Math.round(v)));
      }
    }
  }
  return out;
}

function setPx(buf, x, y, r, g, b) {
  const o = (y * W + x) * 4;
  buf[o] = r; buf[o + 1] = g; buf[o + 2] = b; buf[o + 3] = 255;
}

/* ---------- 5x7 pixel font ---------- */
const FONT = {
  S: ["01110", "10000", "10000", "01110", "00001", "00001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01111"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
};

function drawWordmark(buf) {
  const scale = 5;
  const text = "SHESHAAN GLOBAL";
  const totalW = text.length * 6 * scale - scale; // 6 cols incl space, minus trailing
  const x0 = 40;
  const y0 = H - 64;
  for (let i = 0; i < text.length; i++) {
    const ch = FONT[text[i]];
    if (!ch) continue;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 5; c++) {
        if (ch[r][c] === "1") {
          for (let sy = 0; sy < scale; sy++) {
            for (let sx = 0; sx < scale; sx++) {
              setPx(buf, x0 + (i * 6 + c) * scale + sx, y0 + r * scale + sy, 255, 255, 255);
            }
          }
        }
      }
    }
  }
}

function drawScrim(buf) {
  // bottom-left gradient scrim: darker at bottom-left, fading up and right
  const R = 420; // influence radius in px
  for (let y = Math.max(0, H - 260); y < H; y++) {
    for (let x = 0; x < 640; x++) {
      const d = Math.sqrt(x * x + y * y); // distance from corner
      let a = 1 - d / R;
      a = Math.max(0, Math.min(1, a));
      a = a * a * 0.72; // ease + cap
      if (a < 0.01) continue;
      const o = (y * W + x) * 4;
      buf[o] = Math.round(buf[o] * (1 - a));
      buf[o + 1] = Math.round(buf[o + 1] * (1 - a));
      buf[o + 2] = Math.round(buf[o + 2] * (1 - a));
    }
  }
}

/* ---------- PNG encode ---------- */
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(w, h, rgba) {
  // add filter byte 0 to each row
  const raw = Buffer.alloc(h * (1 + w * 4));
  for (let y = 0; y < h; y++) {
    raw[y * (1 + w * 4)] = 0;
    rgba.copy(raw, y * (1 + w * 4) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ---------- main ---------- */
const src = readPng(SRC);
console.log(`source: ${src.w}x${src.h}`);
const px = cropCenter(src, W, H);
drawScrim(px);
drawWordmark(px);
const out = encodePng(W, H, px);
fs.writeFileSync(OUT, out);
console.log(`wrote ${OUT} (${out.length} bytes, ${W}x${H})`);
