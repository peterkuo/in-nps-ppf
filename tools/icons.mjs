// Minimalist dual-curve PPF vs NPS icon (#f5f3ec + #e3a74f on #2f5746 sage).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.044;
  const dotR = n * 0.055;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Baseline axis
      const dBase = distToSegment(u, v, n * 0.18, n * 0.78, n * 0.82, n * 0.78);
      // Steady PPF curve (lower gentle arc)
      const dPpf1 = distToSegment(u, v, n * 0.2, n * 0.74, n * 0.5, n * 0.62);
      const dPpf2 = distToSegment(u, v, n * 0.5, n * 0.62, n * 0.8, n * 0.44);
      // Faster NPS curve (steeper upward arc)
      const dNps1 = distToSegment(u, v, n * 0.2, n * 0.74, n * 0.5, n * 0.52);
      const dNps2 = distToSegment(u, v, n * 0.5, n * 0.52, n * 0.8, n * 0.22);

      const dotNps = Math.hypot(u - n * 0.8, v - n * 0.22);
      const dotPpf = Math.hypot(u - n * 0.8, v - n * 0.44);
      const isNps = Math.min(dNps1, dNps2) < stroke || dotNps < dotR;
      const isPpf = Math.min(dPpf1, dPpf2) < stroke || dBase < stroke * 0.72 || dotPpf < dotR * 0.88;
      const color = isNps ? 0xe3a74f : isPpf ? 0xf5f3ec : 0x2f5746;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
