// Lokalni test: node test.js (server mora raditi na PORT 10000)
const U = 'ws://localhost:' + (process.env.PORT || 10000) + '/?duel=42&k=abcdefabcdefabcdef12';
const a = new WebSocket(U + '&s=1'), got = [];
a.onmessage = e => got.push('A:' + e.data);
a.onopen = () => {
  const b = new WebSocket(U + '&s=2');
  b.onmessage = e => { got.push('B:' + e.data); if (e.data.startsWith('d')) b.send('d{"mx":1}'); };
  b.onopen = () => { a.send('d' + JSON.stringify(Array(400).fill(1.23))); b.send('p123'); };
  setTimeout(() => { b.close(); setTimeout(() => { console.log(got.map(s => s.slice(0, 30))); process.exit(0); }, 300); }, 500);
};
