const fs = require('fs');
const path = require('path');
const dir = path.join(process.cwd(), 'GeneratedProjects', 'agentforge-generated-app');
if (!fs.existsSync(dir)) {
  console.error('NO_DIR');
  process.exit(1);
}
const walk = async (baseDir, root) => {
  const files = [];
  for (const entry of await fs.promises.readdir(baseDir, { withFileTypes: true })) {
    if (['node_modules', '.next', '.history', 'diffs', 'snapshots'].includes(entry.name)) continue;
    const full = path.join(baseDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(full, root));
    } else if (!entry.name.startsWith('.agentforge-')) {
      const rel = path.relative(root, full).split(path.sep).join('/');
      files.push({ name: rel, data: await fs.promises.readFile(full) });
    }
  }
  return files;
};
const u16 = (value) => { const result = Buffer.alloc(2); result.writeUInt16LE(value, 0); return result; };
const u32 = (value) => { const result = Buffer.alloc(4); result.writeUInt32LE(value >>> 0, 0); return result; };
const crcTable = Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) value = (value & 1) ? (value >>> 1) ^ 0xedb88320 : value >>> 1;
  return value >>> 0;
});
const crc32 = (buffer) => buffer.reduce((value, byte) => (value >>> 8) ^ crcTable[(value ^ byte) & 0xff], 0xffffffff) ^ 0xffffffff;
(async () => {
  const files = await walk(dir, dir);
  console.log('num files', files.length);
  const locals = [];
  const central = [];
  let offset = 0;
  for (const file of files) {
    const name = Buffer.from(file.name);
    const checksum = crc32(file.data) >>> 0;
    const local = Buffer.concat([
      u32(0x04034b50), u16(20), u16(0), u16(0), u16(0), u16(0), u32(checksum), u32(file.data.length), u32(file.data.length), u16(name.length), u16(0), name, file.data,
    ]);
    locals.push(local);
    central.push(Buffer.concat([
      u32(0x02014b50), u16(20), u16(20), u16(0), u16(0), u16(0), u16(0), u32(checksum), u32(file.data.length), u32(file.data.length), u16(name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset), name,
    ]));
    offset += local.length;
  }
  const directory = Buffer.concat(central);
  const archive = Buffer.concat([...locals, directory, u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(directory.length), u32(offset), u16(0)]);
  fs.writeFileSync(path.join(process.cwd(), 'temp_test_archive.zip'), archive);
  console.log('archive length', archive.length);
  console.log('wrote temp_test_archive.zip');
})();
