import type { LucideIcon } from "lucide-react";
import {
  Wheat,
  Croissant,
  Milk,
  GlassWater,
  Sandwich,
  CupSoda,
  Coffee,
  Salad,
  Droplet,
  Egg,
  EggFried,
  Soup,
  Pizza,
  Cookie,
  ShoppingBag,
} from "lucide-react";

export type Product = {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  icon: LucideIcon;
  blurb: string;
  // Curated "goes well with" pairings — stands in for purchase-data
  // recommendations while the catalogue has no order history.
  pairs: string[];
};

export const PRODUCTS: Product[] = [
  {
    id: "organic-farm-bread",
    name: "Organic Farm Bread",
    price: "$6.00",
    priceValue: 6.0,
    icon: Wheat,
    blurb: "Ancient grains, 36-hour ferment, thick blistered crust.",
    pairs: ["soup-of-the-day", "organic-honey"],
  },
  {
    id: "morning-pastries",
    name: "Morning Pastries",
    price: "From $5",
    priceValue: 5.0,
    icon: Croissant,
    blurb: "Cultured butter laminations, seasonal fruit, hand-folded at 4am.",
    pairs: ["teas-coffees", "fresh-pressed-juice"],
  },
  {
    id: "organic-milk",
    name: "Organic Milk",
    price: "$6.50",
    priceValue: 6.5,
    icon: Milk,
    blurb: "Raw, unhomogenized grass-fed milk from local pastures.",
    pairs: ["sugar-free-granola", "farm-eggs"],
  },
  {
    id: "artisan-yogurts",
    name: "Artisan Yogurts",
    price: "$8.00",
    priceValue: 8.0,
    icon: GlassWater,
    blurb:
      "Small-batch cultured yogurts in vanilla bean, wild berry, honey oat and mango passionfruit.",
    pairs: ["sugar-free-granola", "organic-honey"],
  },
  {
    id: "artisan-sandwiches",
    name: "Artisan Sandwiches",
    price: "$12.00",
    priceValue: 12.0,
    icon: Sandwich,
    blurb: "Heritage charcuterie and crisp greens on fresh baguette.",
    pairs: ["fresh-pressed-juice", "garden-salads"],
  },
  {
    id: "fresh-pressed-juice",
    name: "Fresh Pressed Juice",
    price: "$8.00",
    priceValue: 8.0,
    icon: CupSoda,
    blurb: "Cold-pressed ginger, turmeric, citrus and local orchard apples.",
    pairs: ["morning-pastries", "garden-salads"],
  },
  {
    id: "teas-coffees",
    name: "Teas & Coffees",
    price: "$14.00",
    priceValue: 14.0,
    icon: Coffee,
    blurb: "Direct-trade beans roasted in-house. Loose-leaf rituals.",
    pairs: ["morning-pastries", "organic-farm-bread"],
  },
  {
    id: "garden-salads",
    name: "Garden Salads",
    price: "From $10",
    priceValue: 10.0,
    icon: Salad,
    blurb:
      "Seasonal greens with house dressings — peri-peri honey, lemon-tahini, roasted peanut cream.",
    pairs: ["artisan-sandwiches", "wood-fired-pizza"],
  },
  {
    id: "organic-honey",
    name: "Organic Honey",
    price: "$11.00",
    priceValue: 11.0,
    icon: Droplet,
    blurb:
      "Raw, unfiltered wildflower honey from local hives. Cold-extracted so the pollen stays in.",
    pairs: ["artisan-yogurts", "teas-coffees"],
  },
  {
    id: "farm-eggs",
    name: "Farm Eggs",
    price: "$7.50",
    priceValue: 7.5,
    icon: Egg,
    blurb: "Pasture-raised, hand-gathered each morning from free-roaming hens.",
    pairs: ["organic-farm-bread", "organic-milk"],
  },
  {
    id: "duck-eggs",
    name: "Duck Eggs",
    price: "$9.50",
    priceValue: 9.5,
    icon: EggFried,
    blurb: "Rich, golden-yolked duck eggs from local wetland farms. Bakers' choice.",
    pairs: ["morning-pastries", "organic-farm-bread"],
  },
  {
    id: "soup-of-the-day",
    name: "Soup of the Day",
    price: "$5.00",
    priceValue: 5.0,
    icon: Soup,
    blurb: "Slow-simmered seasonal broths — served warm with a hunk of fresh bread.",
    pairs: ["organic-farm-bread", "garden-salads"],
  },
  {
    id: "amasi",
    name: "Amasi (Sour Milk)",
    price: "$6.50",
    priceValue: 6.5,
    icon: Milk,
    blurb: "Traditional fermented sour milk — thick, tangy, refreshing. A local staple.",
    pairs: ["sugar-free-granola", "organic-honey"],
  },
  {
    id: "wood-fired-pizza",
    name: "Wood-Fired Pizza",
    price: "From $15",
    priceValue: 15.0,
    icon: Pizza,
    blurb: "Sourdough crust, farm toppings, wood-fired. Friday nights.",
    pairs: ["garden-salads", "fresh-pressed-juice"],
  },
  {
    id: "sugar-free-granola",
    name: "Sugar Free Granola",
    price: "$5.00",
    priceValue: 5.0,
    icon: Cookie,
    blurb: "Oats, nuts and seeds baked slow until golden. No added sugar.",
    pairs: ["organic-milk", "artisan-yogurts"],
  },
  {
    id: "harvest-small",
    name: "Harvest Small",
    price: "$50.00",
    priceValue: 50.0,
    icon: ShoppingBag,
    blurb:
      "A taste of the farm. Special teas, organic biscuits, organic chocolates, organic flour, olive oil and raw honey.",
    pairs: ["harvest-medium", "teas-coffees"],
  },
  {
    id: "harvest-medium",
    name: "Harvest Medium",
    price: "$80.00",
    priceValue: 80.0,
    icon: ShoppingBag,
    blurb:
      "The family share. Harvest Bag — Small + special farm sauces, 1 organic wine, mixed nuts, millet & sorghum crisps.",
    pairs: ["harvest-small", "harvest-large"],
  },
  {
    id: "harvest-large",
    name: "Harvest Large",
    price: "$200.00",
    priceValue: 200.0,
    icon: ShoppingBag,
    blurb:
      "The full harvest. Harvest Bag Medium + 2 organic wines, ground coffees, olives and special meat treats.",
    pairs: ["harvest-medium", "wood-fired-pizza"],
  },
];

export const MIN_ORDER_TOTAL = 20;

export const PRODUCT_BY_NAME = Object.fromEntries(PRODUCTS.map((p) => [p.name, p]));
export const PRODUCT_BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
export const PRODUCT_INDEX = Object.fromEntries(PRODUCTS.map((p, i) => [p.id, i]));

// Recommendations for a set of product ids (e.g. the basket): pairs of those
// items first, deduped, never the ids themselves.
export function pairsFor(productIds: string[], limit = 4): Product[] {
  const have = new Set(productIds);
  const ids: string[] = [];
  for (const id of productIds) {
    for (const pair of PRODUCT_BY_ID[id]?.pairs ?? []) {
      if (!have.has(pair) && !ids.includes(pair)) ids.push(pair);
    }
  }
  // Fill remaining slots with anything not already included.
  for (const p of PRODUCTS) {
    if (ids.length >= limit) break;
    if (!have.has(p.id) && !ids.includes(p.id)) ids.push(p.id);
  }
  return ids.slice(0, limit).map((id) => PRODUCT_BY_ID[id]);
}
