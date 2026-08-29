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
  Package,
} from "lucide-react";

export type Product = {
  name: string;
  price: string;
  priceValue: number;
  icon: LucideIcon;
  blurb: string;
};

export const PRODUCTS: Product[] = [
  {
    name: "Organic Farm Bread",
    price: "$9.00",
    priceValue: 9.0,
    icon: Wheat,
    blurb: "Ancient grains, 36-hour ferment, thick blistered crust.",
  },
  {
    name: "Morning Pastries",
    price: "From $5",
    priceValue: 5.0,
    icon: Croissant,
    blurb: "Cultured butter laminations, seasonal fruit, hand-folded at 4am.",
  },
  {
    name: "Organic Milk",
    price: "$6.50",
    priceValue: 6.5,
    icon: Milk,
    blurb: "Raw, unhomogenized grass-fed milk from local pastures.",
  },
  {
    name: "Artisan Yogurts",
    price: "$8.00",
    priceValue: 8.0,
    icon: GlassWater,
    blurb:
      "Small-batch cultured yogurts in vanilla bean, wild berry, honey oat and mango passionfruit.",
  },
  {
    name: "Artisan Sandwiches",
    price: "$12.00",
    priceValue: 12.0,
    icon: Sandwich,
    blurb: "Heritage charcuterie and crisp greens on fresh baguette.",
  },
  {
    name: "Fresh Pressed Juice",
    price: "$8.00",
    priceValue: 8.0,
    icon: CupSoda,
    blurb: "Cold-pressed ginger, turmeric, citrus and local orchard apples.",
  },
  {
    name: "Teas & Coffees",
    price: "$14.00",
    priceValue: 14.0,
    icon: Coffee,
    blurb: "Direct-trade beans roasted in-house. Loose-leaf rituals.",
  },
  {
    name: "Garden Salads",
    price: "From $10",
    priceValue: 10.0,
    icon: Salad,
    blurb:
      "Seasonal greens with house dressings — peri-peri honey, lemon-tahini, roasted peanut cream.",
  },
  {
    name: "Organic Honey",
    price: "$11.00",
    priceValue: 11.0,
    icon: Droplet,
    blurb:
      "Raw, unfiltered wildflower honey from local hives. Cold-extracted so the pollen stays in.",
  },
  {
    name: "Farm Eggs",
    price: "$7.50",
    priceValue: 7.5,
    icon: Egg,
    blurb: "Pasture-raised, hand-gathered each morning from free-roaming hens.",
  },
  {
    name: "Duck Eggs",
    price: "$9.50",
    priceValue: 9.5,
    icon: EggFried,
    blurb: "Rich, golden-yolked duck eggs from local wetland farms. Bakers' choice.",
  },
  {
    name: "Soup of the Day",
    price: "$5.00",
    priceValue: 5.0,
    icon: Soup,
    blurb: "Slow-simmered seasonal broths — served warm with a hunk of fresh bread.",
  },
  {
    name: "Amasi (Sour Milk)",
    price: "$6.50",
    priceValue: 6.5,
    icon: Package,
    blurb: "Traditional fermented sour milk — thick, tangy and refreshing. A Southern African staple, sold in glass bottles.",
  },
  {
    name: "Wood-Fired Pizza",
    price: "From $15",
    priceValue: 15.0,
    icon: Pizza,
    blurb: "Sourdough crust, farm toppings, baked in the same wood-fired oven as the bread. Friday nights.",
  },
  {
    name: "Granola Clusters",
    price: "$10.00",
    priceValue: 10.0,
    icon: Cookie,
    blurb: "Oats, honey, nuts and seeds baked slow until golden. Breakfast in a handful.",
  },
];

export const PRODUCT_BY_NAME = Object.fromEntries(PRODUCTS.map((p) => [p.name, p]));
