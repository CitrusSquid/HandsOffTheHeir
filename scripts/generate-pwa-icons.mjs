import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// 16x16 pixel-art crown crest grid
// Legend:
// . = background cream (#FDF6EE)
// p = pastel rose panel (#F5D8E0)
// r = rose trim (#E7B6C6)
// o = plum outline (#3A1F2D)
// g = bright gold (#F3CF7A)
// d = burnished gold (#D49B38)
// j = rose jewel (#C46F8B)
// w = sparkle white (#FFFFFF)
const SPRITE_16 = [
  '................',
  '.oooooooooooooo.',
  '.oppppppppppppo.',
  '.opppppoopppppo.',
  '.oppwooggowpppo.',
  '.opoooggggooopo.',
  '.opogdogggdogpo.',
  '.opogggddgggopo.',
  '.opogggjjgggopo.',
  '.opogwgjjgwgopo.',
  '.opodddddddgopo.',
  '.opoooooooooopo.',
  '.oprrrrrrrrrrpo.',
  '.oppppppppppppo.',
  '.oooooooooooooo.',
  '................',
];

const PALETTE = {
  '.': [26, 15, 24, 255],
  p: [43, 23, 38, 255],
  r: [74, 37, 60, 255],
  o: [14, 7, 13, 255],
  g: [243, 207, 122, 255],
  d: [212, 155, 56, 255],
  j: [224, 122, 155, 255],
  w: [255, 255, 255, 255],
};

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter none
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function renderIcon(size, safeZoneRatio = 0) {
  const rgba = Buffer.alloc(size * size * 4);
  const bg = PALETTE['.'];
  const margin = Math.round(size * safeZoneRatio);
  const inner = size - margin * 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let color = bg;
      if (x >= margin && x < margin + inner && y >= margin && y < margin + inner) {
        const sx = Math.min(15, Math.floor(((x - margin) / inner) * 16));
        const sy = Math.min(15, Math.floor(((y - margin) / inner) * 16));
        color = PALETTE[SPRITE_16[sy][sx]] || bg;
      }
      const idx = (y * size + x) * 4;
      rgba[idx] = color[0];
      rgba[idx + 1] = color[1];
      rgba[idx + 2] = color[2];
      rgba[idx + 3] = color[3];
    }
  }
  return encodePNG(size, size, rgba);
}

const outDir = path.resolve('public');
fs.mkdirSync(outDir, { recursive: true });

fs.writeFileSync(path.join(outDir, 'pwa-192x192.png'), renderIcon(192, 0.04));
fs.writeFileSync(path.join(outDir, 'pwa-512x512.png'), renderIcon(512, 0.04));
// Maskable icon with 16% safe-zone padding on all sides
fs.writeFileSync(path.join(outDir, 'pwa-maskable-512x512.png'), renderIcon(512, 0.16));
fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), renderIcon(180, 0.04));

console.log('Generated crisp pixel-art PWA PNG icons in public/.');
