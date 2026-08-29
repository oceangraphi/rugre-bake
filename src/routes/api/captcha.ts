import { createFileRoute } from "@tanstack/react-router";
import { encryptCaptchaToken, decryptCaptchaToken, sampleIcons } from "@/lib/captcha";

export const Route = createFileRoute("/api/captcha")({
  server: {
    handlers: {
      GET: async () => {
        const icons = sampleIcons();
        const correct = icons[Math.floor(Math.random() * icons.length)]!;
        const token = encryptCaptchaToken({ round: 1, used: icons, correct, ts: Date.now() });
        return Response.json({
          icons,
          target: correct,
          token,
          round: 1,
          total: 3,
          status: "continue",
        });
      },

      POST: async ({ request }) => {
        const body = await request.json().catch(() => ({}));
        const { token, answer } = body as { token?: string; answer?: string };

        let payload;
        try {
          if (!token) throw new Error("Missing token");
          payload = decryptCaptchaToken(token);
        } catch {
          return Response.json(
            { status: "fail", message: "Invalid or expired captcha token" },
            { status: 400 },
          );
        }

        if (String(answer) !== String(payload.correct)) {
          return Response.json({ status: "fail", message: "Incorrect icon" });
        }

        if ((payload.round ?? 1) >= 3) {
          const passToken = encryptCaptchaToken({
            passed: true,
            used: payload.used,
            ts: Date.now(),
          });
          return Response.json({ status: "pass", token: passToken });
        }

        const nextRound = (payload.round ?? 1) + 1;
        const icons = sampleIcons(payload.used ?? []);
        const correct = icons[Math.floor(Math.random() * icons.length)]!;
        const newToken = encryptCaptchaToken({
          round: nextRound,
          used: [...(payload.used ?? []), ...icons],
          correct,
          ts: Date.now(),
        });
        return Response.json({
          icons,
          target: correct,
          token: newToken,
          round: nextRound,
          total: 3,
          status: "continue",
        });
      },
    },
  },
});
