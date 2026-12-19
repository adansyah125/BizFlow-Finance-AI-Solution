import { Bot, Check, Image as ImageIcon, Sparkles } from 'lucide-react';
import { ActionButton } from '@/components/landing/shared';
import type { PreviewTab } from '@/components/landing/types';

type Props = {
    activeTab: PreviewTab;
    onTabChange: (tab: PreviewTab) => void;
    onAskAI: () => void;
};

const tabs: { id: PreviewTab; label: string }[] = [
    { id: 'management', label: 'Manajemen Bisnis' },
    { id: 'agent', label: 'AI Agent Bisnis' },
    { id: 'content', label: 'AI Konten & Auto-Post' },
];

const metrics = [
    {
        label: 'Omzet bulan ini',
        value: 'Rp 48.750.000',
        note: '+12,6% dari bulan lalu',
    },
    { label: 'Margin bersih', value: '32,4%', note: 'Dalam target sehat' },
    { label: 'Produk terdaftar', value: '124 SKU', note: '8 stok menipis' },
];

const sales = [
    {
        time: '10:42',
        product: 'Matcha Latte',
        channel: 'Kasir',
        total: 'Rp 38.000',
    },
    {
        time: '10:37',
        product: 'Kopi Susu Gula Aren',
        channel: 'IG Shop',
        total: 'Rp 32.000',
    },
    {
        time: '10:21',
        product: 'Croissant Cokelat',
        channel: 'Kasir',
        total: 'Rp 45.000',
    },
    {
        time: '09:58',
        product: 'Paket Hampers Mini',
        channel: 'TikTok',
        total: 'Rp 120.000',
    },
];

const channels = [
    { name: 'Instagram', detail: 'Caption + foto siap' },
    { name: 'TikTok', detail: 'Video 15 detik siap' },
    { name: 'YouTube', detail: 'Shorts terjadwal' },
    { name: 'Facebook', detail: 'Postingan siap' },
];

export default function ModulePreview({
    activeTab,
    onTabChange,
    onAskAI,
}: Props) {
    return (
        <div>
            <div className="flex flex-wrap gap-2 border-b border-[#2E2E37] bg-[#15151B] p-3 sm:px-5">
                <div
                    role="tablist"
                    aria-label="Pratinjau modul BizFlow"
                    className="flex w-full flex-wrap justify-center gap-2"
                >
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            id={`tab-${tab.id}`}
                            aria-selected={activeTab === tab.id}
                            aria-controls={`panel-${tab.id}`}
                            onClick={() => onTabChange(tab.id)}
                            className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ease-out ${activeTab === tab.id ? 'bg-[#4F46E5] text-white shadow-sm' : 'border border-[#2E2E37] bg-[#1B1B22] text-[#A1A1AA] hover:border-[#4F46E5] hover:text-[#F4F4F5]'}`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div
                key={activeTab}
                className="animate-in duration-500 ease-out fade-in-0 slide-in-from-bottom-2"
            >
                {activeTab === 'management' && (
                    <div
                        role="tabpanel"
                        id="panel-management"
                        aria-labelledby="tab-management"
                        className="grid gap-4 p-4 sm:p-6 lg:grid-cols-3"
                    >
                        <div className="space-y-4 lg:col-span-2">
                            <div className="grid gap-3 sm:grid-cols-3">
                                {metrics.map((metric) => (
                                    <div
                                        key={metric.label}
                                        className="rounded-2xl border border-[#2E2E37] bg-[#1B1B22] p-4"
                                    >
                                        <p className="text-xs font-medium text-[#A1A1AA]">
                                            {metric.label}
                                        </p>
                                        <p className="mt-2 font-mono text-lg font-bold text-[#F4F4F5] tabular-nums">
                                            {metric.value}
                                        </p>
                                        <p className="mt-1 text-xs text-[#34D399]">
                                            {metric.note}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="overflow-x-auto rounded-2xl border border-[#2E2E37]">
                                <table className="w-full min-w-[420px] text-left text-sm">
                                    <thead className="bg-[#15151B] text-xs font-semibold text-[#A1A1AA] uppercase">
                                        <tr>
                                            <th className="px-4 py-3">Waktu</th>
                                            <th className="px-4 py-3">
                                                Produk
                                            </th>
                                            <th className="px-4 py-3">Kanal</th>
                                            <th className="px-4 py-3 text-right">
                                                Total
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#2E2E37]">
                                        {sales.map((sale) => (
                                            <tr
                                                key={`${sale.time}-${sale.product}`}
                                            >
                                                <td className="px-4 py-3 font-mono text-xs text-[#A1A1AA] tabular-nums">
                                                    {sale.time}
                                                </td>
                                                <td className="px-4 py-3 font-medium text-[#F4F4F5]">
                                                    {sale.product}
                                                </td>
                                                <td className="px-4 py-3 text-[#A1A1AA]">
                                                    {sale.channel}
                                                </td>
                                                <td className="px-4 py-3 text-right font-mono text-xs font-semibold text-[#F4F4F5] tabular-nums">
                                                    {sale.total}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-[#1E1B4B] p-5">
                            <div className="flex items-center gap-2">
                                <Bot className="h-5 w-5 text-[#A5B4FC]" />
                                <p className="font-display text-base font-bold text-[#F4F4F5]">
                                    Ringkasan AI Keuangan
                                </p>
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                                Margin Anda naik{' '}
                                <strong className="text-[#F4F4F5]">2,8%</strong>{' '}
                                dibanding bulan lalu. Matcha paling cepat habis,
                                jadi pertimbangkan restock hari ini.
                            </p>
                            <div className="mt-4 flex items-center gap-2 border-t border-[#4F46E5]/15 pt-4 text-xs font-medium text-[#A5B4FC]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
                                Diperbarui 2 menit lalu
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'agent' && (
                    <div
                        role="tabpanel"
                        id="panel-agent"
                        aria-labelledby="tab-agent"
                        className="p-4 sm:p-6"
                    >
                        <div className="rounded-2xl border border-[#2E2E37]">
                            <div className="flex items-center justify-between border-b border-[#2E2E37] px-5 py-3">
                                <div className="flex items-center gap-2">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E1B4B] text-[#A5B4FC]">
                                        <Bot className="h-4 w-4" />
                                    </span>
                                    <span className="text-sm font-semibold text-[#F4F4F5]">
                                        AI Konsultan Bisnis
                                    </span>
                                </div>
                                <span className="flex items-center gap-1.5 text-xs font-medium text-[#34D399]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
                                    Online 24/7
                                </span>
                            </div>

                            <div className="space-y-3 bg-[#15151B] p-4 sm:p-5">
                                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#4F46E5] px-4 py-3 text-sm leading-relaxed text-white">
                                    Saya punya modal Rp 15 juta. Usaha apa yang
                                    paling pas buat saya?
                                </div>
                                <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-[#2E2E37] bg-[#1B1B22] px-4 py-3 text-sm leading-relaxed text-[#A1A1AA]">
                                    Untuk modal{' '}
                                    <strong className="font-mono text-[#F4F4F5] tabular-nums">
                                        Rp 15.000.000
                                    </strong>
                                    , booth matcha &amp; kopi punya skor
                                    kecocokan{' '}
                                    <strong className="font-mono text-[#A5B4FC] tabular-nums">
                                        92%
                                    </strong>{' '}
                                    di area Anda. Estimasi balik modal{' '}
                                    <strong className="font-mono text-[#F4F4F5] tabular-nums">
                                        4,2 bulan
                                    </strong>
                                    . Mau saya susun rincian modalnya?
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            {[
                                {
                                    title: 'Rekomendasi Bisnis Cocok',
                                    description:
                                        'Ide usaha yang disesuaikan dengan modal, lokasi, dan minat Anda.',
                                },
                                {
                                    title: 'Analisis Keuangan, Penjualan & Pasar',
                                    description:
                                        'Baca tren penjualan dan arus kas sebelum mengambil keputusan.',
                                },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#2E2E37] p-4"
                                >
                                    <Sparkles className="h-5 w-5 text-[#A5B4FC]" />
                                    <p className="mt-3 font-display text-sm font-bold text-[#F4F4F5]">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <ActionButton className="mt-4" onClick={onAskAI}>
                            <Bot className="h-4 w-4" />
                            Tanya AI Agent Sekarang
                        </ActionButton>
                    </div>
                )}

                {activeTab === 'content' && (
                    <div
                        role="tabpanel"
                        id="panel-content"
                        aria-labelledby="tab-content"
                        className="grid gap-4 p-4 sm:p-6 md:grid-cols-2"
                    >
                        <div>
                            <img
                                src="/images/ai_content_sample.jpeg"
                                alt="Contoh foto produk kopi hasil generasi AI"
                                className="h-56 w-full rounded-2xl object-cover"
                            />
                            <p className="mt-2 flex items-center gap-2 text-xs text-[#A1A1AA]">
                                <ImageIcon className="h-3.5 w-3.5 text-[#A5B4FC]" />
                                Foto produk dibuat otomatis dari deskripsi
                                singkat
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#2E2E37] p-4">
                            <p className="text-xs font-semibold tracking-wide text-[#A1A1AA] uppercase">
                                Caption otomatis
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[#F4F4F5]">
                                “Sore yang lebih tenang dimulai dari segelas
                                matcha latte. Dibuat segar hari ini, kuat di
                                rasa, lembut di lidah. Mampir yuk! 🍵”
                            </p>
                            <div className="mt-4 space-y-2 border-t border-[#2E2E37] pt-4">
                                {channels.map((channel) => (
                                    <div
                                        key={channel.name}
                                        className="flex items-center justify-between gap-3 text-sm"
                                    >
                                        <span className="font-medium text-[#F4F4F5]">
                                            {channel.name}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-xs text-[#34D399]">
                                            <Check
                                                className="h-3.5 w-3.5"
                                                strokeWidth={3}
                                            />
                                            {channel.detail}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
