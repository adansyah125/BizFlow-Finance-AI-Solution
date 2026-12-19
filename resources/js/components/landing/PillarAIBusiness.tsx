import { Bot, MessageCircle, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import { ActionButton } from '@/components/landing/shared';

type Props = {
    onAskAI: () => void;
};

const cards = [
    {
        title: 'Rekomendasi Bisnis Cocok',
        description:
            'Masukkan modal dan minat Anda. AI mengusulkan ide usaha yang paling masuk akal.',
        icon: Sparkles,
    },
    {
        title: 'Analisis Keuangan',
        description:
            'Lihat arus kas, margin, dan kebiasaan belanja yang perlu diperbaiki.',
        icon: Wallet,
    },
    {
        title: 'Analisis Penjualan & Pasar',
        description:
            'Kenali produk paling laku dan peluang yang belum Anda coba.',
        icon: TrendingUp,
    },
    {
        title: 'AI Chat 24/7',
        description:
            'Tanya apa saja soal bisnis Anda, kapan saja, tanpa harus menunggu jam kantor.',
        icon: MessageCircle,
    },
];

export default function PillarAIBusiness({ onAskAI }: Props) {
    return (
        <section
            id="ai-agent"
            className="scroll-mt-24 bg-[#15151B] py-16 sm:py-24"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                        <h2 className="mt-4 font-sans text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl">
                            Punya Partner Berpikir, Siap Menemani Setiap Hari
                        </h2>
                        <p className="mt-4 font-sans text-base leading-[1.6] font-normal text-[#A1A1AA]">
                            BizFlow tidak hanya mencatat. AI Agent membaca data
                            bisnis Anda, lalu memberi saran yang bisa langsung
                            dipraktikkan.
                        </p>
                        <ActionButton className="mt-7" onClick={onAskAI}>
                            <Bot className="h-4 w-4" />
                            Tanya AI Agent Sekarang
                        </ActionButton>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                        {cards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <article
                                    key={card.title}
                                    className="rounded-2xl border border-[#2E2E37] bg-[#1B1B22] p-5 shadow-[0_10px_40px_-30px_rgba(17,17,21,0.35)]"
                                >
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E1B4B] text-[#A5B4FC]">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <h3 className="mt-4 font-display text-base font-bold text-[#F4F4F5]">
                                        {card.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                                        {card.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
