// Receives the contact form and sends it to the mailbox through Brevo.
// Every other request gets the static site. Nothing is stored or logged here.
//
// Secret to set on Cloudflare, never in this repository: BREVO_API_KEY.

const TO = { email: "dc@donatocorbacio.dev", name: "Donato Corbacio" };
const FROM = { email: "sito@donatocorbacio.dev", name: "Modulo del sito" };
export const LIMITS = { name: 70, email: 254, call: 120, message: 3000 };
const MAX_BODY = 16_000;

const reply = (status, code) =>
  new Response(JSON.stringify({ code }), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });

const oneLine = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function readForm(data) {
  const name = oneLine(data?.name);
  const email = oneLine(data?.email);
  const call = oneLine(data?.call);
  const message = typeof data?.message === "string" ? data.message.trim() : "";
  const valid =
    name.length <= LIMITS.name &&
    call.length <= LIMITS.call &&
    email.length <= LIMITS.email && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) &&
    message && message.length <= LIMITS.message;
  return valid ? { name, email, call, message } : null;
}

async function contact(request, env) {
  if (request.method !== "POST") return reply(405, "method");
  // Only this site's own page: another site cannot send JSON here from a browser.
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, "origin");
  if (!request.headers.get("Content-Type")?.startsWith("application/json")) return reply(415, "type");
  if (Number(request.headers.get("Content-Length")) > MAX_BODY) return reply(413, "size");

  let data;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY) return reply(413, "size");
    data = JSON.parse(body);
  } catch {
    return reply(400, "invalid");
  }
  // A field people never see. Bots fill it in: answer as if it had worked.
  if (data?.website) return reply(200, "sent");

  const form = readForm(data);
  if (!form) return reply(400, "invalid");

  // One shared counter, so no visitor's IP address is used.
  if (env.CONTACT_LIMIT && !(await env.CONTACT_LIMIT.limit({ key: "contact" })).success) return reply(429, "busy");
  if (!env.BREVO_API_KEY) return reply(503, "unavailable");

  const text = `Nome: ${form.name || "non indicato"}\nEmail: ${form.email}${form.call ? `\nChiamata proposta: ${form.call}` : ""}\n\n${form.message}`;
  try {
    const sent = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sender: FROM,
        to: [TO],
        replyTo: form.name ? { email: form.email, name: form.name } : { email: form.email },
        subject: `Richiesta dal sito: ${form.name || form.email}`,
        textContent: text,
        htmlContent: `<p style="white-space:pre-wrap">${escapeHtml(text)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return sent.ok ? reply(200, "sent") : reply(502, "unavailable");
  } catch {
    return reply(502, "unavailable");
  }
}

// Proves to Google Search Console who owns the site. It must stay online. It is
// answered here because the static files redirect addresses ending in .html.
const GOOGLE_FILE = "google1945b7bbeb197863.html";

const worker = {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return contact(request, env);
    if (pathname === `/${GOOGLE_FILE}`) {
      return new Response(`google-site-verification: ${GOOGLE_FILE}`, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Content-Type-Options": "nosniff" } });
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
