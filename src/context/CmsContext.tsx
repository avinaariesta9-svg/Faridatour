import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendEmailVerification,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  limit,
  query,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import {
  auth,
  db,
  storage,
  googleProvider,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';
import {
  SiteConfigData,
  CmsServiceItem,
  CmsMediaItem,
  DEFAULT_SITE_CONFIG,
  DEFAULT_SERVICES,
  DEFAULT_BAITULLAH_MEDIA,
  DEFAULT_HERO_SLIDER_MEDIA,
  DEFAULT_ARTICLES,
} from '../data/defaultCmsContent';
import { ArticleItem } from '../data/articles';

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const BOOTSTRAPPED_ADMIN_EMAIL = 'avinaariesta9@gmail.com';

function sanitizeId(raw: string, fallbackPrefix = 'item'): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  if (cleaned && VALID_ID_REGEX.test(cleaned)) {
    return cleaned;
  }
  return `${fallbackPrefix}-${Date.now()}`;
}

function clampStr(val: string | undefined, maxLen: number): string {
  return (val ?? '').trim().slice(0, maxLen);
}

interface CmsContextValue {
  siteConfig: SiteConfigData;
  services: CmsServiceItem[];
  articles: ArticleItem[];
  baitullahMedia: CmsMediaItem[];
  hotelMedia: CmsMediaItem[];
  transportasiMedia: CmsMediaItem[];
  hotelTaxiSliderMedia: CmsMediaItem[];
  heroSliderMedia: CmsMediaItem[];
  hasFirestoreServices: boolean;
  hasFirestoreArticles: boolean;
  hasFirestoreBaitullahMedia: boolean;
  hasFirestoreHeroSlider: boolean;
  cmsLoading: boolean;
  authReady: boolean;
  currentUser: User | null;
  isAdmin: boolean;
  isBootstrappedAdmin: boolean;
  needsEmailVerification: boolean;
  refreshCms: () => Promise<void>;
  loginWithAdminId: (idOrEmail: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logoutAdmin: () => Promise<void>;
  changeAdminPassword: (currentPassword: string, newPassword: string) => Promise<void>;
  sendAdminVerificationEmail: () => Promise<void>;
  saveSiteConfig: (next: SiteConfigData) => Promise<void>;
  saveServiceItem: (item: CmsServiceItem) => Promise<void>;
  deleteServiceItem: (id: string) => Promise<void>;
  saveArticleItem: (article: ArticleItem, order?: number) => Promise<void>;
  deleteArticleItem: (id: string) => Promise<void>;
  saveMediaItem: (item: CmsMediaItem) => Promise<void>;
  swapMediaOrder: (
    first: CmsMediaItem,
    firstOrder: number,
    second: CmsMediaItem,
    secondOrder: number
  ) => Promise<void>;
  deleteMediaItem: (item: CmsMediaItem) => Promise<void>;
  uploadImageToStorage: (
    file: File,
    folder: string
  ) => Promise<{ imageUrl: string; storagePath: string }>;
  seedDefaultServicesToCms: () => Promise<void>;
  seedDefaultArticlesToCms: () => Promise<void>;
  seedDefaultGalleryToCms: () => Promise<void>;
  grantAdminByUid: (uid: string, email: string) => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [firestoreServices, setFirestoreServices] = useState<CmsServiceItem[] | null>(null);
  const [firestoreArticles, setFirestoreArticles] = useState<ArticleItem[] | null>(null);
  const [firestoreMedia, setFirestoreMedia] = useState<CmsMediaItem[]>([]);
  const [cmsLoading, setCmsLoading] = useState<boolean>(true);

  const [authReady, setAuthReady] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  const loadPublicCmsData = useCallback(async () => {
    setCmsLoading(true);
    try {
      // 1. Load site_config/main
      try {
        const cfgSnap = await getDoc(doc(db, 'site_config', 'main'));
        if (cfgSnap.exists()) {
          const data = cfgSnap.data() as Partial<SiteConfigData>;
          setSiteConfig({
            ...DEFAULT_SITE_CONFIG,
            ...data,
            heroImageUrl: data.heroImageUrl || DEFAULT_SITE_CONFIG.heroImageUrl,
          });
        } else {
          setSiteConfig(DEFAULT_SITE_CONFIG);
        }
      } catch (err) {
        console.warn('Site config fallback to defaults:', err);
      }

      // 2. Load services (programs, services, guides)
      try {
        const srvSnap = await getDocs(query(collection(db, 'services'), limit(50)));
        if (!srvSnap.empty) {
          const loaded: CmsServiceItem[] = srvSnap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              kind: raw.kind || 'layanan',
              category: raw.category || '',
              title: raw.title || '',
              summary: raw.summary || '',
              priceLabel: raw.priceLabel || '',
              durationLabel: raw.durationLabel || '',
              imageUrl: raw.imageUrl || '',
              imageAlt: raw.imageAlt || '',
              points: Array.isArray(raw.points) ? raw.points : [],
              order: typeof raw.order === 'number' ? raw.order : 99,
            };
          });
          loaded.sort((a, b) => a.order - b.order);
          setFirestoreServices(loaded);
        } else {
          setFirestoreServices(null);
        }
      } catch (err) {
        console.warn('Services fallback to defaults:', err);
      }

      // 3. Load articles
      try {
        const artSnap = await getDocs(query(collection(db, 'articles'), limit(50)));
        if (!artSnap.empty) {
          const loaded: (ArticleItem & { order: number })[] = artSnap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              title: raw.title || '',
              category: raw.category || 'Tips Umroh',
              readTime: raw.readTime || '3 min baca',
              image: raw.imageUrl || DEFAULT_SITE_CONFIG.heroImageUrl,
              imageAlt: raw.imageAlt || raw.title || '',
              featured: Boolean(raw.featured),
              snippet: raw.snippet || '',
              needsVerification: Boolean(raw.needsVerification),
              verificationNote: raw.verificationNote || undefined,
              keyPoints: Array.isArray(raw.keyPoints) ? raw.keyPoints : [],
              content: raw.content || '',
              order: typeof raw.order === 'number' ? raw.order : 99,
            };
          });
          loaded.sort((a, b) => a.order - b.order);
          setFirestoreArticles(loaded);
        } else {
          setFirestoreArticles(null);
        }
      } catch (err) {
        console.warn('Articles fallback to defaults:', err);
      }

      // 4. Load media_items
      try {
        const medSnap = await getDocs(query(collection(db, 'media_items'), limit(80)));
        if (!medSnap.empty) {
          const loaded: CmsMediaItem[] = medSnap.docs.map((d) => {
            const raw = d.data();
            return {
              id: d.id,
              section: raw.section || 'hotel',
              title: raw.title || '',
              description: raw.description || '',
              locationOrLabel: raw.locationOrLabel || '',
              imageUrl: raw.imageUrl || '',
              alt: raw.alt || raw.title || '',
              storagePath: raw.storagePath || '',
              order: typeof raw.order === 'number' ? raw.order : 99,
            };
          });
          loaded.sort((a, b) => a.order - b.order);
          setFirestoreMedia(loaded);
        } else {
          setFirestoreMedia([]);
        }
      } catch (err) {
        console.warn('Media fallback to defaults:', err);
      }
    } finally {
      setCmsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPublicCmsData();
  }, [loadPublicCmsData]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (!user) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      try {
        if (user.emailVerified && user.email === BOOTSTRAPPED_ADMIN_EMAIL) {
          setIsAdmin(true);
          setAuthReady(true);
          return;
        }
        if (user.emailVerified) {
          const adminDoc = await getDoc(doc(db, 'admins', user.uid));
          setIsAdmin(adminDoc.exists());
        } else {
          setIsAdmin(false);
        }
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  const ensureVerifiedAdmin = (): string => {
    if (!auth.currentUser || !isAdmin) {
      throw new Error('Akses ditolak: Anda harus masuk sebagai admin terverifikasi.');
    }
    return auth.currentUser.uid;
  };

  const loginWithAdminId = async (idOrEmail: string, password: string) => {
    const cleaned = idOrEmail.trim();
    const email = cleaned.includes('@') ? cleaned : `${cleaned}@faridatourtravel.com`;
    await signInWithEmailAndPassword(auth, email, password);
  };

  const loginWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const logoutAdmin = async () => {
    await signOut(auth);
  };

  const changeAdminPassword = async (currentPassword: string, newPassword: string) => {
    const user = auth.currentUser;
    if (!user || !user.email) {
      throw new Error('Akun admin tidak ditemukan.');
    }
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, credential);
    await updatePassword(user, newPassword);
  };

  const sendAdminVerificationEmail = async () => {
    if (!auth.currentUser) {
      throw new Error('Silakan masuk terlebih dahulu.');
    }
    await sendEmailVerification(auth.currentUser);
  };

  const saveSiteConfig = async (next: SiteConfigData) => {
    const uid = ensureVerifiedAdmin();
    const whatsappDigits = clampStr(next.whatsappNumber.replace(/\D/g, ''), 20);
    if (!/^[0-9]{8,20}$/.test(whatsappDigits)) {
      throw new Error('Nomor WhatsApp wajib berupa 8-20 digit angka (contoh: 6285861275083).');
    }
    const hotelTaxiDigits = clampStr(
      (next.hotelTaxiWhatsappNumber || DEFAULT_SITE_CONFIG.hotelTaxiWhatsappNumber).replace(/\D/g, ''),
      20
    );
    if (!/^[0-9]{8,20}$/.test(hotelTaxiDigits)) {
      throw new Error('Nomor WhatsApp Hotel & Taxi wajib berupa 8-20 digit angka (contoh: 966567744379).');
    }

    const payload = {
      brandName: clampStr(next.brandName, 120) || DEFAULT_SITE_CONFIG.brandName,
      tagline: clampStr(next.tagline, 250),
      logoUrl: clampStr(next.logoUrl, 1000),
      cityLabel: clampStr(next.cityLabel, 80),
      heroTitle: clampStr(next.heroTitle, 240) || DEFAULT_SITE_CONFIG.heroTitle,
      heroSubtitle: clampStr(next.heroSubtitle, 600) || DEFAULT_SITE_CONFIG.heroSubtitle,
      heroImageUrl: clampStr(next.heroImageUrl, 1000),
      pillar1Title: clampStr(next.pillar1Title, 100),
      pillar1Desc: clampStr(next.pillar1Desc, 250),
      pillar2Title: clampStr(next.pillar2Title, 100),
      pillar2Desc: clampStr(next.pillar2Desc, 250),
      pillar3Title: clampStr(next.pillar3Title, 100),
      pillar3Desc: clampStr(next.pillar3Desc, 250),
      ownerName: clampStr(next.ownerName, 100) || DEFAULT_SITE_CONFIG.ownerName,
      ownerRole: clampStr(next.ownerRole, 120),
      ownerCity: clampStr(next.ownerCity, 120),
      aboutHeading: clampStr(next.aboutHeading, 200),
      aboutQuote: clampStr(next.aboutQuote, 700),
      aboutProfileImageUrl: clampStr(next.aboutProfileImageUrl, 1000),
      aboutCtaHeading: clampStr(next.aboutCtaHeading, 200),
      aboutCtaDesc: clampStr(next.aboutCtaDesc, 400),
      paketHeading: clampStr(next.paketHeading, 200),
      paketDesc: clampStr(next.paketDesc, 500),
      galeriHeading: clampStr(next.galeriHeading, 200),
      galeriDesc: clampStr(next.galeriDesc, 500),
      panduanTitle: clampStr(next.panduanTitle, 200),
      panduanDesc: clampStr(next.panduanDesc, 400),
      fasilitasTitle: clampStr(next.fasilitasTitle, 200),
      fasilitasDesc: clampStr(next.fasilitasDesc, 400),
      hotelTaxiTitle: clampStr(next.hotelTaxiTitle, 150) || DEFAULT_SITE_CONFIG.hotelTaxiTitle,
      hotelTaxiContactName: clampStr(next.hotelTaxiContactName, 100) || DEFAULT_SITE_CONFIG.hotelTaxiContactName,
      hotelTaxiWhatsappNumber: hotelTaxiDigits,
      hotelTaxiWhatsappDisplay: clampStr(next.hotelTaxiWhatsappDisplay, 30) || `+${hotelTaxiDigits}`,
      hotelTaxiServices: clampStr(next.hotelTaxiServices, 600),
      hotelTaxiNote: clampStr(next.hotelTaxiNote, 300),
      partnerProfileImageUrl: clampStr(next.partnerProfileImageUrl, 1000),
      lokasiHeading: clampStr(next.lokasiHeading, 200),
      lokasiDesc: clampStr(next.lokasiDesc, 500),
      kontakHeading: clampStr(next.kontakHeading, 200),
      kontakDesc: clampStr(next.kontakDesc, 500),
      whatsappNumber: whatsappDigits,
      whatsappDisplay: clampStr(next.whatsappDisplay, 25) || whatsappDigits,
      whatsappDefaultMessage: clampStr(next.whatsappDefaultMessage, 300),
      email: clampStr(next.email, 150) || DEFAULT_SITE_CONFIG.email,
      addressName: clampStr(next.addressName, 200) || DEFAULT_SITE_CONFIG.addressName,
      addressDetail: clampStr(next.addressDetail, 300),
      mapsShareUrl: clampStr(next.mapsShareUrl, 400),
      serviceAreaText: clampStr(next.serviceAreaText, 250),
      disclaimerText: clampStr(next.disclaimerText, 600) || DEFAULT_SITE_CONFIG.disclaimerText,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    };

    try {
      await setDoc(doc(db, 'site_config', 'main'), payload);
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'site_config/main');
    }
  };

  const saveServiceItem = async (item: CmsServiceItem) => {
    const uid = ensureVerifiedAdmin();
    const docId = sanitizeId(item.id || item.title, item.kind);
    const payload = {
      kind: item.kind,
      category: clampStr(item.category, 100) || 'Informasi',
      title: clampStr(item.title, 200) || 'Program Layanan',
      summary: clampStr(item.summary, 600) || 'Ringkasan layanan.',
      priceLabel: clampStr(item.priceLabel, 150),
      durationLabel: clampStr(item.durationLabel, 150),
      imageUrl: clampStr(item.imageUrl, 1000),
      imageAlt: clampStr(item.imageAlt, 250),
      points: item.points
        .map((p) => clampStr(p, 400))
        .filter(Boolean)
        .slice(0, 15),
      order: Number.isFinite(item.order) ? item.order : 1,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    };

    try {
      await setDoc(doc(db, 'services', docId), payload);
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `services/${docId}`);
    }
  };

  const deleteServiceItem = async (id: string) => {
    ensureVerifiedAdmin();
    const docId = sanitizeId(id, 'srv');
    try {
      await deleteDoc(doc(db, 'services', docId));
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `services/${docId}`);
    }
  };

  const saveArticleItem = async (article: ArticleItem, order = 1) => {
    const uid = ensureVerifiedAdmin();
    const docId = sanitizeId(article.id || article.title, 'artikel');
    const payload = {
      title: clampStr(article.title, 220) || 'Artikel Edukasi',
      category: article.category,
      readTime: clampStr(article.readTime, 40) || '3 min baca',
      imageUrl: clampStr(article.image, 1000),
      imageAlt: clampStr(article.imageAlt, 250),
      featured: Boolean(article.featured),
      snippet: clampStr(article.snippet, 500) || clampStr(article.content, 200),
      needsVerification: Boolean(article.needsVerification),
      verificationNote: clampStr(article.verificationNote, 400),
      keyPoints: article.keyPoints
        .map((pt) => clampStr(pt, 300))
        .filter(Boolean)
        .slice(0, 10),
      content: clampStr(article.content, 8000) || article.snippet,
      order: Number.isFinite(order) ? order : 1,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    };

    try {
      await setDoc(doc(db, 'articles', docId), payload);
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `articles/${docId}`);
    }
  };

  const deleteArticleItem = async (id: string) => {
    ensureVerifiedAdmin();
    const docId = sanitizeId(id, 'art');
    try {
      await deleteDoc(doc(db, 'articles', docId));
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `articles/${docId}`);
    }
  };

  const buildMediaPayload = (item: CmsMediaItem, uid: string, orderOverride?: number) => ({
    section: item.section,
    title: clampStr(item.title, 180) || 'Dokumentasi',
    description: clampStr(item.description, 500),
    locationOrLabel: clampStr(item.locationOrLabel, 120),
    imageUrl: clampStr(item.imageUrl, 1000),
    alt: clampStr(item.alt || item.title, 250) || 'Dokumentasi Farida Tour & Travel',
    storagePath: clampStr(item.storagePath, 400),
    order:
      typeof orderOverride === 'number'
        ? orderOverride
        : Number.isFinite(item.order)
        ? item.order
        : 1,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  });

  const saveMediaItem = async (item: CmsMediaItem) => {
    const uid = ensureVerifiedAdmin();
    const docId = sanitizeId(item.id || item.title, item.section);
    const payload = buildMediaPayload(item, uid);

    if (!payload.imageUrl) {
      throw new Error('URL atau file gambar wajib diisi.');
    }

    const hasHeroDocs = firestoreMedia.some((m) => m.section === 'hero_slider');

    try {
      if (item.section === 'hero_slider' && !hasHeroDocs) {
        const batch = writeBatch(db);
        DEFAULT_HERO_SLIDER_MEDIA.forEach((defItem) => {
          const defId = sanitizeId(defItem.id, 'hero_slider');
          if (defId !== docId) {
            batch.set(doc(db, 'media_items', defId), buildMediaPayload(defItem, uid));
          }
        });
        batch.set(doc(db, 'media_items', docId), payload);
        await batch.commit();
      } else {
        await setDoc(doc(db, 'media_items', docId), payload);
      }
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `media_items/${docId}`);
    }
  };

  const swapMediaOrder = async (
    first: CmsMediaItem,
    firstOrder: number,
    second: CmsMediaItem,
    secondOrder: number
  ) => {
    const uid = ensureVerifiedAdmin();
    const firstId = sanitizeId(first.id, first.section);
    const secondId = sanitizeId(second.id, second.section);
    const hasHeroDocs = firestoreMedia.some((m) => m.section === 'hero_slider');

    const batch = writeBatch(db);
    if (first.section === 'hero_slider' && !hasHeroDocs) {
      DEFAULT_HERO_SLIDER_MEDIA.forEach((defItem) => {
        const defId = sanitizeId(defItem.id, 'hero_slider');
        const targetOrder =
          defId === firstId ? firstOrder : defId === secondId ? secondOrder : defItem.order;
        batch.set(doc(db, 'media_items', defId), buildMediaPayload(defItem, uid, targetOrder));
      });
    } else {
      batch.update(doc(db, 'media_items', firstId), {
        order: firstOrder,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
      batch.update(doc(db, 'media_items', secondId), {
        order: secondOrder,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
    }

    try {
      await batch.commit();
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'media_items');
    }
  };

  const deleteMediaItem = async (item: CmsMediaItem) => {
    const uid = ensureVerifiedAdmin();
    const docId = sanitizeId(item.id, 'media');
    if (item.storagePath) {
      try {
        await deleteObject(ref(storage, item.storagePath));
      } catch {
        // Ignore missing storage objects so Firestore metadata can still be deleted
      }
    }
    const hasHeroDocs = firestoreMedia.some((m) => m.section === 'hero_slider');

    try {
      if (item.section === 'hero_slider' && !hasHeroDocs) {
        const remaining = DEFAULT_HERO_SLIDER_MEDIA.filter(
          (defItem) => sanitizeId(defItem.id, 'hero_slider') !== docId
        );
        if (remaining.length > 0) {
          const batch = writeBatch(db);
          remaining.forEach((defItem, i) => {
            const defId = sanitizeId(defItem.id, 'hero_slider');
            batch.set(doc(db, 'media_items', defId), buildMediaPayload(defItem, uid, i + 1));
          });
          await batch.commit();
        }
      } else {
        await deleteDoc(doc(db, 'media_items', docId));
      }
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `media_items/${docId}`);
    }
  };

  const uploadImageToStorage = async (
    file: File,
    folder: string
  ): Promise<{ imageUrl: string; storagePath: string }> => {
    ensureVerifiedAdmin();
    if (!file.type.startsWith('image/')) {
      throw new Error('File harus berupa gambar (JPG, PNG, atau WebP).');
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Ukuran gambar maksimal 5 MB.');
    }

    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `cms/${sanitizeId(folder, 'media')}/${Date.now()}_${safeFileName}`;
    const storageRef = ref(storage, storagePath);
    await uploadBytes(storageRef, file);
    const imageUrl = await getDownloadURL(storageRef);
    return { imageUrl, storagePath };
  };

  const seedDefaultServicesToCms = async () => {
    const uid = ensureVerifiedAdmin();
    const batch = writeBatch(db);
    DEFAULT_SERVICES.forEach((srv) => {
      const docRef = doc(db, 'services', sanitizeId(srv.id, srv.kind));
      batch.set(docRef, {
        kind: srv.kind,
        category: clampStr(srv.category, 100),
        title: clampStr(srv.title, 200),
        summary: clampStr(srv.summary, 600),
        priceLabel: clampStr(srv.priceLabel, 150),
        durationLabel: clampStr(srv.durationLabel, 150),
        imageUrl: clampStr(srv.imageUrl, 1000),
        imageAlt: clampStr(srv.imageAlt, 250),
        points: srv.points.slice(0, 15),
        order: srv.order,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
    });

    try {
      await batch.commit();
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'services');
    }
  };

  const seedDefaultArticlesToCms = async () => {
    const uid = ensureVerifiedAdmin();
    const batch = writeBatch(db);
    DEFAULT_ARTICLES.forEach((art, idx) => {
      const docRef = doc(db, 'articles', sanitizeId(art.id, 'art'));
      batch.set(docRef, {
        title: clampStr(art.title, 220),
        category: art.category,
        readTime: clampStr(art.readTime, 40),
        imageUrl: clampStr(art.image, 1000),
        imageAlt: clampStr(art.imageAlt, 250),
        featured: Boolean(art.featured),
        snippet: clampStr(art.snippet, 500),
        needsVerification: Boolean(art.needsVerification),
        verificationNote: clampStr(art.verificationNote, 400),
        keyPoints: art.keyPoints.slice(0, 10),
        content: clampStr(art.content, 8000),
        order: idx + 1,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
    });

    try {
      await batch.commit();
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'articles');
    }
  };

  const seedDefaultGalleryToCms = async () => {
    const uid = ensureVerifiedAdmin();
    const batch = writeBatch(db);
    DEFAULT_BAITULLAH_MEDIA.forEach((med) => {
      const docRef = doc(db, 'media_items', sanitizeId(med.id, 'gal'));
      batch.set(docRef, {
        section: 'galeri_baitullah',
        title: clampStr(med.title, 180),
        locationOrLabel: clampStr(med.locationOrLabel, 120),
        imageUrl: clampStr(med.imageUrl, 1000),
        alt: clampStr(med.alt, 250),
        storagePath: '',
        order: med.order,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
    });

    try {
      await batch.commit();
      await loadPublicCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'media_items');
    }
  };

  const grantAdminByUid = async (uid: string, email: string) => {
    const actorUid = ensureVerifiedAdmin();
    const cleanUid = clampStr(uid, 128);
    if (!VALID_ID_REGEX.test(cleanUid)) {
      throw new Error('Format UID Firebase tidak valid.');
    }
    try {
      await setDoc(doc(db, 'admins', cleanUid), {
        uid: cleanUid,
        email: clampStr(email, 150),
        role: 'admin',
        createdAt: serverTimestamp(),
        addedBy: actorUid,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `admins/${cleanUid}`);
    }
  };

  const firestoreBaitullah = firestoreMedia.filter((m) => m.section === 'galeri_baitullah');
  const hotelMedia = firestoreMedia.filter((m) => m.section === 'hotel');
  const transportasiMedia = firestoreMedia.filter((m) => m.section === 'transportasi');
  const hotelTaxiSliderMedia = firestoreMedia.filter(
    (m) => m.section === 'hotel_taxi_slider'
  );
  const firestoreHeroSlider = firestoreMedia.filter((m) => m.section === 'hero_slider');

  const value: CmsContextValue = {
    siteConfig,
    services: firestoreServices ?? DEFAULT_SERVICES,
    articles: firestoreArticles ?? DEFAULT_ARTICLES,
    baitullahMedia:
      firestoreBaitullah.length > 0 ? firestoreBaitullah : DEFAULT_BAITULLAH_MEDIA,
    hotelMedia,
    transportasiMedia,
    hotelTaxiSliderMedia,
    heroSliderMedia:
      firestoreHeroSlider.length > 0 ? firestoreHeroSlider : DEFAULT_HERO_SLIDER_MEDIA,
    hasFirestoreServices: Boolean(firestoreServices && firestoreServices.length > 0),
    hasFirestoreArticles: Boolean(firestoreArticles && firestoreArticles.length > 0),
    hasFirestoreBaitullahMedia: firestoreBaitullah.length > 0,
    hasFirestoreHeroSlider: firestoreHeroSlider.length > 0,
    cmsLoading,
    authReady,
    currentUser,
    isAdmin,
    isBootstrappedAdmin: Boolean(
      currentUser?.emailVerified && currentUser?.email === BOOTSTRAPPED_ADMIN_EMAIL
    ),
    needsEmailVerification: Boolean(currentUser && !currentUser.emailVerified),
    refreshCms: loadPublicCmsData,
    loginWithAdminId,
    loginWithGoogle,
    logoutAdmin,
    changeAdminPassword,
    sendAdminVerificationEmail,
    saveSiteConfig,
    saveServiceItem,
    deleteServiceItem,
    saveArticleItem,
    deleteArticleItem,
    saveMediaItem,
    swapMediaOrder,
    deleteMediaItem,
    uploadImageToStorage,
    seedDefaultServicesToCms,
    seedDefaultArticlesToCms,
    seedDefaultGalleryToCms,
    grantAdminByUid,
  };

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within CmsProvider');
  }
  return ctx;
}
