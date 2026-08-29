import { useState, useEffect, useCallback } from "react";
import {
  Wheat,
  Croissant,
  Cookie,
  Cake,
  Donut,
  IceCream,
  IceCreamCone,
  Candy,
  Milk,
  GlassWater,
  CupSoda,
  Coffee,
  Soup,
  Sandwich,
  Salad,
  Egg,
  EggFried,
  Apple,
  Banana,
  Cherry,
  Citrus,
  Grape,
  Carrot,
  Bean,
  Droplet,
  Bird,
  Fish,
  CookingPot,
  Drumstick,
  Rabbit,
  Bug,
  Feather,
  Turtle,
  Snail,
  Squirrel,
  Sprout,
  Leaf,
  Flower2,
  TreePine,
  TreeDeciduous,
  Trees,
  Shovel,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Utensils,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  wheat: Wheat,
  croissant: Croissant,
  cookie: Cookie,
  cake: Cake,
  donut: Donut,
  "ice-cream": IceCream,
  "ice-cream-cone": IceCreamCone,
  candy: Candy,
  milk: Milk,
  "glass-water": GlassWater,
  "cup-soda": CupSoda,
  coffee: Coffee,
  soup: Soup,
  sandwich: Sandwich,
  salad: Salad,
  egg: Egg,
  "egg-fried": EggFried,
  apple: Apple,
  banana: Banana,
  cherry: Cherry,
  citrus: Citrus,
  grape: Grape,
  carrot: Carrot,
  bean: Bean,
  droplet: Droplet,
  bird: Bird,
  fish: Fish,
  "cooking-pot": CookingPot,
  drumstick: Drumstick,
  rabbit: Rabbit,
  bug: Bug,
  feather: Feather,
  turtle: Turtle,
  snail: Snail,
  squirrel: Squirrel,
  sprout: Sprout,
  leaf: Leaf,
  "flower-2": Flower2,
  "tree-pine": TreePine,
  "tree-deciduous": TreeDeciduous,
  trees: Trees,
  shovel: Shovel,
  sun: Sun,
  sunrise: Sunrise,
  sunset: Sunset,
  moon: Moon,
  utensils: Utensils,
  "utensils-crossed": UtensilsCrossed,
};

// Human-readable names for the prompt text
const ICON_LABELS: Record<string, string> = {
  wheat: "wheat",
  croissant: "croissant",
  cookie: "cookie",
  cake: "cake",
  donut: "donut",
  "ice-cream": "ice cream",
  "ice-cream-cone": "ice cream cone",
  candy: "candy",
  milk: "milk bottle",
  "glass-water": "glass of water",
  "cup-soda": "cup",
  coffee: "coffee",
  soup: "soup",
  sandwich: "sandwich",
  salad: "salad",
  egg: "egg",
  "egg-fried": "fried egg",
  apple: "apple",
  banana: "banana",
  cherry: "cherry",
  citrus: "citrus",
  grape: "grape",
  carrot: "carrot",
  bean: "bean",
  droplet: "honey drop",
  bird: "bird",
  fish: "fish",
  "cooking-pot": "cooking pot",
  drumstick: "drumstick",
  rabbit: "rabbit",
  bug: "bug",
  feather: "feather",
  turtle: "turtle",
  snail: "snail",
  squirrel: "squirrel",
  sprout: "sprout",
  leaf: "leaf",
  "flower-2": "flower",
  "tree-pine": "pine tree",
  "tree-deciduous": "tree",
  trees: "trees",
  shovel: "shovel",
  sun: "sun",
  sunrise: "sunrise",
  sunset: "sunset",
  moon: "moon",
  utensils: "utensils",
  "utensils-crossed": "crossed utensils",
};

type ChallengeData = {
  icons: string[];
  target: string;
  token: string;
  round: number;
  total: number;
  status: string;
};

type FarmCaptchaProps = {
  /** When true, captcha fades in and loads. When false, it's hidden. */
  active: boolean;
  /** Called with the pass token when captcha is solved */
  onVerified: (token: string) => void;
};

export function FarmCaptcha({ active, onVerified }: FarmCaptchaProps) {
  const [challenge, setChallenge] = useState<ChallengeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [passed, setPassed] = useState(false);
  const [visible, setVisible] = useState(false);

  const loadCaptcha = useCallback(async () => {
    setLoading(true);
    setError("");
    setPassed(false);
    try {
      const res = await fetch("/api/captcha");
      if (!res.ok) throw new Error("Failed to load captcha");
      const data = (await res.json()) as ChallengeData;
      setChallenge(data);
    } catch {
      setError("Could not load captcha. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  }, []);

  // When activated, fade in and load the challenge
  useEffect(() => {
    if (active) {
      setVisible(true);
      loadCaptcha();
    } else {
      setVisible(false);
      setChallenge(null);
      setPassed(false);
      setError("");
      setLoading(false);
    }
  }, [active, loadCaptcha]);

  const handleClick = async (icon: string) => {
    if (!challenge || checking || passed) return;
    setChecking(true);
    setError("");
    try {
      const res = await fetch("/api/captcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: challenge.token, answer: icon }),
      });
      if (!res.ok) throw new Error("Server error");
      const data = (await res.json()) as ChallengeData & {
        status: string;
        message?: string;
        token?: string;
      };

      if (data.status === "pass") {
        setPassed(true);
        setChallenge(null);
        onVerified(data.token ?? "");
      } else if (data.status === "continue") {
        setChallenge(data);
      } else {
        throw new Error(data.message ?? "Wrong icon");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wrong icon — try again");
      await loadCaptcha();
    } finally {
      setChecking(false);
    }
  };

  if (!visible) return null;

  return (
    <div className="space-y-3 animate-fade-up">
      {passed ? (
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Farm check passed — sending…
        </p>
      ) : loading ? (
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Loading farm check…
        </p>
      ) : error && !challenge ? (
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-destructive">
            {error}
          </p>
          <button
            type="button"
            onClick={loadCaptcha}
            className="font-mono text-[10px] uppercase tracking-[0.22em] border border-foreground px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors"
          >
            Retry
          </button>
        </div>
      ) : challenge ? (
        <>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Farm check — round {challenge.round}/{challenge.total}: click the{" "}
            {ICON_LABELS[challenge.target] ?? challenge.target}
          </p>
          <div className="grid grid-cols-3 gap-2 max-w-[240px]">
            {challenge.icons.map((icon) => {
              const Icon = ICON_MAP[icon];
              return (
                <button
                  key={icon}
                  type="button"
                  disabled={checking}
                  onClick={() => handleClick(icon)}
                  className="aspect-square border border-foreground/20 flex items-center justify-center hover:border-foreground hover:bg-foreground/5 transition-colors disabled:opacity-50"
                >
                  {Icon && <Icon strokeWidth={1.5} className="w-7 h-7 text-foreground" />}
                </button>
              );
            })}
          </div>
          {error && (
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-destructive">
              {error}
            </p>
          )}
          {checking && (
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Checking…
            </p>
          )}
        </>
      ) : null}
    </div>
  );
}
