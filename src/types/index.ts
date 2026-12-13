export type SectionId =
  | 'beranda'
  | 'keunggulan'
  | 'paket'
  | 'fasilitas'
  | 'galeri'
  | 'tentang'
  | 'kontak';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface InfoTopic {
  id: string;
  title: string;
  category: string;
  summary: string;
  details: string[];
}

export interface TipArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  snippet: string;
  content: string;
  keyPoints: string[];
}
