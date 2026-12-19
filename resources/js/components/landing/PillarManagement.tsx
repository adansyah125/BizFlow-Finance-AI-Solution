import {
    BarChart3,
    Bot,
    Boxes,
    Camera,
    Check,
    Clapperboard,
    FileText,
    LayoutDashboard,
    MessageCircle,
    PenLine,
    Send,
    ShoppingCart,
    Sparkles,
    TrendingUp,
    Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { ActionButton } from '@/components/landing/shared';
import { cn } from '@/lib/utils';

type Props = {
    onAskAI: () => void;
};

type Feature = {
    title: string;
    detail: string;
    icon: LucideIcon;
};

type Metric = {
    value: string;
    label: string;
};

type Slide = {
    id: string;
    tab: string;
    tabIcon: LucideIcon;
    eyebrow: string;
    title: string;
    description: string;
    benefits: string[];
    features: Feature[];
    metrics: Metric[];
    note: string;
    noteIcon: LucideIcon;
};

const slides: Slide[] = [
    {
        id: 'manajemen',
        tab: 'Manajemen',
        tabIcon: LayoutDashboard,
        eyebrow: 'Pilar 1 — Manajemen Bisnis',
        title: 'Bisnis Harian Lebih Rapi dan Terukur',
        description:
            'Catat setiap transaksi, pantau stok, dan lihat kondisi keuangan dari satu dashboard yang selalu terhubung. Tidak ada lagi catatan tercecer atau rekap manual di akhir bulan.',
        benefits: [
            'Kasir dan pencatatan penjualan selesai dalam hitungan detik.',
            'Stok berkurang otomatis setiap ada transaksi, lengkap dengan peringatan stok menipis.',
            'Laporan omzet, pengeluaran, dan margin tersusun rapi dan siap diunduh kapan saja.',
        ],
        features: [
            {
                title: 'Penjualan & Kasir',
                detail: 'Proses transaksi cepat, terhubung langsung ke stok dan omzet harian.',
                icon: ShoppingCart,
            },
            {
                title: 'Produk & Stok',
                detail: 'Katalog produk rapi dengan riwayat stok dan pengingat saat barang menipis.',
                icon: Boxes,
            },
            {
                title: 'Keuangan',
                detail: 'Pemasukan, pengeluaran, dan margin terlihat jelas dalam satu tampilan.',
                icon: Wallet,
            },
            {
                title: 'Laporan Otomatis',
                detail: 'Laporan tersusun tanpa input manual dan bisa dibaca kapan saja.',
                icon: FileText,
            },
        ],
        metrics: [
            { value: '1', label: 'Dashboard terpusat' },
            { value: 'Otomatis', label: 'Sinkron stok & kasir' },
            { value: 'Real-time', label: 'Laporan penjualan' },
        ],
        note: 'Semua data tersinkron otomatis antarmodul.',
        noteIcon: BarChart3,
    },
    {
        id: 'ai-agent',
        tab: 'AI Bisnis',
        tabIcon: Bot,
        eyebrow: 'Pilar 2 — AI Bisnis',
        title: 'AI Jadi Partner Berpikir Setiap Hari',
        description:
            'BizFlow tidak berhenti di mencatat. AI Agent membaca data bisnis Anda, memahami tujuan, lalu memberi saran yang realistis dan bisa langsung dipraktikkan — kapan pun Anda butuh.',
        benefits: [
            'Dapatkan ide usaha yang sesuai modal, minat, dan kondisi pasar sekitar.',
            'Pahami arus kas dan margin dengan penjelasan sederhana, bukan istilah rumit.',
            'Konsultasi bisnis 24/7 tanpa harus menunggu jam kerja konsultan.',
        ],
        features: [
            {
                title: 'Rekomendasi Bisnis Cocok',
                detail: 'Masukkan modal dan minat, AI mengusulkan ide usaha beserta skor kelayakannya.',
                icon: Sparkles,
            },
            {
                title: 'Analisis Keuangan',
                detail: 'Arus kas, margin, dan pola pengeluaran dibaca AI agar mudah diperbaiki.',
                icon: Wallet,
            },
            {
                title: 'Analisis Penjualan & Pasar',
                detail: 'Kenali produk paling laku dan peluang baru yang belum Anda coba.',
                icon: TrendingUp,
            },
            {
                title: 'AI Chat 24/7',
                detail: 'Tanya apa saja soal bisnis Anda, kapan saja, dan dapat jawaban langsung.',
                icon: MessageCircle,
            },
        ],
        metrics: [
            { value: '24/7', label: 'Konsultasi tanpa jeda' },
            { value: '4', label: 'Jenis analisis bisnis' },
            { value: '1', label: 'Pertanyaan, arah jelas' },
        ],
        note: 'Satu pertanyaan, keputusan lebih terarah.',
        noteIcon: Bot,
    },
    {
        id: 'konten',
        tab: 'AI Konten',
        tabIcon: Sparkles,
        eyebrow: 'Pilar 3 — AI Generatif & Auto-Post',
        title: 'Dari Ide Jadi Konten, Lalu Terbit Sendiri',
        description:
            'Cukup ceritakan produknya. BizFlow menyiapkan foto produk, video pendek, dan caption yang sesuai gaya merek Anda — lalu menjadwalkan unggahan ke media sosial tanpa repot.',
        benefits: [
            'Foto dan video produk dibuat otomatis dari deskripsi singkat, tanpa biaya studio.',
            'Caption ditulis ramah dan konsisten dengan karakter merek Anda.',
            'Sekali klik, konten terjadwal ke Instagram, TikTok, YouTube, dan Facebook.',
        ],
        features: [
            {
                title: 'Foto Produk AI',
                detail: 'Visual produk rapi dan menarik tanpa perlu sesi foto mahal.',
                icon: Camera,
            },
            {
                title: 'Video Pendek AI',
                detail: 'Klip promosi singkat yang siap dipakai dari satu prompt.',
                icon: Clapperboard,
            },
            {
                title: 'Ide Konten & Caption',
                detail: 'Ide segar dan caption yang terdengar seperti Anda sendiri.',
                icon: PenLine,
            },
            {
                title: 'Auto-Post 4 Sosmed',
                detail: 'Instagram, TikTok, YouTube, dan Facebook terbit sesuai jadwal.',
                icon: Send,
            },
        ],
        metrics: [
            { value: '4', label: 'Kanal media sosial' },
            { value: '1', label: 'Klik untuk posting' },
            { value: '0', label: 'Biaya studio foto' },
        ],
        note: 'Konten tetap berjalan bahkan saat Anda istirahat.',
        noteIcon: Send,
    },
];

export default function PillarsSection({ onAskAI }: Props) {
    const [active, setActive] = useState(0);

    const move = (step: number) => {
        setActive(
            (current) => (current + step + slides.length) % slides.length,
        );
    };

    return (
        <section
            id="manajemen"
            className="scroll-mt-24 bg-white py-16 sm:py-24"
        >
            <div id="ai-agent" className="scroll-mt-24" />
            <div id="konten" className="scroll-mt-24" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="mt-4 font-sans text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#111115] sm:text-4xl">
                        Satu platform, banyak tool & fitur
                    </h2>
                    <p className="mt-3 font-sans text-sm leading-[1.6] font-normal text-[#52525B] sm:text-base">
                        Dari pencatatan harian hingga konten promosi, semua
                        terhubung dalam satu alur kerja yang mudah dipakai
                        pemula maupun pelaku UMKM.
                    </p>
                </div>

                <div className="mt-8 flex justify-center">
                    <div
                        role="tablist"
                        aria-label="Pilar BizFlow"
                        onKeyDown={(event) => {
                            if (event.key === 'ArrowRight') {
                                event.preventDefault();
                                move(1);
                            } else if (event.key === 'ArrowLeft') {
                                event.preventDefault();
                                move(-1);
                            }
                        }}
                        className="flex w-full max-w-md overflow-hidden rounded-xl border border-[#E4E4E7] bg-white p-1"
                    >
                        {slides.map((item, index) => {
                            const TabIcon = item.tabIcon;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="tab"
                                    id={`tab-${item.id}`}
                                    aria-selected={active === index}
                                    aria-controls={`panel-${item.id}`}
                                    tabIndex={active === index ? 0 : -1}
                                    onClick={() => setActive(index)}
                                    className={cn(
                                        'flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4F46E5] sm:px-3.5 sm:text-sm',
                                        active === index
                                            ? 'bg-black text-white'
                                            : 'text-[#52525B] hover:bg-[#EEF2FF] hover:text-[#4F46E5]',
                                    )}
                                >
                                    <TabIcon className="h-4 w-4 shrink-0" />
                                    {item.tab}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-5 overflow-hidden">
                    <div
                        className="flex transition-transform duration-500 ease-out"
                        style={{ transform: `translateX(-${active * 100}%)` }}
                    >
                        {slides.map((slide, index) => {
                            const NoteIcon = slide.noteIcon;
                            const isActive = active === index;

                            return (
                                <div
                                    key={slide.id}
                                    id={`panel-${slide.id}`}
                                    role="tabpanel"
                                    aria-labelledby={`tab-${slide.id}`}
                                    aria-hidden={!isActive}
                                    inert={!isActive}
                                    className={cn(
                                        'w-full shrink-0',
                                        !isActive && 'pointer-events-none',
                                    )}
                                >
                                    <div className="rounded-3xl border border-[#E4E4E7] bg-white p-5 shadow-[0_20px_60px_-40px_rgba(17,17,21,0.25)] sm:p-7">
                                        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                                            <div className="lg:col-span-5">
                                                <h3 className="mt-4 font-sans text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-[#111115] sm:text-3xl">
                                                    {slide.title}
                                                </h3>
                                                <p className="mt-3 font-sans text-sm leading-[1.7] font-normal text-[#52525B]">
                                                    {slide.description}
                                                </p>

                                                <div className="mt-6">
                                                    <p className="mb-3 font-sans text-xs font-semibold tracking-wide text-[#4F46E5] uppercase">
                                                        Yang Anda dapatkan
                                                    </p>
                                                    <ul className="space-y-3">
                                                        {slide.benefits.map(
                                                            (benefit) => (
                                                                <li
                                                                    key={
                                                                        benefit
                                                                    }
                                                                    className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#52525B]"
                                                                >
                                                                    <Check
                                                                        className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                                                                        strokeWidth={
                                                                            3
                                                                        }
                                                                    />
                                                                    <span>
                                                                        {
                                                                            benefit
                                                                        }
                                                                    </span>
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>

                                                {slide.id === 'ai-agent' && (
                                                    <ActionButton
                                                        className="mt-6"
                                                        onClick={onAskAI}
                                                    >
                                                        <Bot className="h-4 w-4" />
                                                        Tanya BizFlow Agent
                                                    </ActionButton>
                                                )}

                                                <div className="mt-6 flex items-start gap-2 font-sans text-xs leading-relaxed text-[#52525B]">
                                                    <NoteIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#111115]" />
                                                    {slide.note}
                                                </div>

                                                {slide.id === 'konten' && (
                                                    <div className="mt-6 rounded-2xl border border-[#E4E4E7] bg-[#F8F8FA] p-2">
                                                        <img
                                                            src="/images/ai_content_sample.jpeg"
                                                            alt="Contoh foto produk hasil AI generatif"
                                                            className="h-40 w-full rounded-xl object-cover object-center opacity-90 sm:h-48"
                                                        />
                                                        <p className="mt-2 flex items-center gap-2 px-1 text-xs text-[#52525B]">
                                                            <Sparkles className="h-3.5 w-3.5 text-[#111115]" />
                                                            Contoh hasil foto
                                                            produk AI
                                                        </p>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="lg:col-span-7">
                                                <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
                                                    <ul className="divide-y divide-[#E4E4E7]">
                                                        {slide.features.map(
                                                            (feature) => {
                                                                const Icon =
                                                                    feature.icon;

                                                                return (
                                                                    <li
                                                                        key={
                                                                            feature.title
                                                                        }
                                                                        className="flex items-start gap-4 p-4 sm:p-5"
                                                                    >
                                                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#111115]">
                                                                            <Icon className="h-5 w-5" />
                                                                        </span>
                                                                        <div>
                                                                            <h4 className="font-display text-sm font-medium text-[#111115] sm:text-base">
                                                                                {
                                                                                    feature.title
                                                                                }
                                                                            </h4>
                                                                            <p className="mt-1 font-sans text-xs leading-relaxed text-[#52525B] sm:text-sm">
                                                                                {
                                                                                    feature.detail
                                                                                }
                                                                            </p>
                                                                        </div>
                                                                    </li>
                                                                );
                                                            },
                                                        )}
                                                    </ul>

                                                    <div className="grid grid-cols-1 divide-y divide-[#E4E4E7] border-t border-[#E4E4E7] bg-[#F8F8FA] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                                                        {slide.metrics.map(
                                                            (metric) => (
                                                                <div
                                                                    key={
                                                                        metric.label
                                                                    }
                                                                    className="px-4 py-4 sm:px-5"
                                                                >
                                                                    <p className="font-mono text-lg font-bold text-[#111115] tabular-nums">
                                                                        {
                                                                            metric.value
                                                                        }
                                                                    </p>
                                                                    <p className="mt-0.5 font-sans text-xs leading-relaxed text-[#52525B]">
                                                                        {
                                                                            metric.label
                                                                        }
                                                                    </p>
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex items-start gap-2.5 px-1 font-sans text-xs leading-relaxed text-[#52525B]">
                                                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111115]" />
                                                    Semua modul saling terhubung
                                                    — data penjualan otomatis
                                                    menjadi bahan analisis AI
                                                    dan konten promosi Anda.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
