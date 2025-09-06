const fs = require("fs");

module.exports = (req, res, next) => {
  const text = `${new Date().toISOString()} | ${req.method} ${req.url} | body=${JSON.stringify(req.body)}\n`;
  fs.appendFileSync("logs.txt", text);
  next();
};
