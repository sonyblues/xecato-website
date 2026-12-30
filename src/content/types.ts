/** Shape shared by solution, sector and location pages so one template renders all three. */
export type SeoPage = {
  slug: string;
  title: string;
  /** Browser-tab and search-result title; keep under 60 characters. */
  metaTitle: string;
  /** Search-result description; keep under 160 characters. */
  metaDescription: string;
  label: string;
  headline: string;
  intro: string;
  body: string[];
  /** Short technical facts shown as chips. */
  specs?: string[];
  benefits?: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  image: string;
  /** Slugs of related solutions. */
  related?: string[];
  /** Slugs of related sectors. */
  sectors?: string[];
};
