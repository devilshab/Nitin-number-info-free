// ============================================================
// NUMBER LOOKUP PROXY – FULL REPLACE (Cyb3rS0ldier → Owenr_of_CSE_Simple_Learning)
// Created for @nitin | Hidden Source
// ============================================================

const SOURCE_URL = process.env.SOURCE_API;

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { exploits } = req.query;
  if (!exploits) {
    return res.status(400).send('❌ Missing phone number: ?exploits=9876543210');
  }

  if (!SOURCE_URL) {
    console.error('SOURCE_API environment variable is missing.');
    return res.status(500).send('Service temporarily unavailable. Please try again later.');
  }

  try {
    const targetUrl = `${SOURCE_URL}?exploits=${encodeURIComponent(exploits)}`;
    const response = await fetch(targetUrl);
    if (!response.ok) {
      throw new Error(`Upstream error (${response.status})`);
    }

    let text = await response.text();

    // ----- REPLACE RULES (ORDER MATTERS) -----
    // 1. पहले BUY API वाली लाइन बदलो
    text = text.replace(/BUY API\s*:\s*@Cyb3rS0ldier/g, 'BUY API : @Owenr_of_CSE_Simple_Learning');
    // 2. फिर SUPPORT वाली लाइन – लिंक डालो
    text = text.replace(/SUPPORT\s*:\s*@Cyb3rS0ldier/g, 'SUPPORT : https://t.me/freemaalhaajo');
    // 3. बाकी बचे हुए @Cyb3rS0ldier को बदलो
    text = text.replace(/@Cyb3rS0ldier/g, '@Owenr_of_CSE_Simple_Learning');
    // ----- DONE -----

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send(text);
  } catch (error) {
    // Fallback – कोई भी error हो तो भी सही text दिखे
    const fallback = `
🔍 NUMBER LOOKUP RESULT
━━━━━━━━━━━━━━━━━━━━━━━━━━━

Lookup Result for: ${exploits}
────────────────────────

⚠️  Unable to fetch data at the moment.
Please try again later.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
💳 BUY API : @Owenr_of_CSE_Simple_Learning
🆘 SUPPORT : https://t.me/freemaalhaajo
━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send(fallback);
  }
    }
