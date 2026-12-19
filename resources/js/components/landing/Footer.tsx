import type { Navigate } from '@/components/landing/types';

type Props = {
    onNavigate: Navigate;
};

type NavGroup = {
    label: string;
    links: { label: string; target: string }[];
};

const navGroups: NavGroup[] = [
    {
        label: 'Fitur Bisnis',
        links: [
            { label: 'Penjualan & Kasir', target: 'manajemen' },
            { label: 'Produk & Stok', target: 'manajemen' },
            { label: 'Keuangan & Laporan', target: 'manajemen' },
        ],
    },
    {
        label: 'AI Agent',
        links: [
            { label: 'Rekomendasi Bisnis Cocok', target: 'pratinjau' },
            { label: 'Analisis Keuangan & Pasar', target: 'pratinjau' },
            { label: 'AI Chat 24/7', target: 'pratinjau' },
        ],
    },
    {
        label: 'AI Konten & Sosmed',
        links: [
            { label: 'Foto & Video Generatif AI', target: 'konten' },
            { label: 'Ide Konten & Caption', target: 'konten' },
            { label: 'Auto-Post 4 Sosmed', target: 'konten' },
        ],
    },
    {
        label: 'Paket & Harga',
        links: [
            { label: 'Paket & Harga', target: 'harga' },
            { label: 'Peta Perjalanan', target: 'cara-kerja' },
            { label: 'Tanya Jawab', target: 'faq' },
        ],
    },
    {
        label: 'Perusahaan',
        links: [
            { label: 'Tentang BizFlow', target: 'faq' },
            { label: 'Teknologi Kami', target: 'pratinjau' },
            { label: 'Prinsip BizFlow', target: 'manajemen' },
        ],
    },
];

const socials = [
    {
        label: 'TikTok',
        href: 'https://www.tiktok.com',
        icon: '/icons/tiktok-light.svg',
    },
    {
        label: 'Instagram',
        href: 'https://www.instagram.com',
        icon: '/icons/instagram.svg',
    },
    {
        label: 'WhatsApp',
        href: 'https://web.whatsapp.com',
        icon: '/icons/whatsapp.svg',
    },
    {
        label: 'Telegram',
        href: 'https://web.telegram.org',
        icon: '/icons/telegram.svg',
    },
];

function VisaMark() {
    return (
        <svg
            role="img"
            aria-label="Visa"
            viewBox="0 0 64 24"
            className="h-4 w-auto"
        >
            <text
                x="32"
                y="18"
                textAnchor="middle"
                fontFamily="DM Sans, sans-serif"
                fontSize="18"
                fontStyle="italic"
                fontWeight="700"
                fill="#1A1F71"
                letterSpacing="1"
            >
                VISA
            </text>
        </svg>
    );
}

function MastercardMark() {
    return (
        <svg
            role="img"
            aria-label="Mastercard"
            viewBox="0 0 64 24"
            className="h-4 w-auto"
        >
            <circle cx="24" cy="12" r="9" fill="#EB001B" />
            <circle cx="38" cy="12" r="9" fill="#F79E1B" fillOpacity="0.9" />
            <rect
                x="0"
                y="0"
                width="64"
                height="24"
                fill="none"
                stroke="none"
            />
        </svg>
    );
}

export default function Footer({ onNavigate }: Props) {
    return (
        <footer
            className="bg-[#fcfcfc] font-sans"
            style={{
                fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif",
            }}
        >
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                <nav
                    aria-label="Navigasi footer"
                    className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5"
                >
                    {navGroups.map((group) => (
                        <div key={group.label}>
                            <p className="font-sans text-sm font-semibold text-[#111115]">
                                {group.label}
                            </p>
                            <ul className="mt-4 space-y-2.5">
                                {group.links.map((link) => (
                                    <li key={link.label}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onNavigate(link.target)
                                            }
                                            className="cursor-pointer text-left font-sans text-sm leading-[1.5] text-[#52525B] transition-colors duration-200 hover:text-[#4F46E5]"
                                        >
                                            {link.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                <div className="mt-12 flex flex-col gap-8 pt-10 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <button
                            type="button"
                            aria-label="BizFlow, ke beranda"
                            onClick={() => onNavigate('beranda')}
                            className="inline-flex cursor-pointer items-center gap-2.5"
                        >
                            <img
                                src="/images/logo.png"
                                alt="BizFlow"
                                className="h-10 w-10 rounded-md object-contain"
                            />
                            <span className="font-sans text-lg font-bold tracking-tight text-[#111115]">
                                BizFlow
                            </span>
                        </button>

                        <div
                            aria-label="Metode pembayaran"
                            className="mt-5 flex flex-wrap items-center gap-2"
                        >
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <VisaMark />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <MastercardMark />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <img
                                    src="/icons/paypal.svg"
                                    alt="PayPal"
                                    className="h-4 w-auto"
                                />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <img
                                    src="/icons/bri.svg"
                                    alt="BRI"
                                    className="h-4 w-auto"
                                />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <img
                                    src="/icons/bca.svg"
                                    alt="BCA"
                                    className="h-4 w-auto"
                                />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <img
                                    src="/icons/mandiri.svg"
                                    alt="Mandiri"
                                    className="h-4 w-auto"
                                />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <img
                                    src="/icons/shopeepay.svg"
                                    alt="ShopeePay"
                                    className="h-4 w-auto"
                                />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <img
                                    src="/icons/dana.svg"
                                    alt="DANA"
                                    className="h-4 w-auto"
                                />
                            </span>
                            <span className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3 shadow-[0_1px_2px_rgba(17,17,21,0.04)]">
                                <img
                                    src="/icons/qris.svg"
                                    alt="QRIS"
                                    className="h-4 w-auto"
                                />
                            </span>
                        </div>
                    </div>

                    <div>
                        <p className="mb-3 text-center font-sans text-sm font-semibold text-[#111115]">
                            Sosial Media
                        </p>
                        <div className="flex items-center gap-2.5">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.label}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E4E7] bg-white transition-colors duration-200 hover:bg-[#EEF2FF]"
                                >
                                    <img
                                        src={social.icon}
                                        alt={social.label}
                                        className="h-5 w-5 object-contain"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-[#52525B] sm:px-6 lg:px-8">
                <nav
                    aria-label="Tautan legal"
                    className="flex flex-wrap gap-x-5 gap-y-2"
                >
                    {[
                        'Ketentuan Permintaan NPRD',
                        'Kebijakan Privasi',
                        'Kebijakan Pengembalian Uang',
                        'Ketentuan Penggunaan',
                    ].map((label) => (
                        <a
                            key={label}
                            href="#"
                            onClick={(event) => event.preventDefault()}
                            className="cursor-pointer font-sans text-xs text-[#52525B] transition-colors duration-200 hover:text-[#4F46E5]"
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <p className="mt-3 font-sans text-xs text-[#8A8A94]">
                    @BizFlow · Harga Belum Termasuk PPN.
                </p>
            </div>
        </footer>
    );
}
