// proxy.js - simple CORS proxy for waitlist API
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors({ origin: '*' })); // Allow all origins
app.use(express.json());

const TARGET_URL = 'https://bridge-gad-dev.aagento.ai/api/v1/waitlist';

app.post('/waitlist', async (req, res) => {
  try {
    const response = await fetch(TARGET_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Proxy failed' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`CORS proxy listening on http://localhost:${PORT}`));
