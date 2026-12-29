// Packs games for the download button: the whole game in one page that opens with a double click.
// Browsers let a page from the disk load no other files, so everything is inside it.
// Runs before `npm start` and `npm run build`. Takes the games in public/games that tell their
// version in <meta name="version">, and writes public/games/<name>.zip, which stays out of git.
import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';

const GAMES = join(import.meta.dirname, '../public/games');

for (const entry of await readdir(GAMES, { withFileTypes: true })) {
  const folder = join(GAMES, entry.name);
  if (!entry.isDirectory() || !existsSync(join(folder, 'index.html'))) continue;
  const page = await readFile(join(folder, 'index.html'), 'utf8');
  const version = page.match(/<meta name="version" content="([\w.-]+)"/)?.[1];
  if (!version) continue;
  const path = `${entry.name}-${version}/${entry.name}.html`;
  await writeFile(`${folder}.zip`, zip(path, Buffer.from(await onePage(folder, page))));
  console.log(`Packed ${path}`);
}

async function onePage(folder, page) {
  const only = (pattern) => {
    const found = [...page.matchAll(pattern)];
    if (found.length !== 1) throw new Error(`${folder}: expected one match of ${pattern}`);
    return found[0];
  };
  const [scriptTag, scriptPath] = only(
    /<script type="module"[^>]* src="\.\/([^"]+)"[^>]*><\/script>/g,
  );
  const [styleTag, stylePath] = only(/<link rel="stylesheet"[^>]* href="\.\/([^"]+)"[^>]*>/g);
  let script = await readFile(join(folder, scriptPath), 'utf8');
  for (const file of await readdir(join(folder, 'assets'))) {
    if (!file.endsWith('.glb')) continue;
    if (!script.includes(file)) throw new Error(`${folder}: the script does not mention ${file}`);
    const model = await readFile(join(folder, 'assets', file), 'base64');
    script = script.replace(file, () => `data:model/gltf-binary;base64,${model}`);
  }
  const style = await readFile(join(folder, stylePath), 'utf8');
  script = script.replaceAll('</script', '<\\/script');
  return page
    .replace(scriptTag, () => `<script type="module">${script}</script>`)
    .replace(styleTag, () => `<style>${style}</style>`);
}

/** A zip archive with a single file. */
function zip(name, data) {
  const path = Buffer.from(name);
  const packed = deflateRawSync(data, { level: 9 });
  const now = new Date();
  const facts = Buffer.alloc(26); // the same in both headers
  facts.writeUInt16LE(20, 0); // needs zip 2.0
  facts.writeUInt16LE(8, 4); // deflated
  facts.writeUInt16LE(
    (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1),
    6,
  );
  facts.writeUInt16LE(
    ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate(),
    8,
  );
  facts.writeUInt32LE(crc32(data), 10);
  facts.writeUInt32LE(packed.length, 14);
  facts.writeUInt32LE(data.length, 18);
  facts.writeUInt16LE(path.length, 22);
  const local = Buffer.concat([Buffer.from('PK\x03\x04'), facts, path, packed]);
  const entry = Buffer.concat([Buffer.from('PK\x01\x02\x14\x00'), facts, Buffer.alloc(14), path]); // starts at 0
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06');
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(entry.length, 12);
  end.writeUInt32LE(local.length, 16);
  return Buffer.concat([local, entry, end]);
}
