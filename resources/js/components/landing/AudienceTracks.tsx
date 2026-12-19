import { ArrowRight, Check, ChevronDown, Sparkles, Target } from 'lucide-react';
import { useState } from 'react';
import { ActionButton } from '@/components/landing/shared';
import type { OpenAuth } from '@/components/landing/types';
import { cn } from '@/lib/utils';

type Props = {
    onOpenAuth: OpenAuth;
};

type Track = {
    id: string;
    badge: string;
    title: string;
    description: string;
    detail: string;
    image: string;
    alt: string;
    fit: string;
    focus: string;
    points: string[];
    button: string;
};

const tracks: Track[] = [
    {
        id: 'pemula',
        badge: 'Pemula',
        title: 'Baru Mulai Bisnis',
        description:
            'Belum punya produk? BizFlow menemani Anda dari menemukan ide, menghitung modal, sampai konten pertama siap terbit.',
        detail: 'Banyak orang ingin memulai usaha tetapi bingung harus melangkah dari mana. Di BizFlow, Anda tidak berjalan sendiri. Cukup ceritakan modal, minat, dan waktu yang Anda miliki—AI akan menyusun rekomendasi ide usaha yang realistis, lengkap dengan estimasi biaya awal dan potensi keuntungannya. Setelah ide ditemukan, katalog produk, harga jual, hingga konten promosi pertama bisa langsung disiapkan dari satu dashboard. Cocok untuk Anda yang baru memulai dan ingin melangkah dengan lebih yakin.',
        image: '/images/cover_pemula.jpeg',
        alt: 'Pelaku usaha pemula merencanakan bisnis baru',
        fit: 'Belum punya produk jadi',
        focus: 'Ide, katalog, lalu konten pertama',
        points: [
            'Rekomendasi ide usaha sesuai modal dan minat',
            'Estimasi biaya awal dan potensi balik modal',
            'Katalog serta harga jual siap pakai',
            'Konten promosi pertama dibuat dengan AI',
        ],
        button: 'Rencanakan Bisnis Baru',
    },
    {
        id: 'scale-up',
        badge: 'Scale Up',
        title: 'Kembangkan UMKM',
        description:
            'Sudah ramai pembeli? Rapikan operasional, jaga arus kas, dan temukan ruang tumbuh berikutnya.',
        detail: 'Saat pesanan mulai bertambah, tantangannya ikut berubah: stok harus rapi, kas harus jelas, dan promosi tidak boleh berhenti. BizFlow menyatukan penjualan, stok, keuangan, dan laporan dalam satu alur kerja yang saling terhubung. AI membantu membaca tren penjualan serta arus kas, lalu menunjukkan peluang yang layak dikejar—misalnya produk paling menguntungkan atau kanal promosi yang paling efektif. Anda pun bisa mengambil keputusan berdasarkan data, bukan sekadar perkiraan.',
        image: '/images/cover_umkm.jpeg',
        alt: 'Usaha kecil yang sedang berkembang',
        fit: 'Sudah punya pelanggan tetap',
        focus: 'Operasional rapi, promosi jalan terus',
        points: [
            'Pantau penjualan dan stok secara realtime',
            'Arus kas dan margin terlihat jelas',
            'Analisis tren serta peluang pertumbuhan',
            'Auto-post promosi ke empat kanal sosmed',
        ],
        button: 'Optimalkan Bisnis Sekarang',
    },
];

type TrackBlockProps = {
    track: Track;
    reversed: boolean;
    onOpenAuth: OpenAuth;
};

function TrackBlock({ track, reversed, onOpenAuth }: TrackBlockProps) {
    const [open, setOpen] = useState(false);
    const panelId = `detail-${track.id}`;

    return (
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className={cn(reversed && 'lg:order-2')}>
                <img
                    src={track.image}
                    alt={track.alt}
                    className="h-64 w-full rounded-2xl object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02] sm:h-80"
                />
            </div>

            <div className={cn(reversed && 'lg:order-1')}>
                
                <h3 className="mt-4 font-sans text-2xl leading-tight font-medium text-[#111115] sm:text-3xl">
                    {track.title}
                </h3>
                <p className="mt-3 font-sans text-base leading-[1.7] text-[#52525B]">
                    {track.description}
                </p>

                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen((value) => !value)}
                    className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-black transition-colors duration-300  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                    {open ? 'Sembunyikan detail' : 'Lihat detail jalur ini'}
                    <ChevronDown
                        className={cn(
                            'h-4 w-4 transition-transform duration-300',
                            open && 'rotate-180',
                        )}
                    />
                </button>

                <div
                    id={panelId}
                    className={cn(
                        'grid transition-all duration-300 ease-out',
                        open
                            ? 'mt-4 grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0',
                    )}
                >
                    <div className="overflow-hidden">
                        <div className="pt-1">
                            <p className="font-sans text-base  leading-[1.75] text-[#52525B]">
                                {track.detail}
                            </p>

                            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                <div className="flex items-start gap-2">
                                    {/* <Target className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" /> */}
                                    <span>
                                        <span className="block text-xs text-[#71717A]">
                                            Cocok untuk
                                        </span>
                                        <span className="mt-0.5 block text-sm leading-snug font-medium text-[#111115]">
                                            {track.fit}
                                        </span>
                                    </span>
                                </div>
                                <div className="flex items-start gap-2">
                                    {/* <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" /> */}
                                    <span>
                                        <span className="block text-xs text-[#71717A]">
                                            Fokus utama
                                        </span>
                                        <span className="mt-0.5 block text-sm leading-snug font-medium text-[#111115]">
                                            {track.focus}
                                        </span>
                                    </span>
                                </div>
                            </div>

                            <ul className="mt-5 space-y-3">
                                {track.points.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-start gap-3 text-sm leading-relaxed text-[#52525B]"
                                    >
                                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ">
                                            <Check
                                                className="h-3 w-3 text-green-600"
                                                strokeWidth={3}
                                            />
                                        </span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <ActionButton
                    className="mt-6 px-4 py-2.5 text-xs"
                    onClick={() => onOpenAuth('register')}
                >
                    {track.button}
                    <ArrowRight className="h-3.5 w-3.5" />
                </ActionButton>
            </div>
        </div>
    );
}

export default function AudienceTracks({ onOpenAuth }: Props) {
    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="mt-4 font-sans text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#111115] sm:text-4xl">
                        Siap dari Hari Pertama hingga Bisnis Besar
                    </h2>
                    <p className="mt-4 font-sans text-base leading-[1.6] font-normal text-[#52525B]">
                        Tidak peduli Anda baru mencari ide atau sudah punya
                        pelanggan tetap, ada jalur yang siap dipakai hari ini.
                    </p>
                </div>

                <div className="mt-14 space-y-16 sm:space-y-24">
                    {tracks.map((track, index) => (
                        <TrackBlock
                            key={track.id}
                            track={track}
                            reversed={index % 2 === 1}
                            onOpenAuth={onOpenAuth}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
