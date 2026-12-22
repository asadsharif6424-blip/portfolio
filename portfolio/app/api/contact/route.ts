import { limited } from "@/lib/limit";

const fail = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (limited(req, "contact", 5, 600_000)) return fail("Too many attempts. Please try later.", 429);
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return fail("Invalid request.");
  if (b.company) return Response.json({ ok: true }); // honeypot: bots fill this
  const get = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");
  const name = get("name"), email = get("email"), subject = get("subject"), message = get("message");
  if (name.length < 2 || name.length > 80) return fail("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return fail("Please enter a valid email.");
  if (subject.length < 2 || subject.length > 120) return fail("Please enter a subject.");
  if (message.length < 10 || message.length > 3000) return fail("Message must be 10 to 3000 characters.");

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) return fail("Email delivery is not set up yet, so your message was not sent.", 503);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [CONTACT_TO], reply_to: email,
        subject: `[Portfolio] ${subject.replace(/[\r\n]+/g, " ")}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return fail("Sending failed. Please try again later.", 502);
  }
}
