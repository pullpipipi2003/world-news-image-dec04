import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const buf = readFileSync(new URL('./entry.png', import.meta.url));
if (
  buf.length === 0 ||
  buf.length > 1048576 ||
  buf.readUInt32BE(0) !== 0x89504e47 ||
  buf.readUInt32BE(4) !== 0x0d0a1a0a ||
  buf.readUInt32BE(16) !== 1024 ||
  buf.readUInt32BE(20) !== 1024
) {
  throw new Error('Invalid entry.png gate dimensions or PNG header');
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.png'), buf);
