// Path in the repository: netlify/functions/dm.mjs
export default {
  async formSubmitted(event) {
    const d = event.data;
    const headers = {
      Authorization: `Bot ${process.env.DISCORD_TOKEN}`,
      "Content-Type": "application/json",
    };
    const api = async (path, body) => {
      const res = await fetch("https://discord.com/api/v10" + path, {
        method: "POST", headers, body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`Discord ${res.status}: ${await res.text()}`);
      return res.json();
    };
    const dm = await api("/users/@me/channels", { recipient_id: process.env.DISCORD_USER_ID });
    const lines = [
      "🛒 New order from the website (payment NOT verified)",
      `Items: ${d.order}`,
      `Payment: ${d.method}`,
    ];
    if (d.type) lines.push(`Gift card: ${d.type}, ${d.amount}`, "Code: check your email or Netlify Forms");
    await api(`/channels/${dm.id}/messages`, {
      content: lines.join("\n").slice(0, 1900),
      allowed_mentions: { parse: [] },
    });
  },
};
