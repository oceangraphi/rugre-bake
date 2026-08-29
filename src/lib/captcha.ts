import crypto from "node:crypto";

const SECRET = process.env.CAPTCHA_SECRET || "set-a-strong-CAPTCHA_SECRET";
const KEY = crypto.createHash("sha256").update(SECRET).digest();
const EXPIRES_MS = 10 * 60 * 1000; // 10 minutes

// Farm & bakery icons — products we sell plus the land they come from
const FARM_ICONS = [
  // Bakery & food
  "wheat",
  "croissant",
  "cookie",
  "cake",
  "donut",
  "ice-cream",
  "ice-cream-cone",
  "candy",
  "milk",
  "glass-water",
  "cup-soda",
  "coffee",
  "soup",
  "sandwich",
  "salad",
  "egg",
  "egg-fried",
  // Farm produce
  "apple",
  "banana",
  "cherry",
  "citrus",
  "grape",
  "carrot",
  "bean",
  "droplet",
  // Animals & nature
  "bird",
  "fish",
  "cooking-pot",
  "drumstick",
  "rabbit",
  "bug",
  "feather",
  "turtle",
  "snail",
  "squirrel",
  // Land & growth
  "sprout",
  "leaf",
  "flower-2",
  "tree-pine",
  "tree-deciduous",
  "trees",
  "shovel",
  // Sky & season
  "sun",
  "sunrise",
  "sunset",
  "moon",
  // Table
  "utensils",
  "utensils-crossed",
];

export function getIconPool(): string[] {
  if (process.env.CAPTCHA_ICONS) {
    const list = process.env.CAPTCHA_ICONS.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (list.length >= 27) return list;
    console.warn("CAPTCHA_ICONS needs at least 27 icons for 3 rounds; using default farm set");
  }
  return FARM_ICONS;
}

export function sampleIcons(exclude: string[] = []): string[] {
  const excluded = new Set(exclude);
  const pool = getIconPool().filter((i) => !excluded.has(i));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 9);
}

type CaptchaPayload = {
  round?: number;
  used?: string[];
  correct?: string;
  passed?: boolean;
  ts: number;
};

export function encryptCaptchaToken(payload: CaptchaPayload): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", KEY, iv);
  let encrypted = cipher.update(JSON.stringify(payload), "utf8", "hex");
  encrypted += cipher.final("hex");
  return iv.toString("hex") + ":" + encrypted;
}

export function decryptCaptchaToken(token: string): CaptchaPayload {
  const [ivHex, encrypted] = String(token).split(":");
  if (!ivHex || !encrypted) throw new Error("Invalid captcha token");
  const iv = Buffer.from(ivHex, "hex");
  const decipher = crypto.createDecipheriv("aes-256-cbc", KEY, iv);
  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");
  const payload = JSON.parse(decrypted) as CaptchaPayload;
  if (Date.now() - payload.ts > EXPIRES_MS) throw new Error("Captcha expired");
  return payload;
}
