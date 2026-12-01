import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = path.join(root, 'assets');
const source = path.join(assets, 'the-game-icon.jpg');
const background = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#087df4"/><stop offset="1" stop-color="#102d71"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#b)"/></svg>');

await Promise.all([
  sharp(source).resize(1024, 1024, { fit: 'cover', position: 'centre' }).png().toFile(path.join(assets, 'icon-only.png')),
  sharp(source).resize(1024, 1024, { fit: 'cover', position: 'centre' }).png().toFile(path.join(assets, 'icon-foreground.png')),
  sharp(background).png().toFile(path.join(assets, 'icon-background.png')),
]);
