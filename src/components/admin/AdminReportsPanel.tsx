import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Download,
  FileText,
  Mail,
  MessageCircle,
  RefreshCw,
  Trash2,
  Users,
  CheckCircle2,
  Clock,
  Info,
  Send,
} from 'lucide-react';
import {
  CustomerInquiryRecord,
  DailyStatsRecord,
  InquiryStatus,
  deleteCustomerInquiry,
  fetchCustomerInquiries,
  fetchDailyStats,
  getWibDateKey,
  updateCustomerInquiryStatus,
} from '../../lib/analytics';

interface AdminReportsPanelProps {
  adminReportEmail: string;
  onSuccess: (msg: string) => void;
  onError: (err: unknown) => void;
}

const SERVICE_LABEL: Record<string, string> = {
  umroh: 'Paket Umroh',
  haji: 'Paket Haji',
  tiket_hotel: 'Tiket Pesawat & Hotel',
  taxi_transportasi: 'Taxi & Transportasi',
  pendaftaran: 'Pendaftaran',
  pertanyaan: 'Pertanyaan Umum',
};

function sanitizeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  const formulaSafe = /^[=+\-@]/.test(str) ? `'${str}` : str;
  const escaped = formulaSafe.replace(/"/g, '""');
  return `"${escaped}"`;
}

function formatWibTime(date: Date | null): string {
  if (!date) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date) + ' WIB';
  } catch {
    return date.toLocaleString('id-ID');
  }
}

export const AdminReportsPanel: React.FC<AdminReportsPanelProps> = ({
  adminReportEmail,
  onSuccess,
  onError,
}) => {
  const todayKey = getWibDateKey();
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);
  const [statsList, setStatsList] = useState<DailyStatsRecord[]>([]);
  const [inquiries, setInquiries] = useState<CustomerInquiryRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [filterDateOnly, setFilterDateOnly] = useState<boolean>(false);
  const [filterStatus, setFilterStatus] = useState<'semua' | InquiryStatus>('semua');

  const targetEmail = (adminReportEmail || 'faridatour186@gmail.com').trim();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, inqRes] = await Promise.all([
        fetchDailyStats(30),
        fetchCustomerInquiries(120),
      ]);
      setStatsList(statsRes);
      setInquiries(inqRes);
    } catch (err) {
      onError(err);
    } finally {
      setLoading(false);
    }
  }, [onError]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const activeDayStats: DailyStatsRecord = useMemo(() => {
    const found = statsList.find((s) => s.dateKey === selectedDateKey);
    return (
      found || {
        dateKey: selectedDateKey,
        visitors: 0,
        whatsappClicks: 0,
        umrohClicks: 0,
        hajiClicks: 0,
        tiketHotelClicks: 0,
        taxiClicks: 0,
        formSubmissions: 0,
        updatedAt: null,
      }
    );
  }, [selectedDateKey, statsList]);

  const inquiriesForSelectedDate = useMemo(
    () => inquiries.filter((i) => i.dateKey === selectedDateKey),
    [inquiries, selectedDateKey]
  );

  const visibleInquiries = useMemo(() => {
    return inquiries.filter((item) => {
      if (filterDateOnly && item.dateKey !== selectedDateKey) return false;
      if (filterStatus !== 'semua' && item.status !== filterStatus) return false;
      return true;
    });
  }, [filterDateOnly, filterStatus, inquiries, selectedDateKey]);

  const buildPlainSummaryText = (): string => {
    const lines: string[] = [
      `LAPORAN HARIAN FARIDA TOUR TRAVEL`,
      `Tanggal (WIB): ${selectedDateKey}`,
      `Email Admin: ${targetEmail}`,
      ``,
      `RINGKASAN STATISTIK HARIAN`,
      `- Pengunjung Website: ${activeDayStats.visitors}`,
      `- Klik Tombol WhatsApp: ${activeDayStats.whatsappClicks}`,
      `- Minat Paket Umroh: ${activeDayStats.umrohClicks}`,
      `- Minat Paket Haji: ${activeDayStats.hajiClicks}`,
      `- Minat Tiket Pesawat & Hotel: ${activeDayStats.tiketHotelClicks}`,
      `- Minat Taxi & Transportasi: ${activeDayStats.taxiClicks}`,
      `- Formulir Masuk: ${activeDayStats.formSubmissions}`,
      ``,
      `FORMULIR & PERTANYAAN MASUK (${inquiriesForSelectedDate.length})`,
    ];

    if (inquiriesForSelectedDate.length === 0) {
      lines.push(`(Belum ada formulir masuk pada tanggal ${selectedDateKey})`);
    } else {
      inquiriesForSelectedDate.forEach((item, idx) => {
        lines.push(
          `${idx + 1}. ${item.customerName}${item.phone ? ` (${item.phone})` : ''} | ${
            SERVICE_LABEL[item.serviceType] || item.serviceType
          } | Topik: ${item.topic} | Status: ${item.status.toUpperCase()}`
        );
        if (item.message) {
          lines.push(`   Catatan: ${item.message}`);
        }
      });
    }

    return lines.join('\n');
  };

  const handleDownloadCsv = () => {
    const rows: string[] = [
      '=== RINGKASAN STATISTIK HARIAN ===',
      [
        'Tanggal (WIB)',
        'Pengunjung',
        'Klik WhatsApp',
        'Minat Umroh',
        'Minat Haji',
        'Minat Tiket & Hotel',
        'Minat Taxi/Transportasi',
        'Formulir Masuk',
      ]
        .map(sanitizeCsvCell)
        .join(','),
      [
        activeDayStats.dateKey,
        activeDayStats.visitors,
        activeDayStats.whatsappClicks,
        activeDayStats.umrohClicks,
        activeDayStats.hajiClicks,
        activeDayStats.tiketHotelClicks,
        activeDayStats.taxiClicks,
        activeDayStats.formSubmissions,
      ]
        .map(sanitizeCsvCell)
        .join(','),
      '',
      '=== DAFTAR FORMULIR & PERTANYAAN MASUK ===',
      [
        'Tanggal (WIB)',
        'Waktu Input',
        'Nama Pelanggan',
        'No HP / WA',
        'Kategori Layanan',
        'Topik',
        'Pesan / Catatan',
        'Status',
      ]
        .map(sanitizeCsvCell)
        .join(','),
    ];

    inquiriesForSelectedDate.forEach((inq) => {
      rows.push(
        [
          inq.dateKey,
          formatWibTime(inq.createdAt),
          inq.customerName,
          inq.phone || '-',
          SERVICE_LABEL[inq.serviceType] || inq.serviceType,
          inq.topic,
          inq.message || '-',
          inq.status,
        ]
          .map(sanitizeCsvCell)
          .join(',')
      );
    });

    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan-harian-farida-tour-${selectedDateKey}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onSuccess(`Laporan CSV tanggal ${selectedDateKey} berhasil diunduh.`);
  };

  const handleDownloadTxt = () => {
    const text = buildPlainSummaryText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ringkasan-harian-farida-tour-${selectedDateKey}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onSuccess(`Ringkasan laporan TXT tanggal ${selectedDateKey} berhasil diunduh.`);
  };

  const mailtoHref = useMemo(() => {
    const subject = `Laporan Harian Farida Tour Travel - ${selectedDateKey}`;
    const body = buildPlainSummaryText();
    return `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDayStats, inquiriesForSelectedDate, selectedDateKey, targetEmail]);

  const handleStatusChange = async (id: string, nextStatus: InquiryStatus) => {
    setBusyId(id);
    try {
      await updateCustomerInquiryStatus(id, nextStatus);
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
      onSuccess('Status permintaan pelanggan berhasil diperbarui.');
    } catch (err) {
      onError(err);
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setBusyId(id);
    try {
      await deleteCustomerInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      onSuccess('Data permintaan dihapus.');
    } catch (err) {
      onError(err);
    } finally {
      setBusyId(null);
    }
  };

  const kpiCards = [
    { label: 'Pengunjung Hari Ini', value: activeDayStats.visitors, icon: Users },
    { label: 'Klik WhatsApp', value: activeDayStats.whatsappClicks, icon: MessageCircle },
    { label: 'Minat Paket Umroh', value: activeDayStats.umrohClicks, icon: BarChart3 },
    { label: 'Minat Paket Haji', value: activeDayStats.hajiClicks, icon: BarChart3 },
    { label: 'Minat Tiket & Hotel', value: activeDayStats.tiketHotelClicks, icon: BarChart3 },
    { label: 'Minat Taxi Tanah Suci', value: activeDayStats.taxiClicks, icon: BarChart3 },
    { label: 'Formulir Masuk', value: activeDayStats.formSubmissions, icon: FileText },
  ];

  return (
    <div className="space-y-6">
      {/* Info Mode Gratis Spark */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 sm:p-6 flex items-start gap-3.5 text-xs sm:text-sm text-emerald-950">
        <Info className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <strong className="block font-bold text-[#063B2C]">
            Mode Gratis Aktif (Firebase Spark · Tanpa Biaya Tambahan)
          </strong>
          <p className="text-[#23473C]">
            Seluruh pengunjung, klik WhatsApp, minat paket, dan formulir pelanggan dicatat otomatis di Firestore. Karena email terjadwal otomatis pukul 21.00 WIB membutuhkan Firebase Blaze (berbayar), fitur tersebut tidak diaktifkan—Anda dapat melihat, mengunduh CSV/TXT, atau mengirim rekap harian ke <strong>{targetEmail}</strong> secara gratis langsung dari halaman ini.
          </p>
        </div>
      </div>

      {/* Header & Aksi Unduh / Kirim Laporan */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#C8A96A]/45 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E5DEC9]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E7F43] block mb-1">
              Statistik &amp; Rekap Harian (WIB)
            </span>
            <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
              Laporan Harian Farida Tour Travel
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="date"
              value={selectedDateKey}
              onChange={(e) => setSelectedDateKey(e.target.value || todayKey)}
              aria-label="Pilih tanggal laporan"
              className="px-3.5 py-2 text-xs font-semibold bg-[#FAF8F3] border border-[#E5DEC9] rounded-full text-[#063B2C]"
            />
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 bg-[#FAF8F3] hover:bg-[#F2ECE0] text-[#063B2C] border border-[#C8A96A]/50 text-xs font-semibold rounded-full transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E5DEC9] flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#44564F] leading-snug">
                    {kpi.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#9E7F43] shrink-0" />
                </div>
                <strong className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] tabular-nums">
                  {kpi.value}
                </strong>
              </div>
            );
          })}
        </div>

        {/* Export & Free Email Actions */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 bg-[#064E3B] hover:bg-[#043628] text-white border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-2xs"
          >
            <Download className="w-4 h-4 text-[#DFC793]" />
            <span>Unduh Laporan CSV ({selectedDateKey})</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 bg-white hover:bg-[#FAF9F5] text-[#063B2C] border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full transition-all"
          >
            <FileText className="w-4 h-4 text-[#9E7F43]" />
            <span>Unduh Ringkasan (.TXT)</span>
          </button>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 bg-gradient-to-r from-[#C8A96A] to-[#B08E4F] hover:brightness-110 text-[#042F24] border border-[#DFC793] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-2xs"
          >
            <Mail className="w-4 h-4" />
            <span>Kirim Rekap ke {targetEmail}</span>
          </a>
        </div>
      </div>

      {/* Riwayat Statistik 30 Hari Terakhir */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#C8A96A]/45 shadow-sm space-y-4">
        <div>
          <h3 className="font-serif-luxury text-xl font-bold text-[#063B2C]">
            Riwayat Statistik Harian di Firestore
          </h3>
          <p className="text-xs text-[#5C6F67] mt-0.5">
            Klik salah satu baris tanggal untuk melihat detail dan mengunduh laporannya.
          </p>
        </div>

        {statsList.length === 0 ? (
          <div className="p-6 rounded-2xl border border-dashed border-[#E5DEC9] text-center text-xs text-[#5C6F67]">
            Belum ada data statistik tercatat. Data akan muncul otomatis saat pengunjung membuka website atau mengklik tombol layanan.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5DEC9] text-[#5C6F67] uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 pr-4">Tanggal (WIB)</th>
                  <th className="py-2.5 px-3">Pengunjung</th>
                  <th className="py-2.5 px-3">Klik WA</th>
                  <th className="py-2.5 px-3">Umroh</th>
                  <th className="py-2.5 px-3">Haji</th>
                  <th className="py-2.5 px-3">Tiket &amp; Hotel</th>
                  <th className="py-2.5 px-3">Taxi</th>
                  <th className="py-2.5 pl-3">Formulir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2ECE0]">
                {statsList.map((row) => {
                  const isSelected = row.dateKey === selectedDateKey;
                  return (
                    <tr
                      key={row.dateKey}
                      onClick={() => setSelectedDateKey(row.dateKey)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#FAF8F3] font-semibold' : 'hover:bg-[#FAF9F5]'
                      }`}
                    >
                      <td className="py-2.5 pr-4 text-[#063B2C] whitespace-nowrap">
                        {row.dateKey} {row.dateKey === todayKey ? '(Hari ini)' : ''}
                      </td>
                      <td className="py-2.5 px-3 tabular-nums">{row.visitors}</td>
                      <td className="py-2.5 px-3 tabular-nums">{row.whatsappClicks}</td>
                      <td className="py-2.5 px-3 tabular-nums">{row.umrohClicks}</td>
                      <td className="py-2.5 px-3 tabular-nums">{row.hajiClicks}</td>
                      <td className="py-2.5 px-3 tabular-nums">{row.tiketHotelClicks}</td>
                      <td className="py-2.5 px-3 tabular-nums">{row.taxiClicks}</td>
                      <td className="py-2.5 pl-3 tabular-nums">{row.formSubmissions}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Daftar Permintaan & Formulir Pelanggan */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#C8A96A]/45 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5DEC9]">
          <div>
            <h3 className="font-serif-luxury text-xl font-bold text-[#063B2C]">
              Daftar Permintaan, Pendaftaran &amp; Pertanyaan Pelanggan
            </h3>
            <p className="text-xs text-[#5C6F67] mt-0.5">
              Seluruh formulir yang dikirim pengunjung tersimpan di sini ({inquiries.length} entri terbaru).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs text-[#063B2C] bg-[#FAF8F3] px-3 py-1.5 rounded-full border border-[#E5DEC9] cursor-pointer">
              <input
                type="checkbox"
                checked={filterDateOnly}
                onChange={(e) => setFilterDateOnly(e.target.checked)}
                className="accent-[#064E3B]"
              />
              <span>Hanya {selectedDateKey}</span>
            </label>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'semua' | InquiryStatus)}
              aria-label="Filter status permintaan"
              className="px-3 py-1.5 text-xs bg-[#FAF8F3] border border-[#E5DEC9] rounded-full text-[#063B2C]"
            >
              <option value="semua">Semua Status</option>
              <option value="baru">Baru</option>
              <option value="diproses">Diproses</option>
              <option value="selesai">Selesai</option>
            </select>
          </div>
        </div>

        {visibleInquiries.length === 0 ? (
          <div className="p-8 rounded-2xl border border-dashed border-[#E5DEC9] text-center text-xs text-[#5C6F67]">
            Belum ada permintaan atau pertanyaan pelanggan pada filter yang dipilih.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleInquiries.map((item) => {
              const phoneDigits = item.phone.replace(/\D/g, '');
              const replyWaDigits = phoneDigits.startsWith('0')
                ? `62${phoneDigits.slice(1)}`
                : phoneDigits;
              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E5DEC9] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-sm sm:text-base text-[#063B2C]">
                          {item.customerName}
                        </strong>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white border border-[#C8A96A]/60 text-[#9E7F43]">
                          {SERVICE_LABEL[item.serviceType] || item.serviceType}
                        </span>
                        {item.status === 'baru' && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                            <Clock className="w-3 h-3" /> Baru
                          </span>
                        )}
                        {item.status === 'selesai' && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                            <CheckCircle2 className="w-3 h-3" /> Selesai
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#5C6F67] mt-1">
                        {formatWibTime(item.createdAt)} · Topik: <strong className="text-[#063B2C]">{item.topic}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={item.status}
                        disabled={busyId === item.id}
                        onChange={(e) =>
                          void handleStatusChange(item.id, e.target.value as InquiryStatus)
                        }
                        aria-label={`Ubah status ${item.customerName}`}
                        className="px-3 py-1.5 text-xs bg-white border border-[#C8A96A]/55 rounded-full text-[#063B2C] font-semibold"
                      >
                        <option value="baru">Baru</option>
                        <option value="diproses">Diproses</option>
                        <option value="selesai">Selesai</option>
                      </select>

                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => void handleDeleteInquiry(item.id)}
                        aria-label={`Hapus permintaan ${item.customerName}`}
                        className="p-2 rounded-full text-rose-700 hover:bg-rose-50 disabled:opacity-40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {item.message && (
                    <p className="text-xs sm:text-sm text-[#14221D] bg-white p-3.5 rounded-xl border border-[#E5DEC9] leading-relaxed">
                      {item.message}
                    </p>
                  )}

                  {replyWaDigits.length >= 8 && (
                    <div>
                      <a
                        href={`https://wa.me/${replyWaDigits}?text=${encodeURIComponent(
                          `Assalamu'alaikum ${item.customerName}, terima kasih telah menghubungi Farida Tour Travel terkait "${item.topic}".`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] hover:text-[#9E7F43]"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Balas WhatsApp ({item.phone})</span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
