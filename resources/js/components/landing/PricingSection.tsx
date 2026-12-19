import { Check } from 'lucide-react';
import type { PackagePlan } from '@/components/landing/types';

type Props = {
    onSelectPlan: (plan: PackagePlan) => void;
};

const rupiah = (value: number) => `Rp ${value.toLocaleString('id-ID')}`;

const plans: PackagePlan[] = [
    {
        id: 'starter-rintis',
        name: 'Starter Rintis',
        price: 99000,
        originalPrice: 149000,
        description: 'Untuk Anda yang baru menyiapkan usaha pertama.',
        features: [
            'Manajemen — produk & stok toko',
            'Penjualan — kasir & laporan harian',
            'AI — 20 pertanyaan Chat bulanan',
            'AI — ringkasan keuangan dasar',
            'Konten — auto-post 2 kanal (IG, TikTok)',
            'Dukungan — email saat butuh bantuan',
        ],
    },
    {
        id: 'umkm-pro',
        name: 'UMKM Pro',
        price: 249000,
        originalPrice: 349000,
        description:
            'Untuk usaha yang sudah ramai dan butuh lebih banyak alat.',
        features: [
            'Semua fitur Starter Rintis',
            'AI — Chat konsultan tanpa batas',
            'AI — analisis keuangan & arus kas',
            'AI — analisis penjualan & pasar',
            'AI — rekomendasi bisnis cocok',
            'Konten — foto & video produk AI',
            'Konten — ide, caption & auto-post 4 kanal',
        ],
        featured: true,
    },
    {
        id: 'business-scale',
        name: 'Business Scale',
        price: 499000,
        originalPrice: 699000,
        description: 'Untuk tim yang siap berkembang lebih jauh.',
        features: [
            'Semua fitur UMKM Pro',
            'Tim — beberapa akun & akses bersama',
            'Laporan — analisis lintas periode',
            'AI — prioritas antrean riset & rekomendasi',
            'Dukungan — respons cepat berdedikasi',
        ],
        dark: true,
    },
];

export default function PricingSection({ onSelectPlan }: Props) {
    return (
        <section id="harga" className="scroll-mt-24 bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="mt-4 font-sans text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[#111115] sm:text-4xl">
                        Pilih Paket Sesuai Skala Usaha Anda
                    </h2>
                    <p className="mt-4 font-sans text-base leading-[1.6] font-normal text-[#52525B]">
                        Mulai dari yang kecil. Bisa naik paket kapan saja saat
                        bisnis tumbuh.
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {plans.map((plan) => {
                        const yearly = plan.price * 12;
                        const renewal = plan.originalPrice * 12;
                        const savings = renewal - yearly;

                        return (
                            <article
                                key={plan.id}
                                className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-[0_10px_40px_-30px_rgba(17,17,21,0.18)] ${plan.featured ? 'border-2 border-[#4F46E5]' : 'border-[#E4E4E7]'}`}
                            >
                                {plan.featured && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#4F46E5] px-3 py-1 text-xs font-bold text-white">
                                        Paling Populer
                                    </span>
                                )}

                                <h3 className="font-sans text-xl leading-[1.15] font-bold tracking-[-0.02em] text-[#111115]">
                                    {plan.name}
                                </h3>
                                <p className="mt-2 min-h-10 text-sm leading-[1.6] text-[#52525B]">
                                    {plan.description}
                                </p>

                                <div className="mt-5">
                                    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                        <span className="font-sans text-3xl font-bold text-[#111115] tabular-nums">
                                            {rupiah(plan.price)}
                                        </span>
                                        <span className="text-sm text-[#52525B]">
                                            /bln
                                        </span>
                                        <span className="font-sans text-sm text-[#A1A1AA] tabular-nums line-through">
                                            {rupiah(plan.originalPrice)}
                                        </span>
                                    </p>
                                    <span className="mt-2 inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 font-sans text-xs font-bold text-[#4F46E5] tabular-nums">
                                        Hemat {rupiah(savings)} / tahun
                                    </span>
                                </div>

                                <ul className="mt-6 flex-1 space-y-3 border-t border-[#E4E4E7] pt-6">
                                    {plan.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-2.5 text-sm text-[#52525B]"
                                        >
                                            <Check
                                                className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]"
                                                strokeWidth={3}
                                            />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    type="button"
                                    onClick={() => onSelectPlan(plan)}
                                    className="mt-7 w-full cursor-pointer rounded-xl border border-[#4F46E5] px-5 py-3 text-sm font-semibold transition-colors 'bg-[#111115] text-[#4F46E5] hover:bg-[#2A2A33]' : 'bg-[#4F46E5] hover:bg-zinc-200"
                                >
                                    Pilih Paket
                                </button>

                                <div className="mt-3 space-y-0.5 text-center text-xs leading-[1.6] text-[#52525B]">
                                    <p>
                                        Cukup bayar{' '}
                                        <strong className="font-sans font-bold text-[#111115] tabular-nums">
                                            {rupiah(yearly)}
                                        </strong>{' '}
                                        untuk 12 bulan.
                                    </p>
                                    <p>
                                        Perpanjangan{' '}
                                        <strong className="font-sans font-bold text-[#111115] tabular-nums">
                                            {rupiah(renewal)}
                                        </strong>{' '}
                                        / 12 bulan. Bisa batalkan kapan saja.
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="mx-auto mt-6 max-w-3xl space-y-1 text-center text-xs leading-[1.6] text-[#52525B]">
                    <p>
                        Fitur unlimited mengikuti{' '}
                        <strong className="font-semibold text-[#111115]">
                            Ketentuan Penggunaan
                        </strong>{' '}
                        kami.
                    </p>
                    <p>
                        Paket harus lunas dibayar di awal. Harga bulanan yang
                        ditampilkan adalah total harga produk dibagi durasi
                        paket.
                    </p>
                </div>
            </div>
        </section>
    );
}
