import { Camera, Clapperboard, Send, Sparkles } from 'lucide-react';
import { CheckList, Eyebrow } from '@/components/landing/shared';

const miniCards = [
    {
        title: 'Foto Produk AI',
        description: 'Foto rapi tanpa studio.',
        icon: Camera,
    },
    {
        title: 'Video Pendek AI',
        description: 'Clips 15 detik dari satu prompt.',
        icon: Clapperboard,
    },
];

export default function PillarAIContent() {
    return (
        <section id="konten" className="scroll-mt-24 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-6">
                        <div className="rounded-2xl border border-[#2E2E37] bg-[#1B1B22] p-3 shadow-[0_20px_60px_-40px_rgba(17,17,21,0.4)] sm:p-4">
                            <img
                                src="/images/ai_content_sample.jpeg"
                                alt="Contoh foto produk yang dibuat dengan AI generatif"
                                className="h-64 w-full rounded-xl object-cover sm:h-80"
                            />
                            <p className="mt-3 flex items-center gap-2 px-1 text-xs text-[#A1A1AA]">
                                <Sparkles className="h-3.5 w-3.5 text-[#A5B4FC]" />
                                Hasil genera AI, siap dipakai untuk promosi
                            </p>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {miniCards.map((card) => {
                                const Icon = card.icon;

                                return (
                                    <div
                                        key={card.title}
                                        className="flex items-center gap-3 rounded-2xl border border-[#2E2E37] bg-[#1B1B22] p-4"
                                    >
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E1B4B] text-[#A5B4FC]">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <div>
                                            <p className="font-display text-sm font-bold text-[#F4F4F5]">
                                                {card.title}
                                            </p>
                                            <p className="mt-0.5 text-xs text-[#A1A1AA]">
                                                {card.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <Eyebrow>
                            Pilar 3 — AI Generatif &amp; Auto-Post
                        </Eyebrow>
                        <h2 className="mt-4 font-sans text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[#F4F4F5] sm:text-4xl">
                            Dari Ide Jadi Konten, Lalu Terbit Sendiri
                        </h2>
                        <p className="mt-4 font-sans text-base leading-[1.6] font-normal text-[#A1A1AA]">
                            Cukup ceritakan produknya. BizFlow menyiapkan foto,
                            video pendek, dan caption yang pas—lalu
                            mengirimkannya ke kanal Anda sesuai jadwal.
                        </p>

                        <div className="mt-7">
                            <CheckList
                                items={[
                                    'Foto dan video produk dibuat otomatis dari deskripsi singkat.',
                                    'Caption ditulis dengan gaya yang ramah dan sesuai merek Anda.',
                                    'Satu klik untuk menjadwalkan posting ke Instagram, TikTok, YouTube, dan Facebook.',
                                ]}
                            />
                        </div>

                        <div className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#1E1B4B] px-4 py-3 text-sm font-semibold text-[#A5B4FC]">
                            <Send className="h-4 w-4" />
                            Konten Anda bekerja bahkan saat Anda sedang
                            istirahat
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
