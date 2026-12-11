export type FasilitasCategory = 'Hotel' | 'Transportasi';

export interface FasilitasPhotoItem {
  id: string;
  category: FasilitasCategory;
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Daftar dokumentasi foto asli Hotel & Transportasi yang diberikan oleh klien.
 * Biarkan kosong apabila foto asli dari klien belum dilampirkan.
 * Jangan pernah mengisi array ini dengan foto stok atau nama/spesifikasi fiktif.
 */
export const fasilitasPhotos: FasilitasPhotoItem[] = [];
