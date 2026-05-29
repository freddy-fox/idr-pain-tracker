export default async function handler(req, res) {
  try {
    // Fetch current USD/IDR rate
    const resp = await fetch('https://api.frankfurter.app/latest?from=USD&to=IDR');
    const data = await resp.json();
    const rate = Math.round(data.rates.IDR).toLocaleString('id-ID');

    // SVG OG image — 1200x630
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630">
      <stop offset="0%" stop-color="#0a0a0f"/>
      <stop offset="100%" stop-color="#1c1c2e"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0" y1="0" x2="800" y2="0">
      <stop offset="0%" stop-color="#ff6b6b"/>
      <stop offset="100%" stop-color="#f1c40f"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="1200" height="4" fill="#e74c3c"/>

  <!-- Title -->
  <text x="600" y="160" text-anchor="middle" font-family="system-ui,sans-serif" font-size="72" font-weight="800" fill="url(#titleGrad)">IDR Pain Tracker</text>
  <text x="600" y="210" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" fill="#8888a0" font-style="italic">Pantau Penderitaan Rupiah — Real-Time</text>

  <!-- Rate -->
  <text x="600" y="340" text-anchor="middle" font-family="monospace" font-size="96" font-weight="800" fill="#e0e0e8">USD/IDR = Rp${rate}</text>

  <!-- Stats row -->
  <text x="250" y="460" text-anchor="middle" font-family="system-ui,sans-serif" font-size="24" fill="#8888a0">${data.date}</text>
  <text x="600" y="460" text-anchor="middle" font-family="system-ui,sans-serif" font-size="24" fill="#8888a0">Real-time ECB rates</text>
  <text x="950" y="460" text-anchor="middle" font-family="system-ui,sans-serif" font-size="24" fill="#8888a0">Daily updates</text>

  <!-- Footer -->
  <text x="600" y="560" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" fill="#555568">idr.nousresearch.com</text>
</svg>`;

    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=120');
    res.status(200).send(svg);
  } catch (err) {
    res.status(502).send('OG image unavailable');
  }
}
