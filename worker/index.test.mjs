import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import worker from "./index.mjs";

const SITE = "https://example.test";
const good = { name: "Anna Verdi", email: "anna@example.com", message: "Ricopiamo gli ordini a mano." };
const realFetch = globalThis.fetch;
let calls;
let answer;

beforeEach(() => {
  calls = [];
  answer = () => new Response("{}", { status: 201 });
  globalThis.fetch = async (url, init) => { calls.push({ url, init, body: JSON.parse(init.body) }); return answer(); };
});
afterEach(() => { globalThis.fetch = realFetch; });

const send = (body, { headers = {}, method = "POST", env = {} } = {}) =>
  worker.fetch(
    new Request(`${SITE}/api/contact`, {
      method,
      headers: { Origin: SITE, "Content-Type": "application/json", ...headers },
      body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
    }),
    { BREVO_API_KEY: "test-key", ...env },
  );

test("sends a valid message, with the visitor as reply address", async () => {
  const res = await send(good);
  assert.equal(res.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.brevo.com/v3/smtp/email");
  assert.equal(calls[0].init.headers["api-key"], "test-key");
  assert.deepEqual(calls[0].body.replyTo, { email: good.email, name: good.name });
  assert.deepEqual(calls[0].body.to.map((t) => t.email), ["dc@donatocorbacio.dev"]);
  assert.match(calls[0].body.textContent, /Ricopiamo gli ordini/);
});

test("the name is optional", async () => {
  assert.equal((await send({ ...good, name: "  " })).status, 200);
  assert.deepEqual(calls[0].body.replyTo, { email: good.email });
  assert.equal(calls[0].body.subject, `Richiesta dal sito: ${good.email}`);
});

test("a suggested call time is optional and stays on one line", async () => {
  await send(good);
  assert.doesNotMatch(calls[0].body.textContent, /Chiamata/);
  await send({ ...good, call: "martedì\ndopo le 17" });
  assert.match(calls[1].body.textContent, /^Chiamata proposta: martedì dopo le 17$/m);
});

test("the visitor cannot change the recipient or add HTML and lines", async () => {
  await send({ ...good, name: "Anna\r\nBcc: x@example.com", message: "<img src=x onerror=alert(1)>", to: "x@example.com" });
  assert.equal(calls[0].body.to.length, 1);
  assert.equal(calls[0].body.to[0].email, "dc@donatocorbacio.dev");
  assert.doesNotMatch(calls[0].body.subject, /[\r\n]/);
  assert.doesNotMatch(calls[0].body.htmlContent, /<img/);
});

for (const [what, change] of Object.entries({
  "long call time": { call: "a".repeat(121) },
  "long name": { name: "a".repeat(71) },
  "wrong email": { email: "anna" },
  "two emails": { email: "a@example.com,b@example.com" },
  "empty message": { message: "\n" },
  "long message": { message: "a".repeat(3001) },
  "message that is not text": { message: { a: 1 } },
})) {
  test(`refuses: ${what}`, async () => {
    assert.equal((await send({ ...good, ...change })).status, 400);
    assert.equal(calls.length, 0);
  });
}

test("refuses broken JSON, null, other methods, other sites, forms and big bodies", async () => {
  assert.equal((await send("{")).status, 400);
  assert.equal((await send("null")).status, 400);
  assert.equal((await send(null, { method: "GET" })).status, 405);
  assert.equal((await send(good, { headers: { Origin: "https://other.test" } })).status, 403);
  assert.equal((await send("a=b", { headers: { "Content-Type": "application/x-www-form-urlencoded" } })).status, 415);
  assert.equal((await send({ ...good, extra: "a".repeat(20_000) })).status, 413);
  assert.equal(calls.length, 0);
});

test("a bot that fills the hidden field gets a normal answer, but nothing is sent", async () => {
  assert.equal((await send({ ...good, website: "https://spam.test" })).status, 200);
  assert.equal(calls.length, 0);
});

test("stops when there are too many messages", async () => {
  const keys = [];
  const CONTACT_LIMIT = { limit: async ({ key }) => { keys.push(key); return { success: false }; } };
  assert.equal((await send(good, { env: { CONTACT_LIMIT } })).status, 429);
  assert.deepEqual(keys, ["contact"]);
  assert.equal(calls.length, 0);
});

test("never says sent when it was not", async () => {
  assert.equal((await send(good, { env: { BREVO_API_KEY: undefined } })).status, 503);
  answer = () => new Response("{}", { status: 401 });
  assert.equal((await send(good)).status, 502);
  answer = () => { throw new Error("network"); };
  assert.equal((await send(good)).status, 502);
});

test("leaves every other address to the static site", async () => {
  const res = await worker.fetch(new Request(`${SITE}/privacy/`), { ASSETS: { fetch: async () => new Response("page") } });
  assert.equal(await res.text(), "page");
});

test("answers Google's ownership check without a redirect", async () => {
  const res = await worker.fetch(new Request(`${SITE}/google1945b7bbeb197863.html`), {});
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "google-site-verification: google1945b7bbeb197863.html");
});
