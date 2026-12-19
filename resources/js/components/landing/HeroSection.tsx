import { ArrowRight } from 'lucide-react';
import ModulePreview from '@/components/landing/ModulePreview';
import { ActionButton } from '@/components/landing/shared';
import type {
    Navigate,
    OpenAuth,
    PreviewTab,
} from '@/components/landing/types';

type Props = {
    activeTab: PreviewTab;
    onTabChange: (tab: PreviewTab) => void;
    onOpenAuth: OpenAuth;
    onAskAI: () => void;
    onNavigate: Navigate;
};

const highlights = [
    { value: '4 Kanal', label: 'Auto-post IG, TikTok, YT, FB' },
    { value: 'AI 24/7', label: 'Riset pasar & keuangan' },
    { value: '1 Dashboard', label: 'Penjualan, stok & laporan' },
];

export default function HeroSection({
    activeTab,
    onTabChange,
    onOpenAuth,
    onAskAI,
    onNavigate,
}: Props) {
    return (
        <section id="beranda" className="relative bg-[#0A0A0E]">
            <div className="relative min-h-screen overflow-hidden">
                <img
                    src="/images/hero_bizflow_studio.jpeg"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0E]/90 via-[#0A0A0E]/75 to-[#0A0A0E]/95" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(79,70,229,0.22),transparent_48%)]" />

                <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 pt-28 pb-14 text-center sm:px-6 sm:pt-32 lg:px-8">
                    {/* <Eyebrow>Platform AI Agent untuk Pemula &amp; UMKM</Eyebrow> */}

                    <h1 className="mx-auto mt-6 max-w-4xl font-sans text-4xl leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                        Satu Sistem untuk Operasional, Promosi, hingga Analisis
                        Bisnis.
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-[1.6] font-normal text-[#C4C4CC] sm:text-lg">
                        BizFlow menyatukan kasir, stok, dan keuangan dalam satu
                        sistem. Didukung AI Agent untuk merancang konten promosi
                        hingga memantau analisis pasar dan laba-rugi secara
                        otomatis.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <ActionButton  onClick={() => onOpenAuth('register')}>
                            Coba Sekarang
                            <ArrowRight className="h-4 w-4" />
                        </ActionButton>
                        {/* <ActionButton
                            tone="light"
                            onClick={() => onNavigate('pratinjau')}
                        >
                            Lihat Cara Kerja
                        </ActionButton> */}
                    </div>

                    <div className="mx-auto mt-25 grid w-full max-w-3xl grid-cols-1 gap-4  pt-6 text-center sm:grid-cols-3">
                        {highlights.map((item) => (
                            <div key={item.value}>
                                <p className="font-mono text-base font-bold text-white tabular-nums">
                                    {item.value}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                <div id="pratinjau" className="scroll-mt-24">
                    <div className="mx-auto mt-5 mb-6 max-w-2xl text-center">
                        {/* <Eyebrow>Pratinjau Sistem</Eyebrow> */}
                        <h2 className="mt-20 font-sans text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-3xl">
                            Lihat Semua Modul dalam Satu Layar
                        </h2>
                        <p className="mt-3 font-sans text-sm leading-[1.6] font-normal text-[#A1A1AA]">
                            Klik tab untuk melihat bagaimana BizFlow bekerja
                            sehari-hari.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#2E2E37] bg-[#15151B] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] transition-[box-shadow,border-color] duration-500 ease-out hover:border-[#3A3A46] hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                        <div className="relative flex items-center border-b border-[#2E2E37] bg-[#101016] px-4 py-3 sm:px-5">
                            <div
                                className="flex items-center gap-1.5"
                                aria-hidden="true"
                            >
                                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                                <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                                <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                            </div>
                            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-xs font-medium text-[#A1A1AA]">
                                BizFlow — Pratinjau Sistem
                            </span>
                        </div>

                        <ModulePreview
                            activeTab={activeTab}
                            onTabChange={onTabChange}
                            onAskAI={onAskAI}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
