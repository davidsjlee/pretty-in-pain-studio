import type { StoreItem } from "@/src/lib/arcade/types";

export const store = {
  title: "Store",
  description: "Merch, prints, and digital goods will appear here.",
  items: [
    {
      name: "Placeholder Item",
      price: "$0.00",
      description: "Coming soon.",
    },
    {
      name: "Sticker Pack",
      price: "$12.00",
      description: "A set of arcade-themed stickers.",
    },
  ] satisfies StoreItem[],
};
