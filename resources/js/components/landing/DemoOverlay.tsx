import { Play, X } from 'lucide-react';
import { useEffect } from 'react';
import { ActionButton } from '@/components/landing/shared';

type Props = {
    open: boolean;
    onClose: () => void;
};

const steps = [
    {
        number: '01',
        title: 'Ceritakan rencana Anda',
        description:
            'Tanya AI Agent soal modal, target pasar, dan ide usaha. Jawabannya langsung muncul dalam hitungan detik.',
    },
    {
        number: '02',
        title: 'Rapikan produk & konten',
        description:
            'Buat katalog, foto produk, dan caption promosi dari satu layar. Tidak perlu bolak-balik aplikasi.',
    },
    {
        number: '03',
        title: 'Biarkan konten bekerja',
        description:
            'Jadwalkan satu kali, lalu konten terbit otomatis ke Instagram, TikTok, YouTube, dan Facebook.',
    },
];

export default function DemoOverlay({ open, onClose }: Props) {
    useEffect(() => {
        if (!open) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', onKeyDown);

        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open, onClose]);

    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-[#0F0F14]/75 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="demo-title"
                className="w-full max-w-2xl rounded-2xl border border-[#2E2E37] bg-[#1B1B22] p-6 shadow-2xl sm:p-8"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#1E1B4B] px-3 py-1 text-xs font-semibold text-[#A5B4FC]">
                            <Play className="h-3 w-3 fill-current" />
                            Demo 60 detik
                        </span>
                        <h2
                            id="demo-title"
                            className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F4F5]"
                        >
                            Alur kerja BizFlow, dari ide sampai konten terbit
                        </h2>
                    </div>
                    <button
                        type="button"
                        aria-label="Tutup demo"
                        onClick={onClose}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2E2E37] text-[#A1A1AA] transition-colors hover:bg-[#23232C]"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <ol className="mt-6 space-y-4">
                    {steps.map((step) => (
                        <li
                            key={step.number}
                            className="flex gap-4 rounded-2xl border border-[#2E2E37] p-4"
                        >
                            <span className="font-mono text-sm font-bold text-[#A5B4FC] tabular-nums">
                                {step.number}
                            </span>
                            <div>
                                <p className="font-display text-base font-semibold text-[#F4F4F5]">
                                    {step.title}
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">
                                    {step.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>

                <ActionButton className="mt-6 w-full" onClick={onClose}>
                    Mengerti, lanjut jelajahi
                </ActionButton>
            </div>
        </div>
    );
}
