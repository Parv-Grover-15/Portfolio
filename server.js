import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hostname = '127.0.0.1';
const port = 3000;

// Folder where server.js lives (needed because we use ES modules)
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// File extension -> Content-Type
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  console.log('Requested:', req.url);

  // 1. Remove the query string (?id=5) and decode %20 etc.
  let urlPath;
  try {
    urlPath = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    res.statusCode = 400;
    res.end('Bad request');
    return;
  }

  // 2. "/" means the homepage
  if (urlPath === '/') urlPath = '/index.html';

  // 3. Build the full path on disk
  const filePath = path.join(__dirname, urlPath);

  // 4. Block path traversal (/../../secret)
  if (!filePath.startsWith(__dirname + path.sep)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  // 5. Pick Content-Type from the extension
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  // 6. Read ONE file and send it (data is a raw Buffer, which is why images work)
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain');
      res.end('404 Not Found');
      return;
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', contentType);
    res.end(data);
  });
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});