// API igre "Fudbalska karijera" bez APEX-a: port PL/SQL paketa FK_MP u Node.
// Podaci su u memoriji. Trajno se cuvaju u Upstash Redis (besplatno, REST) ako su postavljene varijable
// UPSTASH_REDIS_REST_URL i UPSTASH_REDIS_REST_TOKEN; inace samo u data.json (na Render free disk nije trajan).
// Nalozi (ime + lozinka) vezu karijeru za ime, pa se karijera nastavlja na bilo kojem uredjaju.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const RUNDI = 6, MAX_RUNDI = 16, TIMEOUT = 35, ONLINE = 20;
const DATA = process.env.DATA_FILE || path.join(__dirname, 'data.json');

class ApiErr extends Error {}
const fail = m => { throw new ApiErr(m); };
const now = () => Date.now();
const sek = t => (now() - t) / 1000;
// Oracle round: polovina od nule
const oround = v => Math.sign(v) * Math.round(Math.abs(v));
const nulls = a => (a.length ? a : null);

let seq = { igrac: 0, izazov: 0, duel: 0 };
const igraci = new Map();   // token -> igrac
const poId = new Map();     // id -> igrac
const izazovi = new Map();  // id -> izazov
const dueli = new Map();    // id -> duel

// ------------------------------------------------------------ trajnost
const RURL = (process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/+$/, ''), RTOK = process.env.UPSTASH_REDIS_REST_TOKEN || '';
const nalozi = new Map();   // ime (mala slova) -> { ime, salt, hash, token, kreiran }
const tokNalog = new Map(); // token -> ime
const prljavi = new Set();  // tokeni igraca za spremanje
const mark = g => { if (g) prljavi.add(g.token); };

async function redis(cmds) {
  const r = await fetch(RURL + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + RTOK, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status);
  const out = await r.json();
  for (const o of out) if (o && o.error) throw new Error('redis: ' + o.error);
  return out.map(o => o.result);
}
const parovi = arr => { const m = []; for (let i = 0; arr && i < arr.length; i += 2) m.push([arr[i], arr[i + 1]]); return m; };
function dodajIgraca(g) { igraci.set(g.token, g); poId.set(g.id, g); if (g.id > seq.igrac) seq.igrac = g.id; }
function dodajNalog(n) { nalozi.set(n.ime.toLowerCase(), n); tokNalog.set(n.token, n.ime); }

async function ucitaj_() {
  if (RURL && RTOK) {
    const [ig, na] = await redis([['HGETALL', 'fk:igraci'], ['HGETALL', 'fk:nalozi']]);
    for (const [, v] of parovi(ig)) try { dodajIgraca(JSON.parse(v)); } catch (e) {}
    for (const [, v] of parovi(na)) try { dodajNalog(JSON.parse(v)); } catch (e) {}
    console.log('Redis: igraca ' + igraci.size + ', naloga ' + nalozi.size);
    return;
  }
  try {
    const d = JSON.parse(fs.readFileSync(DATA, 'utf8'));
    for (const g of d.igraci || []) dodajIgraca(g);
    for (const n of d.nalozi || []) dodajNalog(n);
    console.log('data.json: igraca ' + igraci.size + ', naloga ' + nalozi.size + ' (bez Redisa podaci nisu trajni na Renderu)');
  } catch (e) { console.log('nema spremljenih podataka' + (RURL ? '' : ' (Redis nije podesen)')); }
}
const spreman = (async () => {
  for (let i = 0; ; i++) {
    try { await ucitaj_(); return; } catch (e) {
      console.error('ucitavanje', e.message);
      if (i >= 4) throw e; // ne pokreci se s praznim podacima preko postojecih
      await new Promise(r => setTimeout(r, 2000 * (i + 1)));
    }
  }
})();

let pise = false;
async function spremi_() {
  if (pise || !prljavi.size) return;
  pise = true;
  const tok = [...prljavi]; prljavi.clear();
  try {
    if (RURL && RTOK) {
      const cmd = ['HSET', 'fk:igraci'];
      for (const t of tok) { const g = igraci.get(t); if (g) cmd.push(t, JSON.stringify(g)); }
      if (cmd.length > 2) await redis([cmd]);
    }
    const d = { igraci: [...igraci.values()], nalozi: [...nalozi.values()] };
    fs.writeFile(DATA + '.tmp', JSON.stringify(d), e => { if (!e) fs.rename(DATA + '.tmp', DATA, () => {}); });
  } catch (e) { console.error('spremanje', e.message); for (const t of tok) prljavi.add(t); }
  finally { pise = false; }
}
async function spremiNalog(n) {
  if (RURL && RTOK) await redis([['HSET', 'fk:nalozi', n.ime.toLowerCase(), JSON.stringify(n)]]);
  fs.writeFile(DATA + '.tmp', JSON.stringify({ igraci: [...igraci.values()], nalozi: [...nalozi.values()] }), e => { if (!e) fs.rename(DATA + '.tmp', DATA, () => {}); });
}
setInterval(() => { spreman.then(spremi_, () => {}); }, 15000).unref();

// stari izazovi i dueli
setInterval(() => {
  for (const [id, z] of izazovi) if (sek(z.kreiran) > 3600) izazovi.delete(id);
  for (const [id, x] of dueli) if (sek(x.azuriran) > 3 * 3600) dueli.delete(id);
}, 60000).unref();

// ------------------------------------------------------------ pomocne
const str = (d, k, max = 200) => (d[k] == null ? null : String(d[k]).slice(0, max));
const num = (d, k) => { if (d[k] == null || d[k] === '') return null; const v = Number(d[k]); return Number.isFinite(v) ? v : null; };
const boja = p => (/^#[0-9A-Fa-f]{3,6}$/.test(p || '') ? p : '#888888');
const nvl = (a, b) => (a == null ? b : a);
const uzivo = t => t === 'MEC' || t === 'M3D' || t === 'M3T'; // M3T = 3D timski (upravljas cijelom ekipom)

function ja(tok) {
  const g = igraci.get(tok);
  if (!g) fail('Nepoznat igrač. Osvježi stranicu.');
  return g;
}
function atr(s, k) {
  const a = s && s.a;
  if (!a || a[k] == null) return 50;
  return Math.min(99, Math.max(10, Number(a[k]) || 50));
}
function snimak(g) {
  return {
    id: g.id, n: g.nadimak, ovr: g.ovr, pos: g.pozicija, klub: g.klub,
    d1: boja(g.dres1), d2: boja(g.dres2), elo: g.elo,
    a: g.atributi || { pac: 50, sho: 50, pas: 50, dri: 50, def: 50, phy: 50 },
  };
}

// ------------------------------------------------------------ profil
function prijava(tok, d) {
  if (!tok || tok.length < 16 || tok.length > 64) fail('Neispravan token.');
  const n = (str(d, 'n', 40) || '').trim() || 'Igrač';
  const d1 = str(d, 'd1', 9) != null ? boja(str(d, 'd1', 9)) : null;
  const d2 = str(d, 'd2', 9) != null ? boja(str(d, 'd2', 9)) : null;
  const a = d.a && typeof d.a === 'object' ? d.a : null;
  const k = d.k && typeof d.k === 'object' ? d.k : null;
  let g = igraci.get(tok);
  if (!g) {
    // server je mozda restartovan: vrati Elo i statistiku koje je klijent zapamtio
    const st = d.st && typeof d.st === 'object' ? d.st : {};
    const cio = (v, lo, hi, def) => (Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Math.round(Number(v)))) : def);
    g = {
      id: ++seq.igrac, token: tok, nadimak: n, pozicija: null, drzava: null, klub: null, ovr: 50, sezona: 1,
      nastupi: 0, golovi: 0, asistencije: 0, trofeji: 0, dres1: null, dres2: null, atributi: null,
      elo: cio(st.elo, 100, 4000, 1000), pobjede: cio(st.p, 0, 1e6, 0), nerijeseno: cio(st.nr, 0, 1e6, 0),
      porazi: cio(st.i, 0, 1e6, 0), karijera: null, vidjen: now(), kreiran: now(),
    };
    igraci.set(tok, g); poId.set(g.id, g);
  }
  Object.assign(g, {
    nadimak: n,
    pozicija: nvl(str(d, 'pos', 10), g.pozicija), drzava: nvl(str(d, 'drz', 60), g.drzava),
    klub: nvl(str(d, 'klub', 80), g.klub), ovr: nvl(num(d, 'ovr'), g.ovr), sezona: nvl(num(d, 'sez'), g.sezona),
    nastupi: nvl(num(d, 'nas'), g.nastupi), golovi: nvl(num(d, 'gol'), g.golovi),
    asistencije: nvl(num(d, 'ast'), g.asistencije), trofeji: nvl(num(d, 'tro'), g.trofeji),
    dres1: nvl(d1, g.dres1), dres2: nvl(d2, g.dres2), atributi: nvl(a, g.atributi),
    karijera: nvl(k, g.karijera), vidjen: now(),
  });
  mark(g);
  return { ok: true, id: g.id };
}

function ucitaj(d) {
  const g = igraci.get(str(d, 'kod', 64));
  if (!g) fail('Nepoznat kod.');
  if (!g.karijera) fail('Za ovaj kod nema spremljene karijere.');
  return { ok: true, k: g.karijera };
}

// ------------------------------------------------------------ lobi
function aktivanDuel(id, maxSek) {
  let best = null;
  for (const x of dueli.values())
    if (x.status === 'IGRA' && (x.i1 === id || x.i2 === id) && sek(x.azuriran) < maxSek && (!best || x.id > best.id)) best = x;
  return best;
}

function lobi(tok, relej) {
  const me = ja(tok);
  me.vidjen = now();
  for (const z of izazovi.values()) if (z.status === 'CEKA' && sek(z.kreiran) > 60) z.status = 'ISTEKAO';

  const online = [...igraci.values()]
    .filter(i => i.id !== me.id && sek(i.vidjen) < ONLINE)
    .sort((a, b) => (a.nadimak < b.nadimak ? -1 : a.nadimak > b.nadimak ? 1 : 0))
    .map(i => ({ id: i.id, n: i.nadimak, ovr: i.ovr, pos: i.pozicija, klub: i.klub, elo: i.elo,
                 zauzet: aktivanDuel(i.id, 120) ? 'D' : 'N' }));
  const top = [...igraci.values()]
    .sort((a, b) => b.elo - a.elo || b.pobjede - a.pobjede || b.ovr - a.ovr).slice(0, 20)
    .map(t => ({ id: t.id, n: t.nadimak, ovr: t.ovr, klub: t.klub, elo: t.elo, p: t.pobjede, nr: t.nerijeseno, i: t.porazi, g: t.golovi }));
  const zaMene = [], moji = [];
  for (const z of [...izazovi.values()].sort((a, b) => a.id - b.id)) {
    if (z.za === me.id && z.status === 'CEKA') {
      const o = poId.get(z.od);
      if (o) zaMene.push({ id: z.id, od: o.id, n: o.nadimak, ovr: o.ovr, elo: o.elo, tip: z.tip });
    }
    if (z.od === me.id && (z.status === 'CEKA' || sek(z.kreiran) < 20)) {
      const o = poId.get(z.za);
      if (o) moji.push({ id: z.id, za: z.za, n: o.nadimak, st: z.status, duel: z.duel, tip: z.tip });
    }
  }
  const x = aktivanDuel(me.id, 180);
  return {
    me: me.id, elo: me.elo, relej, nalog: tokNalog.get(tok) || null, online: nulls(online), top: nulls(top), zaMene: nulls(zaMene), moji: nulls(moji),
    duel: x ? x.id : null, duelTip: x ? x.tip : null,
    ja: { elo: me.elo, p: me.pobjede, nr: me.nerijeseno, i: me.porazi },
  };
}

function izazovi_(tok, d) {
  const me = ja(tok);
  const za = num(d, 'za');
  const tip = ['DUEL', 'M3D', 'M3T'].includes(str(d, 'tip', 10)) ? str(d, 'tip', 10) : 'MEC';
  if (za == null || za === me.id || !poId.has(za)) fail('Neispravan protivnik.');
  const ima = [...izazovi.values()].some(z => z.status === 'CEKA' &&
    ((z.od === me.id && z.za === za) || (z.od === za && z.za === me.id)));
  if (!ima) { const id = ++seq.izazov; izazovi.set(id, { id, od: me.id, za, status: 'CEKA', duel: null, kreiran: now(), tip }); }
  return { ok: true };
}

function novaRunda(x, r) {
  x.runde.set(r, { napadac: r % 2 === 1 ? 1 : 2, akc: null, anti: null, q_nap: null, q_odb: null, ishod: null });
  x.runda = r; x.runda_od = now(); x.azuriran = now();
}

function odgovor(tok, d) {
  const me = ja(tok);
  const z = izazovi.get(num(d, 'izazov'));
  if (!z || z.za !== me.id || z.status !== 'CEKA') fail('Izazov više ne važi.');
  if ((str(d, 'da', 5) || 'N') !== 'D') { z.status = 'ODBIJEN'; return { ok: true }; }
  const op = poId.get(z.od);
  if (!op) fail('Izazov više ne važi.');
  const id = ++seq.duel;
  const x = {
    id, i1: op.id, i2: me.id, status: 'IGRA', runda: 1, runda_od: now(), g1: 0, g2: 0,
    s1: snimak(op), s2: snimak(me), pobj: null, e1d: null, e2d: null, kreiran: now(), azuriran: now(),
    tip: z.tip, runde: new Map(), mec: null,
  };
  dueli.set(id, x);
  if (uzivo(z.tip)) x.mec = { kljuc: crypto.randomBytes(12).toString('hex').toUpperCase(), stanje: null, ulaz: null, h_t: null, g_t: null };
  else novaRunda(x, 1);
  z.status = 'PRIHVACEN'; z.duel = id;
  for (const o of izazovi.values())
    if (o.status === 'CEKA' && [me.id, op.id].includes(o.od) && [me.id, op.id].includes(o.za)) o.status = 'OTKAZAN';
  return { ok: true, duel: id };
}

function otkazi(tok, d) {
  const me = ja(tok);
  const z = izazovi.get(num(d, 'izazov'));
  if (z && z.od === me.id && z.status === 'CEKA') z.status = 'OTKAZAN';
  return { ok: true };
}

// ------------------------------------------------------------ duel
function zavrsi(x, pobj) {
  const a = poId.get(x.i1), b = poId.get(x.i2);
  const e1 = a ? a.elo : 1000, e2 = b ? b.elo : 1000;
  const exp = 1 / (1 + Math.pow(10, (e2 - e1) / 400));
  const rez = pobj === 1 ? 1 : pobj === 2 ? 0 : 0.5;
  const dd = oround(32 * (rez - exp));
  Object.assign(x, { status: 'KRAJ', pobj, e1d: dd, e2d: -dd, azuriran: now() });
  if (a) { a.elo += dd; a.pobjede += pobj === 1 ? 1 : 0; a.porazi += pobj === 2 ? 1 : 0; a.nerijeseno += pobj === 0 ? 1 : 0; }
  if (b) { b.elo -= dd; b.pobjede += pobj === 2 ? 1 : 0; b.porazi += pobj === 1 ? 1 : 0; b.nerijeseno += pobj === 0 ? 1 : 0; }
  mark(a); mark(b);
}

function rijesi(x) {
  if (x.status !== 'IGRA') return;
  const r = x.runde.get(x.runda);
  if (!r || r.q_nap == null || r.q_odb == null) return;
  const sn = r.napadac === 1 ? x.s1 : x.s2, so = r.napadac === 1 ? x.s2 : x.s1;
  const vn = r.akc === 'drib' ? 0.6 * atr(sn, 'dri') + 0.4 * atr(sn, 'pac')
           : r.akc === 'glava' ? 0.6 * atr(sn, 'phy') + 0.4 * atr(sn, 'sho') : atr(sn, 'sho');
  const vo = r.akc === 'drib' ? 0.6 * atr(so, 'def') + 0.4 * atr(so, 'pac')
           : r.akc === 'glava' ? 0.6 * atr(so, 'phy') + 0.4 * atr(so, 'def') : 0.7 * atr(so, 'def') + 0.3 * atr(so, 'phy');
  const rnd = () => Math.random() * 20 - 10;
  const scN = 0.45 * vn + 0.55 * r.q_nap + rnd();
  const scO = 0.45 * vo + 0.55 * r.q_odb + rnd() + (r.anti === r.akc ? 12 : 0);
  r.ishod = r.q_nap < 20 ? 'PROMASAJ' : scN > scO ? 'GOL' : 'ODBRANA';
  if (r.ishod === 'GOL') { if (r.napadac === 1) x.g1++; else x.g2++; }

  if (x.runda < RUNDI) {
    let rem1 = 0, rem2 = 0;
    for (let k = x.runda + 1; k <= RUNDI; k++) { if (k % 2 === 1) rem1++; else rem2++; }
    if (x.g1 > x.g2 + rem2) return zavrsi(x, 1);
    if (x.g2 > x.g1 + rem1) return zavrsi(x, 2);
  } else if (x.runda % 2 === 0) {
    if (x.g1 !== x.g2) return zavrsi(x, x.g1 > x.g2 ? 1 : 2);
    if (x.runda >= MAX_RUNDI) return zavrsi(x, 0);
  }
  novaRunda(x, x.runda + 1);
}

function provjeriIstek(x) {
  if (uzivo(x.tip) || x.status !== 'IGRA' || sek(x.runda_od) < TIMEOUT) return;
  const r = x.runde.get(x.runda);
  if (!r) return;
  if (r.q_nap == null && r.q_odb == null) {
    if (sek(x.runda_od) > 120) { x.status = 'PREKINUT'; x.azuriran = now(); }
    return;
  }
  const izbor = ['sut', 'drib', 'glava'][Math.floor(Math.random() * 3)];
  r.akc = nvl(r.akc, izbor); r.q_nap = nvl(r.q_nap, 0); r.anti = nvl(r.anti, izbor); r.q_odb = nvl(r.q_odb, 0);
  rijesi(x);
}

function mojDuel(tok, id) {
  const me = ja(tok);
  me.vidjen = now();
  const x = dueli.get(id);
  if (!x) fail('Duel ne postoji.');
  const s = me.id === x.i1 ? 1 : me.id === x.i2 ? 2 : 0;
  if (!s) fail('Nisi učesnik ovog duela.');
  return [x, s];
}

function duelStanje(tok, d, relej) {
  const [x, s] = mojDuel(tok, num(d, 'duel'));
  provjeriIstek(x);
  const r = x.runde.get(x.runda) || {};
  const runde = [...x.runde.entries()].filter(([, q]) => q.ishod != null).sort((a, b) => a[0] - b[0])
    .map(([k, q]) => ({ r: k, nap: q.napadac, akc: q.akc, anti: q.anti, qn: q.q_nap == null ? null : Math.round(q.q_nap),
                        qo: q.q_odb == null ? null : Math.round(q.q_odb), ishod: q.ishod }));
  const svoj = r.napadac === s ? r.q_nap : r.q_odb, tudj = r.napadac === s ? r.q_odb : r.q_nap;
  return {
    id: x.id, tip: x.tip, status: x.status, runda: x.runda, g1: x.g1, g2: x.g2, ja: s,
    nap: r.napadac == null ? null : r.napadac,
    poslao: r.napadac != null && svoj != null ? 'D' : 'N',
    protivnik: r.napadac != null && tudj != null ? 'D' : 'N',
    preostalo: Math.max(0, Math.round(TIMEOUT - sek(x.runda_od))),
    p1: x.s1, p2: x.s2, pobj: x.pobj, e1d: x.e1d, e2d: x.e2d,
    rk: x.mec ? x.mec.kljuc : null, relej, runde: nulls(runde),
  };
}

function potez(tok, d, relej) {
  const [x, s] = mojDuel(tok, num(d, 'duel'));
  if (x.status !== 'IGRA') fail('Duel je završen.');
  if (num(d, 'runda') !== x.runda) fail('Runda je već prošla.');
  let izbor = str(d, 'izbor', 10);
  if (!['sut', 'drib', 'glava'].includes(izbor)) izbor = 'sut';
  const q = Math.min(100, Math.max(0, nvl(num(d, 'q'), 0)));
  const r = x.runde.get(x.runda);
  if (!r) fail('Runda je već prošla.');
  if (r.napadac === s) { if (r.q_nap == null) { r.akc = izbor; r.q_nap = q; } }
  else if (r.q_odb == null) { r.anti = izbor; r.q_odb = q; }
  x.azuriran = now();
  rijesi(x);
  return duelStanje(tok, d, relej);
}

function predaja(tok, d, relej) {
  const [x, s] = mojDuel(tok, num(d, 'duel'));
  if (x.status === 'IGRA') zavrsi(x, s === 1 ? 2 : 1);
  return duelStanje(tok, d, relej);
}

// ------------------------------------------------------------ utakmica uzivo (rezervni put kad WebSocket ne radi)
function mec(tok, id, data) {
  const g = igraci.get(tok);
  if (!g) fail('Nepoznat igrač. Osvježi stranicu.');
  const x = dueli.get(Number(id));
  if (!x) fail('Utakmica ne postoji.');
  const s = g.id === x.i1 ? 1 : g.id === x.i2 ? 2 : 0;
  if (!s || !x.mec) fail('Nisi učesnik ove utakmice.');
  data = data == null ? null : String(data);
  if (data && data.length > 16000) fail('Prevelika poruka.');
  if (data) { try { JSON.parse(data); } catch (e) { data = null; } }
  const m = x.mec;
  let drugo, dt;
  if (s === 1) { m.stanje = data; m.h_t = now(); drugo = m.ulaz; dt = m.g_t; }
  else { m.ulaz = data; m.g_t = now(); drugo = m.stanje; dt = m.h_t; }
  const age = sek(dt || x.kreiran);
  if (x.status === 'IGRA' && age > 25) zavrsi(x, s);
  g.vidjen = now();
  if (x.status === 'IGRA') x.azuriran = now();
  return '{"s":"' + x.status + '","a":' + age.toFixed(1) + ',"d":' + (drugo || 'null') + '}';
}

function mecKraj(tok, d, relej) {
  const [x, s] = mojDuel(tok, num(d, 'duel'));
  const g1 = Math.min(99, Math.max(0, nvl(num(d, 'g1'), 0))), g2 = Math.min(99, Math.max(0, nvl(num(d, 'g2'), 0)));
  if (s === 1 && x.status === 'IGRA' && uzivo(x.tip)) {
    x.g1 = g1; x.g2 = g2;
    zavrsi(x, g1 > g2 ? 1 : g2 > g1 ? 2 : 0);
  }
  return duelStanje(tok, d, relej);
}

// ------------------------------------------------------------ nalozi
const pokusaji = new Map(); // ime -> { n, t } pogresne lozinke
const hesh = (l, salt) => crypto.scryptSync(String(l), salt, 32).toString('hex');
function imeLoz(d) {
  const ime = String(d.ime || '').trim(), loz = String(d.lozinka || '');
  if (!/^[A-Za-z0-9_.\-]{3,20}$/.test(ime)) fail('Ime: 3 do 20 znakova (slova, brojevi, _ . -), bez razmaka.');
  if (loz.length < 6 || loz.length > 100) fail('Lozinka mora imati bar 6 znakova.');
  return [ime, loz];
}
async function registracija(tok, d) {
  if (!tok || tok.length < 16 || tok.length > 64) fail('Neispravan token.');
  const [ime, loz] = imeLoz(d);
  if (nalozi.has(ime.toLowerCase())) fail('To ime je zauzeto, izaberi drugo.');
  if (tokNalog.has(tok)) fail('Ovaj uređaj je već povezan s nalogom ' + tokNalog.get(tok) + '.');
  const salt = crypto.randomBytes(16).toString('hex');
  const n = { ime, salt, hash: hesh(loz, salt), token: tok, kreiran: now() };
  await spremiNalog(n); // prvo trajno, pa tek onda javi uspjeh
  dodajNalog(n);
  mark(igraci.get(tok)); spremi_();
  return { ok: true, ime };
}
async function login(d) {
  const [ime, loz] = imeLoz(d), k = ime.toLowerCase();
  const p = pokusaji.get(k);
  if (p && p.n >= 5 && sek(p.t) < 60) fail('Previše pogrešnih pokušaja. Sačekaj minut.');
  const n = nalozi.get(k);
  const h = hesh(loz, n ? n.salt : 'x');
  if (!n || !crypto.timingSafeEqual(Buffer.from(h, 'hex'), Buffer.from(n.hash, 'hex'))) {
    const q = p && sek(p.t) < 60 ? p : { n: 0, t: now() }; q.n++; pokusaji.set(k, q);
    fail('Pogrešno ime ili lozinka.');
  }
  pokusaji.delete(k);
  const g = igraci.get(n.token);
  return { ok: true, ime: n.ime, token: n.token, k: (g && g.karijera) || null };
}

// ------------------------------------------------------------ ulaz: isti parametri kao APEX On-Demand proces
async function api(p, relej) {
  try {
    await spreman;
    if (p.x01 === 'mec') return mec(p.x02, p.x03, p.x04);
    let d = {};
    if (p.p_clob_01) { d = JSON.parse(p.p_clob_01); if (!d || typeof d !== 'object') d = {}; }
    const t = p.x02 == null ? null : String(p.x02);
    const f = {
      prijava: () => prijava(t, d), ucitaj: () => ucitaj(d), lobi: () => lobi(t, relej),
      izazovi: () => izazovi_(t, d), odgovor: () => odgovor(t, d), otkazi: () => otkazi(t, d),
      duel_stanje: () => duelStanje(t, d, relej), potez: () => potez(t, d, relej),
      predaja: () => predaja(t, d, relej), mec_kraj: () => mecKraj(t, d, relej),
      registracija: () => registracija(t, d), login: () => login(d),
    }[p.x01];
    return JSON.stringify(f ? await f() : { err: 'Nepoznata akcija' });
  } catch (e) {
    if (!(e instanceof ApiErr)) console.error('api', p.x01, e);
    return JSON.stringify({ err: e instanceof ApiErr ? e.message : 'Greška na serveru.' });
  }
}

module.exports = { api, spremi: () => { for (const t of igraci.keys()) prljavi.add(t); return spremi_(); }, broj: () => igraci.size, spreman };
