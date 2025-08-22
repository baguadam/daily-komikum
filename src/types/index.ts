export type Person = {
  name: string;
  avatar: string; // path under /public
  quotes: string[];
};

export type QuoteItem = {
  person: Person;
  quote: string;
};