import { options } from "../../../data/services";
import { Resend } from "resend";

export const runtime = "nodejs";

const invalid = () =>
  Response.json(
    { ok: false, error: "Check your name, email and message." },
    { status: 400 }
  );

async function readForm(req: Request) {
  if (!req.body) return null;
  const reader = req.body.getReader();
  const bytes = new Uint8Array(32 * 1024);
  let offset = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (offset + value.length > bytes.length) {
      await reader.cancel();
      return null;
    }
    bytes.set(value, offset);
    offset += value.length;
  }
  try {
    return JSON.parse(new TextDecoder().decode(bytes.subarray(0, offset)));
  } catch {
    return null;
  }
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    const body = await readForm(req);
    if (!body || typeof body !== "object") return invalid();
    if (body.website !== undefined && typeof body.website !== "string")
      return invalid();
    if (body.website?.trim()) return Response.json({ ok: true });

    const service = options.find(({ id }) => id === body.service);
    if (body.service !== undefined && !service) {
      return Response.json(
        { ok: false, error: "Choose a listed service or General enquiry." },
        { status: 400 }
      );
    }
    const { name, email, message } = body;
    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 120 ||
      typeof email !== "string" ||
      email.length > 254 ||
      !isValidEmail(email.trim()) ||
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 5000 ||
      /[\r\n]/.test(name + email)
    )
      return invalid();

    if (!apiKey || !to || !from) {
      return Response.json(
        { ok: false, error: "Please email me directly." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: email.trim(),
      subject: `Portfolio inquiry — ${name}`,
      text:
        (service ? "Service: " + service.name + "\n" : "") +
        `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
    });

    if (error || !data?.id) {
      return Response.json(
        { ok: false, error: "Please try again or email me directly." },
        { status: 502 }
      );
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to send message." },
      { status: 500 }
    );
  }
}
