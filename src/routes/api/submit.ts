import { createFileRoute } from "@tanstack/react-router";
import { Resend } from "resend";
import { decryptCaptchaToken } from "@/lib/captcha";

// --- IP rate limiting: one submission per IP per 24 hours ---
const submissions = new Map<string, number>(); // ip -> timestamp
const RATE_LIMIT_MS = 24 * 60 * 60 * 1000;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const last = submissions.get(ip);
  if (last && now - last < RATE_LIMIT_MS) return true;
  submissions.set(ip, now);
  // Clean up old entries periodically
  if (submissions.size > 1000) {
    for (const [key, ts] of submissions) {
      if (now - ts > RATE_LIMIT_MS) submissions.delete(key);
    }
  }
  return false;
}

// --- Gibberish detection ---
const VOWELS = "aeiouy";

function looksLikeRealWord(word: string): boolean {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length < 2) return true; // short words/numbers are fine
  if (w.length > 25) return false; // absurdly long = gibberish

  const vowels = w.split("").filter((c) => VOWELS.includes(c)).length;
  const vowelRatio = vowels / w.length;

  // Real words usually have at least 20% vowels
  if (vowelRatio < 0.2) return false;

  // Check for long consonant clusters (5+ consonants in a row is very rare in English)
  let consonantRun = 0;
  for (const c of w) {
    if (!VOWELS.includes(c)) {
      consonantRun++;
      if (consonantRun >= 5) return false;
    } else {
      consonantRun = 0;
    }
  }

  return true;
}

function isGibberish(text: string): boolean {
  const words = text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  if (words.length === 0) return true;

  const suspicious = words.filter((w) => !looksLikeRealWord(w));
  const suspiciousRatio = suspicious.length / words.length;

  // If more than 40% of words look like gibberish, reject
  return suspiciousRatio > 0.4;
}

function wordCount(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

export const Route = createFileRoute("/api/submit")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const data = await request.json().catch(() => ({}));
        const {
          type = "unknown",
          name = "",
          email = "",
          phone = "",
          role = "",
          location = "",
          collection = "",
          notes = "",
          coverLetter = "",
          items = "",
          total = "",
          payment = "",
          message = "",
          captchaToken = "",
        } = data as Record<string, string>;

        // --- IP rate limiting: one contact message per IP per 24 hours ---
        // (orders and careers are not rate-limited)
        const ip = getClientIp(request);
        if (type === "contact" && isRateLimited(ip)) {
          return Response.json(
            { error: "You've already sent a message today. Please try again tomorrow." },
            { status: 429 },
          );
        }

        // --- Message validation (contact & order messages, not careers) ---
        if (type === "contact") {
          const wc = wordCount(message);
          if (wc < 12) {
            return Response.json(
              { error: `Message must be at least 12 words (you wrote ${wc}).` },
              { status: 400 },
            );
          }
          if (isGibberish(message)) {
            return Response.json(
              {
                error:
                  "Your message doesn't look like real text. Please write in complete sentences.",
              },
              { status: 400 },
            );
          }
        }

        // Verify captcha (not required for careers applications)
        if (type !== "careers") {
          if (!captchaToken) {
            return Response.json({ error: "Captcha required" }, { status: 400 });
          }
          try {
            const payload = decryptCaptchaToken(captchaToken);
            if (!payload.passed) throw new Error("Captcha not completed");
          } catch {
            return Response.json({ error: "Invalid or expired captcha" }, { status: 400 });
          }
        }

        // Build email content
        const subject = `[Rugre ${type}] New submission`;
        const fields: string[] = [`<p><strong>Type:</strong> ${type}</p>`];
        if (name) fields.push(`<p><strong>Name:</strong> ${name}</p>`);
        if (email) fields.push(`<p><strong>Email:</strong> ${email}</p>`);
        if (phone) fields.push(`<p><strong>Phone:</strong> ${phone}</p>`);
        if (role) fields.push(`<p><strong>Role:</strong> ${role}</p>`);
        if (location) fields.push(`<p><strong>Preferred Location:</strong> ${location}</p>`);
        if (collection) fields.push(`<p><strong>Collection Point:</strong> ${collection}</p>`);
        if (items)
          fields.push(`<p><strong>Items:</strong><br/>${items.replace(/\n/g, "<br/>")}</p>`);
        if (total) fields.push(`<p><strong>Total:</strong> ${total}</p>`);
        if (payment) fields.push(`<p><strong>Payment:</strong> ${payment}</p>`);
        if (notes)
          fields.push(`<p><strong>Notes:</strong><br/>${notes.replace(/\n/g, "<br/>")}</p>`);
        if (coverLetter)
          fields.push(
            `<p><strong>Cover Letter:</strong><br/>${coverLetter.replace(/\n/g, "<br/>")}</p>`,
          );
        if (message)
          fields.push(`<p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>`);

        const html = `<h2>Rugre Bakery form submission</h2>${fields.join("\n")}`;

        const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
        const emailTo = process.env.EMAIL_TO || "hello@rugre.bakery";
        const emailFrom = process.env.EMAIL_FROM || "Rugre Bakery <onboarding@resend.dev>";

        if (resend) {
          try {
            await resend.emails.send({ from: emailFrom, to: emailTo, subject, html });
          } catch (err) {
            console.error("Resend error:", err);
            return Response.json({ error: "Failed to send email" }, { status: 500 });
          }
        } else {
          console.warn("RESEND_API_KEY is missing; email not sent. Submission logged:");
          console.log(`[form submission: ${type}]`, {
            name,
            email,
            phone,
            role,
            location,
            message,
          });
        }

        return Response.json({ ok: true });
      },
    },
  },
});
