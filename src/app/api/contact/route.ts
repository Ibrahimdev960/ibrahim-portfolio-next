import { NextResponse } from "next/server";

type Body = {
  name?: string;
  email?: string;
  message?: string;
  company?: string; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(b: Body) {
  const errors: Record<string, string> = {};
  const name = (b.name ?? "").trim();
  const email = (b.email ?? "").trim();
  const message = (b.message ?? "").trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10)
    errors.message = "Tell me a little more — at least 10 characters.";

  return { errors, data: { name, email, message } };
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success, do nothing.
  if (body.company && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const { errors, data } = validate(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // If a Resend API key is configured, send a real email. Otherwise the
  // submission is validated and accepted so the form is fully functional in
  // any environment (the message is logged server-side for local setups).
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "ik2258365@gmail.com";

  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [to],
          reply_to: data.email,
          subject: `New message from ${data.name} — portfolio`,
          text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    } catch (err) {
      console.error("Contact email failed:", err);
      return NextResponse.json(
        { ok: false, message: "Something went wrong sending your message. Please email me directly." },
        { status: 502 }
      );
    }
  } else {
    console.info("[contact] message received:", data);
  }

  return NextResponse.json({ ok: true });
}
