export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Cache at Vercel edge for 10 minutes
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=120');

  try {
    const targets = 'IDR,SGD,MYR,EUR,GBP,JPY,AUD,CNY';
    const todayUrl = `https://api.frankfurter.app/latest?from=USD&to=${targets}`;
    const todayResp = await fetch(todayUrl);
    if (!todayResp.ok) throw new Error(`Upstream ${todayResp.status}`);
    const todayData = await todayResp.json();

    // Try to get yesterday's rates for day-over-day change
    let yesterdayData = null;
    try {
      const d = new Date();
      d.setDate(d.getDate() - 2);
      for (let i = 0; i < 5; i++) {
        const dateStr = d.toISOString().slice(0, 10);
        const yestUrl = `https://api.frankfurter.app/${dateStr}?from=USD&to=${targets}`;
        const yestResp = await fetch(yestUrl);
        if (yestResp.ok) { yesterdayData = await yestResp.json(); break; }
        d.setDate(d.getDate() - 1);
      }
    } catch { /* yesterday unavailable */ }

    // Fetch 90-day history for USD/IDR sparkline
    let history = null;
    try {
      const endDate = todayData.date;
      const start = new Date();
      start.setDate(start.getDate() - 90);
      const startDate = start.toISOString().slice(0, 10);
      const histUrl = `https://api.frankfurter.app/${startDate}..${endDate}?from=USD&to=IDR`;
      const histResp = await fetch(histUrl);
      if (histResp.ok) history = await histResp.json();
    } catch { /* history unavailable */ }

    // Fetch 10-day history for all currencies (weekly avg change)
    let monthlyHistory = null;
    try {
      const endDate = todayData.date;
      const start = new Date();
      start.setDate(start.getDate() - 10);
      const startDate = start.toISOString().slice(0, 10);
      const mUrl = `https://api.frankfurter.app/${startDate}..${endDate}?from=USD&to=${targets}`;
      const mResp = await fetch(mUrl);
      if (mResp.ok) monthlyHistory = await mResp.json();
    } catch { /* monthly history unavailable */ }

    res.status(200).json({
      today: todayData,
      yesterday: yesterdayData,
      history: history,
      monthlyHistory: monthlyHistory,
    });
  } catch (err) {
    res.status(502).json({ error: 'Gagal fetch kurs 😢', detail: err.message });
  }
}
