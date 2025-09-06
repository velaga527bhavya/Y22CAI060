const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const urlRoutes = require("./urlRoutes");
const Url = require("./urlModel");
const logger = require("./logger");

const app = express();
app.use(express.json());
app.use(logger);

app.use("/shorturls", urlRoutes);

// redirect route
app.get("/:code", async (req, res) => {
  try {
    const code = req.params.code;
    const data = await Url.findOne({ code });

    if (!data) return res.status(404).json({ msg: "Code not found" });
    if (new Date() > data.expiry) return res.status(410).json({ msg: "Link expired" });

    // record click
    data.clicks.push({ time: new Date(), ref: req.get("Referrer") || "direct", ip: req.ip });
    data.totalClicks++;
    await data.save();

    return res.redirect(data.original);
  } catch (e) {
    res.status(500).json({ msg: "Server problem" });
  }
});

const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/urlshort")
  .then(() => {
    console.log("DB connected");
    app.listen(PORT, () => console.log("Running on port", PORT));
  })
  .catch(err => console.log("DB error:", err.message));
