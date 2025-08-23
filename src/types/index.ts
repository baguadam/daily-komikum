export enum Category {
  Common = "Common",
  Rare = "Rare",
  Legendary = "Legendary",
}

export type Quote = {
  text: string;
  category: Category;
};

export type Person = {
  name: string;
  avatar: string; // path under /public
  quotes: Quote[];
};

export type QuoteItem = {
  id: string;
  person: Person;
  quote: Quote;
};

export type Phase = "intro" | "burst" | "done";
