const crypto = require("crypto");

module.exports = (req, res) => {
  const id = process.env.GITHUB_CLIENT_ID;
  if (!id) return res.status(500).send("GITHUB_CLIENT_ID is missing");
  const state = crypto.randomBytes(16).toString("hex");
  res.setHeader("Set-Cookie", `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600`);
  const q = new URLSearchParams({
    client_id: id,
    redirect_uri: `https://${req.headers.host}/api/callback`,
    scope: "repo",
    state,
  });
  res.writeHead(302, { Location: `https://github.com/login/oauth/authorize?${q}` });
  res.end();
};
