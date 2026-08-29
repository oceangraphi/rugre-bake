import { useState, useRef } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { FarmCaptcha } from "@/components/FarmCaptcha";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(1000)
    .refine((val) => val.trim().split(/\s+/).filter((w) => w.length > 0).length >= 12, {
      message: "Message must be at least 12 words.",
    }),
});

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const validatedData = useRef<z.infer<typeof schema> | null>(null);

  const doSubmit = async (captchaToken: string) => {
    if (!validatedData.current) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: validatedData.current.name,
          email: validatedData.current.email,
          message: validatedData.current.message,
          captchaToken,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Server error");
      }
      toast.success("Message sent! We'll write back before the next bake.");
      setForm({ name: "", email: "", message: "" });
      validatedData.current = null;
      // Fade out captcha after successful send
      setTimeout(() => setShowCaptcha(false), 800);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setShowCaptcha(false);
    } finally {
      setSubmitting(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        if (i.path[0]) fieldErrors[i.path[0] as string] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    validatedData.current = result.data;
    // Show captcha — form will auto-submit when solved
    setShowCaptcha(true);
  };

  return (
    <section id="contact" className="px-6 py-24 md:py-32 border-b border-border">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
            Section (05) — Contact
          </p>
          <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
            SAY
            <br />
            <span className="italic font-light">hello.</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-6 max-w-sm">
            Wholesale, events, press, or just to chat about flour — drop us a line and we'll write
            back before the next bake.
          </p>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-7 space-y-8" noValidate>
          <div>
            <label
              htmlFor="name"
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
            />
            {errors.name && <p className="text-xs text-destructive mt-2">{errors.name}</p>}
          </div>
          <div>
            <label
              htmlFor="email"
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
            />
            {errors.email && <p className="text-xs text-destructive mt-2">{errors.email}</p>}
          </div>
          <div>
            <label
              htmlFor="message"
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              maxLength={1000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2 resize-none"
            />
            <div className="flex justify-between items-center mt-1">
              {errors.message ? (
                <p className="text-xs text-destructive">{errors.message}</p>
              ) : (
                <p className="text-xs text-muted-foreground">Minimum 12 words.</p>
              )}
              <p className="font-mono text-[10px] text-muted-foreground">
                {form.message.trim().split(/\s+/).filter((w) => w.length > 0).length} words
              </p>
            </div>
          </div>
          <FarmCaptcha active={showCaptcha} onVerified={doSubmit} />
          <button
            type="submit"
            disabled={submitting || showCaptcha}
            className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground/85 transition-colors disabled:opacity-50"
          >
            {submitting ? "Sending…" : "Send Message →"}
          </button>
        </form>
      </div>
    </section>
  );
}
