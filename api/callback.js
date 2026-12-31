module.exports = async (req, res) => {
  const { code, state } = req.query;
  const saved = /(?:^|;\s*)oauth_state=([a-f0-9]+)/.exec(req.headers.cookie || "");
  if (!code || !saved || saved[1] !== state) return res.status(400).send("Invalid login request");

  const r = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = await r.json();
  if (!data.access_token) return res.status(401).send("GitHub login failed");

  const origin = JSON.stringify(`https://${req.headers.host}`);
  const msg = JSON.stringify(
    "authorization:github:success:" + JSON.stringify({ token: data.access_token, provider: "github" })
  ).replace(/</g, "\\u003c");

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.send(`<!doctype html><script>
const origin = ${origin};
addEventListener("message", e => {
  if (e.origin === origin) opener.postMessage(${msg}, origin);
});
opener.postMessage("authorizing:github", origin);
</script>`);
};
