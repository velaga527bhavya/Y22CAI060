const express = require("express");
const router = express.Router();
const Url = require("./urlModel");

function makeCode(len = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < len; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// create short url
// create short url
router.post("/", async (req, res) => {
  try {
    const { url, validity, shortcode } = req.body;
    console.log("Incoming request body:", req.body);   // 🟢 Debug log

    if (!url) return res.status(400).json({ msg: "URL is required" });

    const code = shortcode || makeCode();
    const exists = await Url.findOne({ code });
    if (exists) return res.status(409).json({ msg: "Code already exists" });

    const minutes = validity || 30;
    const expiry = new Date(Date.now() + minutes * 60000);

    const newUrl = await Url.create({ original: url, code, expiry });
    console.log("Created new URL:", newUrl);   // 🟢 Debug log

    res.status(201).json({
      shortLink: `${req.protocol}://${req.get("host")}/${code}`,
      expiry: expiry.toISOString()
    });
  } catch (e) {
    console.error("Create URL error:", e);    // 🟢 Print full error
    res.status(500).json({ msg: "Error creating short URL" });
  }
});


// get stats
router.get("/:code", async (req, res) => {
  try {
    const code = req.params.code;
    const data = await Url.findOne({ code });
    if (!data) return res.status(404).json({ msg: "Code not found" });

    res.json({
      original: data.original,
      createdAt: data.createdAt,
      expiry: data.expiry,
      totalClicks: data.totalClicks,
      clicks: data.clicks
    });
  } catch (e) {
    res.status(500).json({ msg: "Error getting stats" });
  }
});

module.exports = router;
