export type PageItem = { t: string; d: string; v?: string };
export type PageSection = { title: string; lead?: string; kind?: "faq" | "steps"; items: PageItem[] };
export type Page = { title: string; lead: string; sections: PageSection[] };
