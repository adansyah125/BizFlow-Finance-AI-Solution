import { ArrowRight, Sparkles } from 'lucide-react';
import { ActionButton } from '@/components/landing/shared';
import type { OpenAuth } from '@/components/landing/types';

type Props = {
    onOpenAuth: OpenAuth;
};

export default function FinalCTA({ onOpenAuth }: Props) {
    return (
        <section className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
            <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#08080B] px-6 py-12 ring-1 ring-[#2E2E37] sm:px-12 sm:py-16">
                <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                            <Sparkles className="h-3 w-3" />
                            Siap saat Anda siap
                        </span>
                        <h2 className="mt-5 font-sans text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-4xl">
                            Bisnis lebih terarah mulai dari langkah pertama
                        </h2>
                        <p className="mt-4 font-sans text-base leading-[1.6] font-normal text-white/70">
                            Buat akun, pilih paket, dan biarkan BizFlow membantu
                            Anda dari perencanaan sampai promosi harian.
                        </p>
                    </div>

                    <ActionButton
                        tone="indigo"
                        className="shrink-0"
                        onClick={() => onOpenAuth('register')}
                    >
                        Masuk ke Dashboard
                        <ArrowRight className="h-4 w-4" />
                    </ActionButton>
                </div>
            </div>
        </section>
    );
}
