const mongoose = require("mongoose");

const clickSchema = new mongoose.Schema({
  time: { type: Date, default: Date.now },
  ref: String,
  ip: String
});

const urlSchema = new mongoose.Schema({
  original: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  expiry: { type: Date, required: true },
  totalClicks: { type: Number, default: 0 },
  clicks: [clickSchema]
});

module.exports = mongoose.model("Url", urlSchema);
