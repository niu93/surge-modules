const clients = Object.freeze({
  Nagram: 'na', Swiftgram: 'sg', Turrit: 'turrit', iMe: 'ime',
  Nicegram: 'ng', Lingogram: 'lingo', Regram: 'regram', Petergram: 'petergram'
});

export default async function (ctx) {
  try {
    const scheme = clients[ctx.env?.CLIENT];
    if (!scheme) return;
    const match = /^https?:\/\/(?:t\.me|telegram\.me)\/([^?#]+)(?:\?([^#]*))?(?:#.*)?$/i.exec(ctx.request.url);
    if (!match) return;
    let path = match[1].split('/').filter(Boolean);
    if (path[0] === 's') path = path.slice(1);
    let route;
    if (path.length === 1 && /^\+[A-Za-z0-9_-]+$/.test(path[0])) {
      route = 'join?invite=' + encodeURIComponent(path[0].slice(1));
    } else if (path.length === 2 && path[0] === 'joinchat' && /^[A-Za-z0-9_-]+$/.test(path[1])) {
      route = 'join?invite=' + encodeURIComponent(path[1]);
    } else if (path.length === 2 && path[0] === 'addstickers' && /^[A-Za-z0-9_]+$/.test(path[1])) {
      route = 'addstickers?set=' + encodeURIComponent(path[1]);
    } else if (path.length === 2 && path[0] === 'share' && path[1] === 'url' && match[2]) {
      const entries = match[2].split('&').map(part => {
        const i = part.indexOf('=');
        return [decodeURIComponent(i < 0 ? part : part.slice(0, i)), decodeURIComponent((i < 0 ? '' : part.slice(i + 1)).replace(/\+/g, ' '))];
      });
      if (entries.some(([key]) => !['url', 'text'].includes(key)) || new Set(entries.map(([key]) => key)).size !== entries.length) return;
      const values = Object.fromEntries(entries);
      if (!values.url) return;
      route = 'msg_url?url=' + encodeURIComponent(values.url) + '&text=' + encodeURIComponent(values.text || '');
    } else if (path.length === 1 && /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0]) && !match[2]) {
      route = 'resolve?domain=' + encodeURIComponent(path[0]);
    } else if (path.length === 2 && /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(path[0]) && /^\d+$/.test(path[1]) && !match[2]) {
      route = 'resolve?domain=' + encodeURIComponent(path[0]) + '&post=' + path[1];
    } else {
      return;
    }
    return ctx.respond({status: 302, headers: {Location: scheme + '://' + route, 'Cache-Control': 'no-store'}, body: ''});
  } catch (_) {
    return;
  }
}
