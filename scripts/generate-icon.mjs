import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = path.join(root, 'assets');

await Promise.all([
  sharp(path.join(assets, 'the-game-icon.svg')).resize(1024, 1024).png().toFile(path.join(assets, 'icon-only.png')),
  sharp(path.join(assets, 'the-game-icon-foreground.svg')).resize(1024, 1024).png().toFile(path.join(assets, 'icon-foreground.png')),
  sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#172227"/><stop offset="1" stop-color="#35403a"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#b)"/></svg>')).png().toFile(path.join(assets, 'icon-background.png')),
]);

