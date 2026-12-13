import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

export type PackageInterestType = 'umroh' | 'haji' | 'tiket_hotel' | 'taxi_transportasi';
export type InquiryServiceType = PackageInterestType | 'pendaftaran' | 'pertanyaan';
export type InquiryStatus = 'baru' | 'diproses' | 'selesai';

export interface DailyStatsRecord {
  dateKey: string;
  visitors: number;
  whatsappClicks: number;
  umrohClicks: number;
  hajiClicks: number;
  tiketHotelClicks: number;
  taxiClicks: number;
  formSubmissions: number;
  updatedAt: Date | null;
}

export interface CustomerInquiryRecord {
  id: string;
  dateKey: string;
  customerName: string;
  phone: string;
  topic: string;
  serviceType: InquiryServiceType;
  message: string;
  source: string;
  status: InquiryStatus;
  adminNote: string;
  createdAt: Date | null;
  updatedAt: Date | null;
  updatedBy: string;
}

export interface SubmitInquiryInput {
  customerName: string;
  phone?: string;
  topic: string;
  serviceType: InquiryServiceType;
  message?: string;
  source?: string;
}

const SESSION_VISIT_KEY = 'ft_visited_wib_date';

/**
 * Menghasilkan kunci tanggal WIB (Asia/Jakarta) dalam format YYYY-MM-DD.
 */
export function getWibDateKey(date: Date = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date);
    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;
    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {
    // Fallback manual UTC+7
  }
  const wibTime = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const y = wibTime.getUTCFullYear();
  const m = String(wibTime.getUTCMonth() + 1).padStart(2, '0');
  const d = String(wibTime.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface StatDelta {
  visitors?: boolean;
  whatsappClicks?: boolean;
  umrohClicks?: boolean;
  hajiClicks?: boolean;
  tiketHotelClicks?: boolean;
  taxiClicks?: boolean;
  formSubmissions?: boolean;
}

async function recordDailyStatIncrement(delta: StatDelta): Promise<void> {
  const dateKey = getWibDateKey();
  const statRef = doc(db, 'daily_stats', dateKey);

  try {
    await setDoc(
      statRef,
      {
        dateKey,
        visitors: increment(delta.visitors ? 1 : 0),
        whatsappClicks: increment(delta.whatsappClicks ? 1 : 0),
        umrohClicks: increment(delta.umrohClicks ? 1 : 0),
        hajiClicks: increment(delta.hajiClicks ? 1 : 0),
        tiketHotelClicks: increment(delta.tiketHotelClicks ? 1 : 0),
        taxiClicks: increment(delta.taxiClicks ? 1 : 0),
        formSubmissions: increment(delta.formSubmissions ? 1 : 0),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Jangan ganggu pengalaman pengunjung apabila perangkat offline/adblock memblokir
  }
}

/**
 * Mencatat 1 kunjungan unik per sesi browser per hari WIB untuk menghemat kuota Spark.
 */
export async function trackDailyVisit(): Promise<void> {
  const todayKey = getWibDateKey();
  try {
    const alreadyRecorded = window.sessionStorage.getItem(SESSION_VISIT_KEY);
    if (alreadyRecorded === todayKey) return;
    window.sessionStorage.setItem(SESSION_VISIT_KEY, todayKey);
  } catch {
    // Abaikan jika sessionStorage dibatasi
  }
  await recordDailyStatIncrement({ visitors: true });
}

/**
 * Mencatat klik tombol WhatsApp dan minat layanan/paket terkait.
 */
export function trackWhatsAppClick(interest?: PackageInterestType): void {
  const delta: StatDelta = {
    whatsappClicks: true,
    umrohClicks: interest === 'umroh',
    hajiClicks: interest === 'haji',
    tiketHotelClicks: interest === 'tiket_hotel',
    taxiClicks: interest === 'taxi_transportasi',
  };
  void recordDailyStatIncrement(delta);
}

/**
 * Menyimpan formulir/permintaan pelanggan baru ke Firestore dan memperbarui counter harian.
 */
export async function submitCustomerInquiry(input: SubmitInquiryInput): Promise<void> {
  const dateKey = getWibDateKey();
  const inquiryId = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const cleanName = input.customerName.trim().slice(0, 120) || 'Calon Jamaah';
  const cleanPhone = (input.phone || '').trim().slice(0, 30);
  const cleanTopic = input.topic.trim().slice(0, 160) || 'Konsultasi Ibadah';
  const cleanMessage = (input.message || '').trim().slice(0, 1000);
  const cleanSource = (input.source || 'formulir_kontak').trim().slice(0, 80);

  const payload: Record<string, unknown> = {
    dateKey,
    customerName: cleanName,
    topic: cleanTopic,
    serviceType: input.serviceType,
    source: cleanSource,
    status: 'baru',
    createdAt: serverTimestamp(),
  };

  if (cleanPhone) payload.phone = cleanPhone;
  if (cleanMessage) payload.message = cleanMessage;

  await setDoc(doc(db, 'customer_inquiries', inquiryId), payload);

  await recordDailyStatIncrement({
    formSubmissions: true,
    whatsappClicks: true,
    umrohClicks: input.serviceType === 'umroh',
    hajiClicks: input.serviceType === 'haji',
    tiketHotelClicks: input.serviceType === 'tiket_hotel',
    taxiClicks: input.serviceType === 'taxi_transportasi',
  });
}

function toDateOrNull(val: unknown): Date | null {
  if (val instanceof Timestamp) return val.toDate();
  if (val && typeof (val as { toDate?: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate();
  }
  return null;
}

/**
 * Mengambil statistik harian dari Firestore (hanya untuk Admin terverifikasi).
 */
export async function fetchDailyStats(maxDays = 30): Promise<DailyStatsRecord[]> {
  try {
    const q = query(
      collection(db, 'daily_stats'),
      orderBy('dateKey', 'desc'),
      limit(maxDays)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        dateKey: String(data.dateKey || d.id),
        visitors: Number(data.visitors || 0),
        whatsappClicks: Number(data.whatsappClicks || 0),
        umrohClicks: Number(data.umrohClicks || 0),
        hajiClicks: Number(data.hajiClicks || 0),
        tiketHotelClicks: Number(data.tiketHotelClicks || 0),
        taxiClicks: Number(data.taxiClicks || 0),
        formSubmissions: Number(data.formSubmissions || 0),
        updatedAt: toDateOrNull(data.updatedAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'daily_stats');
  }
}

/**
 * Mengambil daftar permintaan & formulir pelanggan dari Firestore (hanya untuk Admin terverifikasi).
 */
export async function fetchCustomerInquiries(maxRows = 120): Promise<CustomerInquiryRecord[]> {
  try {
    const q = query(
      collection(db, 'customer_inquiries'),
      orderBy('createdAt', 'desc'),
      limit(maxRows)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        id: d.id,
        dateKey: String(data.dateKey || ''),
        customerName: String(data.customerName || ''),
        phone: String(data.phone || ''),
        topic: String(data.topic || ''),
        serviceType: (data.serviceType as InquiryServiceType) || 'pertanyaan',
        message: String(data.message || ''),
        source: String(data.source || 'formulir_kontak'),
        status: (data.status as InquiryStatus) || 'baru',
        adminNote: String(data.adminNote || ''),
        createdAt: toDateOrNull(data.createdAt),
        updatedAt: toDateOrNull(data.updatedAt),
        updatedBy: String(data.updatedBy || ''),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'customer_inquiries');
  }
}

/**
 * Memperbarui status tindak lanjut permintaan pelanggan (khusus Admin).
 */
export async function updateCustomerInquiryStatus(
  inquiryId: string,
  status: InquiryStatus,
  adminNote?: string
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Anda harus login sebagai Admin untuk memperbarui status.');

  const updatePayload: Record<string, unknown> = {
    status,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };
  if (typeof adminNote === 'string') {
    updatePayload.adminNote = adminNote.trim().slice(0, 500);
  }

  try {
    await updateDoc(doc(db, 'customer_inquiries', inquiryId), updatePayload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `customer_inquiries/${inquiryId}`);
  }
}

/**
 * Menghapus entri permintaan pelanggan (khusus Admin).
 */
export async function deleteCustomerInquiry(inquiryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'customer_inquiries', inquiryId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `customer_inquiries/${inquiryId}`);
  }
}
