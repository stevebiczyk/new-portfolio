import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../.next/contact-tests/app/api/contact/route.js";

process.env.CONTACT_TO_EMAIL = "owner@example.com";
process.env.CONTACT_FROM_EMAIL = "form@example.com";
process.env.RESEND_API_KEY = "test-only";

const valid = { name: "Sam", email: "sam@example.com", message: "Hello" };
const post = (body) =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );

const send = mock.method(globalThis, "fetch", async () =>
  Response.json({ id: "mock-id" })
);

test("invalid input and bot submissions never reach Resend", async () => {
  for (const body of [
    "{",
    null,
    {},
    { ...valid, service: "unknown" },
    { ...valid, service: ["starter"] },
    { ...valid, name: 1 },
    { ...valid, email: "invalid" },
    { ...valid, name: "Sam\r\nBcc: Test" },
    { ...valid, message: " " },
    { ...valid, message: "x".repeat(5001) },
    { ...valid, extra: "x".repeat(33000) },
  ])
    assert.equal((await post(body)).status, 400);
  assert.equal((await post({ ...valid, website: "bot" })).status, 200);
  assert.equal(send.mock.callCount(), 0);
});

test("missing configuration stays private", async () => {
  delete process.env.RESEND_API_KEY;
  const response = await post(valid);
  process.env.RESEND_API_KEY = "test-only";
  assert.equal(response.status, 503);
  assert.doesNotMatch(await response.text(), /RESEND|CONTACT_/);
});

test("provider failure is not reported as success", async () => {
  send.mock.mockImplementationOnce(async () =>
    Response.json({ message: "private" }, { status: 403 })
  );
  const response = await post(valid);
  assert.equal(response.status, 502);
  assert.equal((await response.json()).ok, false);
});

test("accepted email returns success", async () => {
  assert.deepEqual(await (await post(valid)).json(), { ok: true });
});

test("network failure keeps the result unsuccessful", async () => {
  send.mock.mockImplementationOnce(async () => {
    throw new Error("offline");
  });
  const response = await post(valid);
  assert.equal(response.ok, false);
  assert.equal((await response.json()).ok, false);
});

test("only a recognised service name is passed to the mail provider", async () => {
  const response = await post({ ...valid, service: "business" });
  assert.equal(response.status, 200);
  const [, init] = send.mock.calls.at(-1).arguments;
  const mail = JSON.parse(init.body);
  assert.match(mail.text, /Service: Business Website/);
  assert.match(mail.text, /Hello/);
});
