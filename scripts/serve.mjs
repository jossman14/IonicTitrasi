// Server statis kecil untuk melihat hasil build (www/) di komputer sendiri dan untuk tes e2e.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../www', import.meta.url));
const port = Number(process.env['PORT'] || 41873);
const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json',
};

createServer((request, response) => {
  // normalize() pada jalur berawalan "/" membuang semua "..", jadi tidak bisa keluar dari root.
  const path = normalize('/' + new URL(request.url ?? '/', 'http://localhost').pathname.slice(1));
  let file = join(root, path);
  if (!existsSync(file) || !statSync(file).isFile()) {
    if (extname(path)) {
      response.writeHead(404).end();
      return;
    }
    file = join(root, 'index.html');
  }
  response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(response);
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`));
