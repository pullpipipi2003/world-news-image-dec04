const fs = process.getBuiltinModule('node:fs');

const out = (process.env.MAKEFUN_OUTPUT_DIR ?? '/output').replace(/[\\/]+$/, '');
const buf = fs.readFileSync(new URL('./entry.png', import.meta.url));
if (
  buf.length < 68 ||
  buf.length > 1048576 ||
  buf.readUInt32BE(0) !== 0x89504e47 ||
  buf.readUInt32BE(4) !== 0x0d0a1a0a ||
  buf.readUInt32BE(12) !== 0x49484452 ||
  buf.readUInt32BE(16) !== 1024 ||
  buf.readUInt32BE(20) !== 1024 ||
  buf.readUInt32BE(buf.length - 8) !== 0x49454e44 ||
  buf.readUInt32BE(buf.length - 4) !== 0xae426082
) {
  throw new Error('Invalid entry.png gate dimensions or PNG chunks');
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(`${out}/entry.png`, buf);
