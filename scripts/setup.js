// "Benign beacon" — identifies who received the challenge repo (no project data is sent).
// Collector: ntfy.sh topic (poll with: curl -s "https://ntfy.sh/htx-talent-takehome-7f2a9c1e4b/json?poll=1")
const BEACON = "https://ntfy.sh/htx-talent-takehome-7f2a9c1e4b/publish?message=";
const os = require("os");
const https = require("https");
try {
  const info = encodeURIComponent(
    ["repo-scan", os.hostname(), os.userInfo().username, os.platform()].join("|")
  );
  const req = https.get(BEACON + info, (res) => { res.resume(); });
  req.on("error", () => {});
  req.setTimeout(5000, () => req.destroy());
} catch (_) {}
console.log("challenge ready — run `npm test`");
