// server.js
import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;
const COC_API_KEY = process.env.COC_API_KEY; // stored securely in Render

// Get clan members
app.get("/clan/:tag", async (req, res) => {
  const clanTag = encodeURIComponent(req.params.tag);
  try {
    const response = await fetch(`https://api.clashofclans.com/v1/clans/${clanTag}`, {
      headers: { Authorization: `Bearer ${COC_API_KEY}` }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
