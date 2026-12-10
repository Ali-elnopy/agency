import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

// Minimal static server for the single-file demo bundle. It answers every path
// with dist-demo/index.html so the SPA works behind a tunnel or on localhost.
const html = readFileSync(new URL('./dist-demo/index.html', import.meta.url));
const port = Number(process.env.DEMO_PORT || 5055);

createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(html);
}).listen(port, '127.0.0.1', () => {
  console.log(`ORVIA demo: http://127.0.0.1:${port}/`);
});
