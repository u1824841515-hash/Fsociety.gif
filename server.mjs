import { createServer } from 'node:http';
import { pipeline } from 'node:stream/promises';
import worker from './worker.mjs';

const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 8787);

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://' + host + ':' + port);
    const result = await worker.fetch(new Request(url, { method: request.method }));
    response.writeHead(result.status, Object.fromEntries(result.headers));
    if (result.body) {
      response.flushHeaders();
      await pipeline(result.body, response);
    } else {
      response.end();
    }
  } catch (error) {
    if (response.destroyed) return;
    if (!response.headersSent) response.writeHead(500);
    response.end('Unable to stream the animation.\n');
    console.error(error);
  }
}).listen(port, host, () => {
  console.log('curl.exe -N -s http://' + host + ':' + port + '/fsociety');
});
