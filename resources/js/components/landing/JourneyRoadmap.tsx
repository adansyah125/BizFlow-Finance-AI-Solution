import {
    CreditCard,
    Image as ImageIcon,
    LayoutDashboard,
    LogIn,
    Send,
    Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ActionButton } from '@/components/landing/shared';
import type { OpenAuth } from '@/components/landing/types';

type Props = {
    onOpenAuth: OpenAuth;
};

const steps: { title: string; description: string; icon: LucideIcon }[] = [
    {
        title: 'Masuk ke Akun',
        description:
            'Daftar atau masuk dalam hitungan detik pakai email maupun akun Google.',
        icon: LogIn,
    },
    {
        title: 'Pilih Paket & Bayar',
        description:
            'Pilih paket sesuai skala usaha, lalu bayar secara instan.',
        icon: CreditCard,
    },
    {
        title: 'Buka Menu Utama',
        description: 'Masuk ke pusat kendali bisnis untuk data toko & alat AI.',
        icon: LayoutDashboard,
    },
    {
        title: 'Analisis & Rencanakan',
        description:
            'Rencanakan ide baru, cek arus kas, atau evaluasi pasar lewat AI Chat.',
        icon: Sparkles,
    },
    {
        title: 'Produk & Konten Siap',
        description:
            'Katalog produk beserta foto, video, dan caption promosi langsung jadi.',
        icon: ImageIcon,
    },
    {
        title: 'Otomasi Post ke Sosmed',
        description:
            'Sekali klik, konten terbit terjadwal ke IG, TikTok, YouTube, dan Facebook.',
        icon: Send,
    },
];

export default function JourneyRoadmap({ onOpenAuth }: Props) {
    return (
        <section
            id="cara-kerja"
            className="relative scroll-mt-24 overflow-hidden bg-white py-16 sm:py-24"
        >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(79,70,229,0.08),transparent_55%)]" />

            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
                {/* <Eyebrow>Peta Perjalanan</Eyebrow> */}
                <h2 className="mt-4 font-sans text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[#111115] sm:text-4xl">
                    Cara Mudah Mulai di BizFlow
                </h2>
                <p className="mt-4 max-w-xl font-sans text-base leading-[1.6] font-normal text-[#52525B]">
                    Enam langkah singkat dari akun baru sampai konten Anda
                    terbit sendiri.
                </p>

                <div className="relative mt-12 w-full max-w-2xl">
                    <span
                        aria-hidden="true"
                        className="absolute top-6 right-auto bottom-6 left-[23px] w-px bg-[#E4E4E7]"
                    />
                    <span
                        aria-hidden="true"
                        className="absolute top-6 right-auto bottom-6 left-[23px] w-px animate-pulse bg-gradient-to-b from-[#4F46E5] via-[#818CF8]/60 to-transparent"
                    />

                    <ol className="space-y-7">
                        {steps.map((step, index) => {
                            const number = String(index + 1).padStart(2, '0');
                            const Icon = step.icon;
                            const circle =
                                index === 0
                                    ? 'bg-[#4F46E5] text-white'
                                    : index === steps.length - 1
                                      ? 'bg-[#111115] text-white'
                                      : 'border-2 border-[#4F46E5] bg-white text-[#4F46E5]';

                            return (
                                <li
                                    key={step.title}
                                    style={{
                                        animationDelay: `${index * 90}ms`,
                                    }}
                                    className="relative z-10 flex animate-in gap-5 text-left duration-500 ease-out fade-in-0 slide-in-from-bottom-2 sm:gap-6"
                                >
                                    <span
                                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold tabular-nums ${circle}`}
                                    >
                                        {number}
                                    </span>
                                    <div className="min-w-0 pt-0.5">
                                        <div className="flex items-center gap-2.5">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                                                <Icon className="h-4 w-4" />
                                            </span>
                                            <div>
                                                <p className="font-mono text-[10px] font-bold tracking-widest text-[#4F46E5] uppercase">
                                                    Langkah {number}
                                                </p>
                                                <h3 className="font-display text-base font-bold text-[#111115]">
                                                    {step.title}
                                                </h3>
                                            </div>
                                        </div>
                                        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                                            {step.description}
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                <ActionButton
                    className="mt-10"
                    onClick={() => onOpenAuth('register')}
                >
                    Mulai dari Langkah 1
                </ActionButton>
            </div>
        </section>
    );
}
