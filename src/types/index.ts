export type SectionId =
  | 'beranda'
  | 'profil'
  | 'layanan'
  | 'banner'
  | 'galeri'
  | 'galeri-hotel'
  | 'galeri-taxi'
  | 'layanan-unggulan'
  | 'booking-kontak'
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
