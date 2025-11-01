const fetch = require("node-fetch");

async function ping() {
  try {
    const res = await fetch("https://brainrot-dispatch.vercel.app/api/dispatch");
    const text = await res.text();
    console.log(`[${new Date().toISOString()}] ${text}`);
  } catch (err) {
    console.error("❌ Error pinging:", err.message);
  }
}

setInterval(ping, 1000); // every second
