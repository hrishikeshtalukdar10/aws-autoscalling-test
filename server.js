
const express = require("express");
const os = require("os");
const crypto = require("crypto");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({
    message: "AWS Auto Scaling Lab",
    hostname: os.hostname(),
    platform: os.platform(),
    status: "running"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

// CPU-intensive endpoint for controlled load testing
app.get("/cpu", (req, res) => {
  const duration = Math.min(
    Math.max(Number(req.query.seconds) || 2, 1),
    5
  );

  const end = Date.now() + duration * 1000;
  let iterations = 0;

  while (Date.now() < end) {
    crypto.pbkdf2Sync(
      "aws-lab",
      "test-salt",
      1000,
      32,
      "sha256"
    );
    iterations++;
  }

  res.json({
    hostname: os.hostname(),
    duration,
    iterations,
    status: "completed"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AWS lab application running on port ${PORT}`);
});
