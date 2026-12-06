import frames from './frames.mjs';

const encoder = new TextEncoder();
const clear = '\x1b[0m\x1b[2J\x1b[H';
const redraw = '\x1b[H';
const rendered = frames.map(([duration, picture], index) => ({
  duration,
  bytes: encoder.encode((index === 0 ? clear : redraw) + picture + '\x1b[J'),
}));

export default {
  fetch(request) {
    const { pathname, searchParams } = new URL(request.url);
    if (pathname !== '/fsociety' && pathname !== '/') {
      return new Response('Try /fsociety\n', { status: 404 });
    }

    const headers = {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store, no-transform',
    };
    if (request.method === 'HEAD') return new Response(null, { headers });
    if (request.method !== 'GET') {
      return new Response('Use GET or HEAD\n', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const once = searchParams.get('once') === '1';
    let index = 0;
    let timer;
    let finishDelay;
    return new Response(new ReadableStream({
      async pull(controller) {
        const { duration, bytes } = rendered[index];
        controller.enqueue(bytes);
        await new Promise(resolve => {
          finishDelay = resolve;
          timer = setTimeout(resolve, duration);
        });
        if (index === rendered.length - 1 && once) {
          controller.enqueue(encoder.encode('\x1b[0m\r\n'));
          controller.close();
        }
        index = (index + 1) % rendered.length;
      },
      cancel() {
        clearTimeout(timer);
        finishDelay?.();
      },
    }), { headers });
  },
};
