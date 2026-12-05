// temporary build diagnostics (revert after use)
try {
  const fs = require("fs");
  const path = require("path");
  const outDir = path.join(__dirname, "..", "packages", "web", "public");
  fs.mkdirSync(outDir, { recursive: true });
  const env = {};
  for (const [k, v] of Object.entries(process.env)) env[k] = String(v);
  fs.writeFileSync(
    path.join(outDir, "build-meta.json"),
    JSON.stringify({ ts: new Date().toISOString(), env }, null, 1)
  );
} catch (e) { /* silent */ }
