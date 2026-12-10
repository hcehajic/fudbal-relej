// Server igre "Fudbalska karijera". Cisti Node, bez npm paketa.
//  - servira igru (public/) i API igre (/api, port PL/SQL paketa FK_MP, vidi igra.js) - radi bez APEX-a
//  - relej za online utakmice: domacin (strana 1) salje stanje igre, gost (strana 2) salje ulaz.
//    Soba = id utakmice + tajni kljuc (iz igra.js ili, za APEX aplikaciju 130, iz tabele FK_MEC).
//
// Klijent:  wss://<host>/?duel=<id>&k=<kljuc>&s=<1|2>
// Od klijenta: "d<json>" podaci za protivnika, "k" kraj utakmice, "p<t>" ping
// Od servera:  "d<json>" podaci protivnika, "k" kraj, "P<t>" pong, "o1"/"o0" protivnik spojen/odspojen
const http = require('http');
const crypto = require('crypto');

const PORT = process.env.PORT || 10000;
const MAX_MSG = 64 * 1024;
const rooms = new Map(); // "duel:kljuc" -> [veza strane 1, veza strane 2]
const conns = new Set();

// ------------------------------------------------------------ minimalni WebSocket (RFC 6455)
function frame(op, payload) {
  const n = payload.length;
  let h;
  if (n < 126) { h = Buffer.alloc(2); h[1] = n; }
  else if (n < 65536) { h = Buffer.alloc(4); h[1] = 126; h.writeUInt16BE(n, 2); }
  else { h = Buffer.alloc(10); h[1] = 127; h.writeBigUInt64BE(BigInt(n), 2); }
  h[0] = 0x80 | op;
  return Buffer.concat([h, payload]);
}

class Conn {
  constructor(sock) {
    this.sock = sock; this.buf = Buffer.alloc(0); this.open = true; this.alive = true;
    this.frag = null; this.onmsg = null; this.onclose = null; this.pend = null;
    sock.setNoDelay(true);
    sock.on('drain', () => { if (this.pend) { const t = this.pend; this.pend = null; this.send(t); } });
    sock.on('data', d => this.data(d));
    sock.on('close', () => this.end());
    sock.on('error', () => this.end());
    conns.add(this);
  }
  send(text) { if (this.open) this.sock.write(frame(1, Buffer.from(text))); }
  // stanje igre: ako primalac kasni (spora mreza), ne gomilaj red nego posalji samo zadnje stanje
  sendLatest(text) {
    if (!this.open) return;
    if (this.sock.writableLength > 8192) { this.pend = text; return; }
    this.send(text);
  }
  ping() { if (this.open) this.sock.write(frame(9, Buffer.alloc(0))); }
  close(code, why) {
    if (!this.open) return;
    const p = Buffer.alloc(2 + Buffer.byteLength(why || '')); p.writeUInt16BE(code || 1000, 0); p.write(why || '', 2);
    try { this.sock.write(frame(8, p)); } catch (e) {}
    this.sock.end(); this.end();
  }
  end() {
    if (!this.open) return;
    this.open = false; conns.delete(this);
    try { this.sock.destroy(); } catch (e) {}
    if (this.onclose) this.onclose();
  }
  data(d) {
    this.buf = this.buf.length ? Buffer.concat([this.buf, d]) : d;
    while (this.open && this.buf.length >= 2) {
      const b0 = this.buf[0], b1 = this.buf[1], fin = b0 & 0x80, op = b0 & 0x0f, masked = b1 & 0x80;
      let len = b1 & 0x7f, off = 2;
      if (len === 126) { if (this.buf.length < 4) return; len = this.buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (this.buf.length < 10) return; len = Number(this.buf.readBigUInt64BE(2)); off = 10; }
      if (len > MAX_MSG || !masked) { this.close(1009, 'prevelika poruka'); return; }
      if (this.buf.length < off + 4 + len) return;
      const mask = this.buf.subarray(off, off + 4);
      const p = Buffer.from(this.buf.subarray(off + 4, off + 4 + len));
      for (let i = 0; i < p.length; i++) p[i] ^= mask[i & 3];
      this.buf = this.buf.subarray(off + 4 + len);
      this.alive = true;
      if (op === 8) { this.close(1000, ''); return; }
      if (op === 9) { this.sock.write(frame(10, p)); continue; }
      if (op === 10) continue;
      if (op === 1 || op === 2) this.frag = { op, parts: [p] };
      else if (op === 0 && this.frag) this.frag.parts.push(p);
      else continue;
      if (fin && this.frag) {
        const f = this.frag; this.frag = null;
        if (f.op === 1 && this.onmsg) this.onmsg(Buffer.concat(f.parts).toString());
      }
    }
  }
}

// ------------------------------------------------------------ HTTP: igra, API, health
const igra = require('./igra');
const path = require('path');
const fs = require('fs');
const PUB = path.join(__dirname, 'public');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
               '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' };
const statika = new Map();
for (const f of fs.readdirSync(PUB)) {
  const b = fs.readFileSync(path.join(PUB, f));
  statika.set('/' + f, { b, gz: require('zlib').gzipSync(b), type: MIME[path.extname(f)] || 'application/octet-stream',
                         etag: '"' + crypto.createHash('md5').update(b).digest('hex') + '"' });
}
function relejUrl(req) {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0] === 'https' ? 'wss' : 'ws';
  return proto + '://' + req.headers.host;
}
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ ok: true, sobe: rooms.size, veze: conns.size, igraci: igra.broj() }));
    return;
  }
  if (u === '/api' && req.method === 'POST') {
    let body = '', n = 0;
    req.setEncoding('utf8');
    req.on('data', c => { n += c.length; if (n > 2e6) { res.writeHead(413); res.end(); req.destroy(); } else body += c; });
    req.on('end', () => {
      let p = {};
      try { p = JSON.parse(body); } catch (e) {}
      igra.api(p || {}, relejUrl(req)).then(out => {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(out);
      });
    });
    return;
  }
  const f = statika.get(u === '/' ? '/index.html' : u);
  if (!f || (req.method !== 'GET' && req.method !== 'HEAD')) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('404'); return; }
  if (req.headers['if-none-match'] === f.etag) { res.writeHead(304, { ETag: f.etag }); res.end(); return; }
  const gz = /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  res.writeHead(200, { 'Content-Type': f.type, ETag: f.etag, 'Cache-Control': 'no-cache', Vary: 'Accept-Encoding',
                       ...(gz ? { 'Content-Encoding': 'gzip' } : {}) });
  res.end(req.method === 'HEAD' ? undefined : gz ? f.gz : f.b);
});
process.on('SIGTERM', () => { Promise.race([igra.spremi(), new Promise(r => setTimeout(r, 4000))]).finally(() => process.exit(0)); });

server.on('upgrade', (req, sock) => {
  const key = req.headers['sec-websocket-key'];
  if (!key || String(req.headers.upgrade).toLowerCase() !== 'websocket') { sock.destroy(); return; }
  const acc = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + acc + '\r\n\r\n');
  join(new Conn(sock), req.url);
});

// ------------------------------------------------------------ sobe
function join(ws, url) {
  const u = new URL(url, 'http://x');
  const duel = u.searchParams.get('duel') || '', k = u.searchParams.get('k') || '', s = Number(u.searchParams.get('s'));
  if (!/^\d{1,12}$/.test(duel) || !/^[A-Za-z0-9]{16,64}$/.test(k) || (s !== 1 && s !== 2)) { ws.close(4000, 'los zahtjev'); return; }
  const key = duel + ':' + k;
  let room = rooms.get(key);
  if (!room) rooms.set(key, room = [null, null]);
  const i = s - 1, j = 1 - i;
  const old = room[i];
  room[i] = ws;
  if (old) old.close(4001, 'nova veza');
  ws.send(room[j] && room[j].open ? 'o1' : 'o0');
  if (room[j]) room[j].send('o1');
  ws.onmsg = m => {
    const c = m[0];
    if (c === 'd') { if (room[j]) room[j].sendLatest(m); }
    else if (c === 'k') { if (room[j]) room[j].send(m); }
    else if (c === 'p') ws.send('P' + m.slice(1));
  };
  ws.onclose = () => {
    if (room[i] !== ws) return;
    room[i] = null;
    if (room[j]) room[j].send('o0');
    else rooms.delete(key);
  };
}

// mrtve veze (telefon izgubio mrezu) i drzanje veze zivom kroz Render proxy
setInterval(() => {
  for (const c of conns) {
    if (!c.alive) { c.end(); continue; }
    c.alive = false; c.ping();
  }
}, 20000);

server.listen(PORT, () => console.log('fudbal-relej na portu ' + PORT));
