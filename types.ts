export interface Article {
  id: string;
  title: string;
  blurb: string;
  url: string;
  category?: string;
}

export type Theme = 'light' | 'dark';