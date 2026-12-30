import nodemailer from "nodemailer";

export const runtime = "nodejs";

type Payload = { name?: string; company?: string; projectType?: string; message?: string; website?: string; email?: string; phone?: string };

// Very small in-memory rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });

  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill the hidden "website" field.
  if (clean(body.website)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const projectType = clean(body.projectType, 60);
  const message = clean(body.message, 4000);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  if (!name || !message) return Response.json({ error: "Please add your name and a message." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "That email address does not look right." }, { status: 400 });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return Response.json({ error: "The enquiry form is not connected yet. Please email sales@xecato.com." }, { status: 503 });
  }

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 465),
    secure: Number(SMTP_PORT ?? 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows = [
    ["Name", name],
    ["Company", company],
    ["Email", email],
    ["Phone", phone],
    ["Project type", projectType],
  ].filter(([, v]) => v);

  try {
    await transport.sendMail({
      from: CONTACT_FROM || SMTP_USER,
      to: CONTACT_TO || "sales@xecato.com",
      replyTo: email || undefined,
      subject: `Website enquiry: ${projectType || "General"} — ${name}`,
      text: [...rows.map(([k, v]) => `${k}: ${v}`), "", message].join("\n"),
      html: `<table style="font:14px/1.6 sans-serif">${rows.map(([k, v]) => `<tr><td style="padding:2px 12px 2px 0;color:#777">${k}</td><td>${escape(v)}</td></tr>`).join("")}</table><p style="font:14px/1.6 sans-serif;white-space:pre-wrap">${escape(message)}</p>`,
    });
  } catch (err) {
    console.error("contact: send failed", err);
    return Response.json({ error: "We could not send your message. Please email sales@xecato.com." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
