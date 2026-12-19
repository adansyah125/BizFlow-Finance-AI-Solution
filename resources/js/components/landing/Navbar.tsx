import {
    BarChart3,
    Bot,
    Boxes,
    Calculator,
    CalendarDays,
    Camera,
    ChevronDown,
    FileText,
    Hash,
    LayoutDashboard,
    Lightbulb,
    Megaphone,
    Menu,
    MessageCircle,
    Palette,
    PenLine,
    Send,
    ShoppingCart,
    Sparkles,
    Tags,
    TrendingUp,
    Truck,
    UserRound,
    Users,
    Wallet,
    X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ActionButton } from '@/components/landing/shared';
import type {
    Navigate,
    OpenAuth,
    RegionCode,
} from '@/components/landing/types';
import { cn } from '@/lib/utils';

type Props = {
    onOpenAuth: OpenAuth;
    onAskAI: () => void;
    onNavigate: Navigate;
};

type MenuItem = {
    title: string;
    description: string;
    icon: LucideIcon;
};

type MenuRecommendation = {
    badge: string;
    icon: LucideIcon;
    title: string;
    description: string;
    image: string;
    cta: string;
};

type NavMenu = {
    label: string;
    icon: LucideIcon;
    items: MenuItem[];
    recommendation: MenuRecommendation;
};

const navMenus: NavMenu[] = [
    {
        label: 'Fitur Bisnis',
        icon: LayoutDashboard,
        items: [
            {
                title: 'Penjualan & Kasir',
                description: 'Catat transaksi harian dengan cepat.',
                icon: ShoppingCart,
            },
            {
                title: 'Produk & Stok',
                description: 'Pantau stok tanpa hitung manual.',
                icon: Boxes,
            },
            {
                title: 'Keuangan & Laporan',
                description: 'Arus kas dan laporan siap dibaca.',
                icon: Wallet,
            },
            {
                title: 'Pelanggan & CRM',
                description: 'Simpan riwayat pelanggan dan belanjanya.',
                icon: Users,
            },
            {
                title: 'Pembelian & Pemasok',
                description: 'Catat pembelian stok dari pemasok.',
                icon: Truck,
            },
            {
                title: 'Laporan Pajak & Ekspor',
                description: 'Unduh laporan rapi untuk pajak dan arsip.',
                icon: FileText,
            },
        ],
        recommendation: {
            badge: 'Rekomendasi',
            icon: BarChart3,
            title: 'Dashboard Bisnis Terpadu',
            description:
                'Penjualan, stok, dan laporan terlihat dalam satu layar yang rapi.',
            image: '/images/hero_bizflow_studio.jpeg',
            cta: 'Lihat pratinjau modul',
        },
    },
    {
        label: 'AI Agent',
        icon: Bot,
        items: [
            {
                title: 'Rekomendasi Bisnis Cocok',
                description: 'Ide usaha yang sesuai modal Anda.',
                icon: Lightbulb,
            },
            {
                title: 'Analisis Keuangan & Pasar',
                description: 'Baca peluang sebelum mengambil keputusan.',
                icon: TrendingUp,
            },
            {
                title: 'AI Chat 24/7',
                description: 'Tanya kapan saja, dapat jawaban langsung.',
                icon: MessageCircle,
            },
            {
                title: 'Simulasi Arus Kas',
                description: 'Coba skenario harga dan biaya sebelum eksekusi.',
                icon: Calculator,
            },
            {
                title: 'Riset Tren & Kompetitor',
                description: 'Lihat peluang pasar dan langkah pesaing.',
                icon: Megaphone,
            },
            {
                title: 'Rencana Bisnis Instan',
                description: 'Susun rencana usaha siap pakai dalam menit.',
                icon: FileText,
            },
        ],
        recommendation: {
            badge: 'Paling dicari',
            icon: Bot,
            title: 'Konsultan Bisnis AI 24/7',
            description:
                'Tanya modal, pasar, dan strategi—jawaban langsung siap dipakai.',
            image: '/images/cover_umkm.jpeg',
            cta: 'Tanya AI sekarang',
        },
    },
    {
        label: 'AI Konten & Sosmed',
        icon: Sparkles,
        items: [
            {
                title: 'Foto & Video Generatif AI',
                description: 'Visual produk tanpa sesi foto mahal.',
                icon: Camera,
            },
            {
                title: 'Ide Konten & Caption',
                description: 'Caption yang terdengar seperti Anda sendiri.',
                icon: PenLine,
            },
            {
                title: 'Auto-Post 4 Sosmed',
                description: 'IG, TikTok, YouTube, dan Facebook.',
                icon: Send,
            },
            {
                title: 'Kalender & Jadwal Konten',
                description: 'Atur rencana unggahan mingguan tanpa ribet.',
                icon: CalendarDays,
            },
            {
                title: 'Desain Feed Konsisten',
                description: 'Jaga tampilan visual merek tetap seragam.',
                icon: Palette,
            },
            {
                title: 'Riset Hashtag & Tren',
                description: 'Temukan tagar dan topik yang sedang naik.',
                icon: Hash,
            },
        ],
        recommendation: {
            badge: 'Baru',
            icon: Sparkles,
            title: 'Konten AI Siap Post',
            description:
                'Foto produk, video pendek, dan caption otomatis ke empat sosmed.',
            image: '/images/ai_content_sample.jpeg',
            cta: 'Lihat hasil konten',
        },
    },
];

const regions: { code: RegionCode; currency: string; label: string }[] = [
    { code: 'ID', currency: 'IDR', label: 'Indonesia' },
    { code: 'SG', currency: 'SGD', label: 'Singapura' },
    { code: 'EN', currency: 'USD', label: 'English' },
];

function Flag({ code }: { code: RegionCode }) {
    if (code === 'ID') {
        return (
            <svg
                viewBox="0 0 24 16"
                aria-hidden="true"
                className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-[#111115]/10"
            >
                <rect width="24" height="8" fill="#DC2626" />
                <rect y="8" width="24" height="8" fill="#FFFFFF" />
            </svg>
        );
    }

    if (code === 'SG') {
        return (
            <svg
                viewBox="0 0 24 16"
                aria-hidden="true"
                className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-[#111115]/10"
            >
                <rect width="24" height="8" fill="#DC2626" />
                <rect y="8" width="24" height="8" fill="#FFFFFF" />
                <circle cx="6.5" cy="4" r="3" fill="#FFFFFF" />
                <circle cx="7.7" cy="4" r="2.5" fill="#DC2626" />
                <circle cx="9.6" cy="2.5" r="0.55" fill="#FFFFFF" />
                <circle cx="10.4" cy="4" r="0.55" fill="#FFFFFF" />
                <circle cx="9.6" cy="5.5" r="0.55" fill="#FFFFFF" />
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 24 16"
            aria-hidden="true"
            className="h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-[#111115]/10"
        >
            <rect width="24" height="16" fill="#FFFFFF" />
            <rect width="24" height="1.85" y="0" fill="#DC2626" />
            <rect width="24" height="1.85" y="3.7" fill="#DC2626" />
            <rect width="24" height="1.85" y="7.4" fill="#DC2626" />
            <rect width="24" height="1.85" y="11.1" fill="#DC2626" />
            <rect width="24" height="1.85" y="14.15" fill="#DC2626" />
            <rect width="10" height="8.6" fill="#1D4ED8" />
            <circle cx="2.5" cy="2.3" r="0.6" fill="#FFFFFF" />
            <circle cx="5" cy="2.3" r="0.6" fill="#FFFFFF" />
            <circle cx="7.5" cy="2.3" r="0.6" fill="#FFFFFF" />
            <circle cx="3.8" cy="4.2" r="0.6" fill="#FFFFFF" />
            <circle cx="6.3" cy="4.2" r="0.6" fill="#FFFFFF" />
            <circle cx="2.5" cy="6.1" r="0.6" fill="#FFFFFF" />
            <circle cx="5" cy="6.1" r="0.6" fill="#FFFFFF" />
            <circle cx="7.5" cy="6.1" r="0.6" fill="#FFFFFF" />
        </svg>
    );
}

export default function Navbar({ onOpenAuth, onAskAI, onNavigate }: Props) {
    const [openMenu, setOpenMenu] = useState<number | null>(null);
    const [regionOpen, setRegionOpen] = useState(false);
    const [region, setRegion] = useState<RegionCode>('ID');
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [keyboardFocus, setKeyboardFocus] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const regionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const updateScrolled = () => setScrolled(window.scrollY > 24);

        updateScrolled();
        window.addEventListener('scroll', updateScrolled, { passive: true });

        return () => window.removeEventListener('scroll', updateScrolled);
    }, []);

    useEffect(() => {
        const closeOnOutside = (event: PointerEvent) => {
            if (
                navRef.current &&
                !navRef.current.contains(event.target as Node)
            ) {
                setOpenMenu(null);
            }

            if (
                regionRef.current &&
                !regionRef.current.contains(event.target as Node)
            ) {
                setRegionOpen(false);
            }
        };

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpenMenu(null);
                setRegionOpen(false);
                setDrawerOpen(false);
            }
        };

        document.addEventListener('pointerdown', closeOnOutside);
        window.addEventListener('keydown', closeOnEscape);

        return () => {
            document.removeEventListener('pointerdown', closeOnOutside);
            window.removeEventListener('keydown', closeOnEscape);
        };
    }, []);

    const selectedRegion =
        regions.find((item) => item.code === region) ?? regions[0];

    const expanded =
        !scrolled ||
        hovered ||
        keyboardFocus ||
        openMenu !== null ||
        regionOpen ||
        drawerOpen;
    const compact = !expanded;

    const activeMenu = openMenu !== null ? navMenus[openMenu] : null;
    const RecoIcon = activeMenu?.recommendation.icon;

    const navigateItem = (index: number) => {
        setOpenMenu(null);
        onNavigate(
            index === 1 ? 'pratinjau' : index === 2 ? 'konten' : 'manajemen',
        );
    };

    const navigateRecommendation = (index: number) => {
        setOpenMenu(null);

        if (index === 1) {
            onAskAI();

            return;
        }

        onNavigate(index === 2 ? 'konten' : 'manajemen');
    };

    const labelMotion = (compactState: boolean, maxWidth: string) =>
        cn(
            'overflow-hidden whitespace-nowrap transition-all duration-300 ease-out',
            compactState ? 'max-w-0 opacity-0' : cn(maxWidth, 'opacity-100'),
        );

    return (
        <>
            <header className="pointer-events-none fixed inset-x-0 top-2 z-50 flex justify-center px-3 sm:top-3 sm:px-4">
                <nav
                    ref={navRef}
                    aria-label="Navigasi utama"
                    onPointerEnter={() => setHovered(true)}
                    onPointerLeave={() => {
                        setHovered(false);
                        setOpenMenu(null);
                    }}
                    onFocusCapture={(event) => {
                        if (
                            event.target instanceof HTMLElement &&
                            event.target.matches(':focus-visible')
                        ) {
                            setKeyboardFocus(true);
                        }
                    }}
                    onBlurCapture={(event) => {
                        if (
                            !event.currentTarget.contains(
                                event.relatedTarget as Node,
                            )
                        ) {
                            setKeyboardFocus(false);
                        }
                    }}
                    className={cn(
                        'pointer-events-auto relative flex items-center rounded-full border border-white/70 bg-white/70 shadow-[0_12px_40px_-18px_rgba(17,17,21,0.28)] ring-1 ring-white/50 backdrop-blur-xl transition-[height,padding,gap,background-color] duration-300 ease-out supports-[backdrop-filter]:bg-white/60',
                        compact
                            ? 'h-11 gap-1 px-2'
                            : 'h-14 gap-2 px-2.5 sm:gap-3 sm:px-3',
                    )}
                >
                    <a
                        href="#beranda"
                        aria-label="BizFlow, ke beranda"
                        className="flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                    >
                        <img
                            src="/images/logo.png"
                            alt="BizFlow"
                            className="h-9 w-9 rounded-lg object-cover"
                        />
                        <span
                            className={cn(
                                labelMotion(compact, 'max-w-28'),
                                'font-display font-bold tracking-tight text-[#111115]',
                                !compact && 'sm:ml-2',
                                'hidden sm:block',
                            )}
                        >
                            BizFlow
                        </span>
                    </a>

                    <div
                        className={cn(
                            'hidden items-center lg:flex',
                            compact ? 'gap-0.5' : 'gap-1',
                        )}
                    >
                        {navMenus.map((menu, index) => {
                            const Icon = menu.icon;
                            const isActive = openMenu === index;

                            return (
                                <button
                                    key={menu.label}
                                    type="button"
                                    aria-label={menu.label}
                                    aria-expanded={isActive}
                                    aria-controls={`nav-menu-${index}`}
                                    onPointerEnter={() => setOpenMenu(index)}
                                    onFocus={() => setOpenMenu(index)}
                                    onClick={() => setOpenMenu(index)}
                                    className={cn(
                                        'flex h-9 cursor-pointer items-center rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]',
                                        compact
                                            ? 'gap-0 px-2.5'
                                            : 'gap-1.5 px-3',
                                        isActive
                                            ? 'bg-[#EEF2FF] text-[#4F46E5]'
                                            : 'text-[#52525B] hover:bg-[#EEF2FF] hover:text-[#4F46E5]',
                                    )}
                                >
                                    <Icon className="h-4 w-4 shrink-0" />
                                    <span
                                        className={labelMotion(
                                            compact,
                                            'max-w-44',
                                        )}
                                    >
                                        {menu.label}
                                    </span>
                                    <ChevronDown
                                        className={cn(
                                            'h-3.5 w-3.5 shrink-0 transition-transform',
                                            isActive && 'rotate-180',
                                            compact && 'hidden',
                                        )}
                                    />
                                </button>
                            );
                        })}

                        <a
                            href="#harga"
                            aria-label="Paket & Harga"
                            className={cn(
                                'flex h-9 cursor-pointer items-center rounded-full text-sm font-medium text-[#52525B] transition-all duration-200 hover:bg-[#EEF2FF] hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]',
                                compact ? 'gap-0 px-2.5' : 'gap-1.5 px-3',
                            )}
                        >
                            <Tags className="h-4 w-4 shrink-0" />
                            <span className={labelMotion(compact, 'max-w-28')}>
                                Paket &amp; Harga
                            </span>
                        </a>
                    </div>

                    {activeMenu && openMenu !== null && (
                        <div className="absolute top-full left-1/2 z-50 hidden w-[min(1040px,calc(100vw-2rem))] -translate-x-1/2 pt-3 lg:block">
                            <div
                                id={`nav-menu-${openMenu}`}
                                role="region"
                                aria-label={activeMenu.label}
                                className="animate-in rounded-2xl border border-white/70 bg-white/90 p-5 shadow-[0_24px_70px_-30px_rgba(17,17,21,0.35)] backdrop-blur-2xl duration-200 ease-out fade-in-0 slide-in-from-top-2"
                            >
                                <div className="grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
                                    <div>
                                        <p className="px-2 text-[11px] font-semibold tracking-wider text-[#71717A] uppercase">
                                            {activeMenu.label}
                                        </p>
                                        <div className="mt-3 grid gap-1 sm:grid-cols-2">
                                            {activeMenu.items.map((item) => {
                                                const ItemIcon = item.icon;

                                                return (
                                                    <button
                                                        key={item.title}
                                                        type="button"
                                                        onClick={() =>
                                                            navigateItem(
                                                                openMenu,
                                                            )
                                                        }
                                                        className="flex w-full cursor-pointer items-start gap-3 rounded-xl px-2 py-2.5 text-left transition-colors duration-200 hover:bg-[#EEF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                                                    >
                                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
                                                            <ItemIcon className="h-5 w-5" />
                                                        </span>
                                                        <span>
                                                            <span className="block text-sm font-semibold text-[#111115]">
                                                                {item.title}
                                                            </span>
                                                            <span className="mt-0.5 block text-xs leading-relaxed text-[#52525B]">
                                                                {
                                                                    item.description
                                                                }
                                                            </span>
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigateRecommendation(openMenu)
                                        }
                                        className="group cursor-pointer self-start overflow-hidden rounded-2xl bg-[#F8F8FA] p-3 text-left transition-colors duration-200 hover:bg-[#EEF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                                    >
                                        <img
                                            src={
                                                activeMenu.recommendation.image
                                            }
                                            alt={
                                                activeMenu.recommendation.title
                                            }
                                            className="h-36 w-full rounded-xl object-cover object-center"
                                        />
                                        <div className="mt-3 px-1">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4F46E5]">
                                                {RecoIcon && (
                                                    <RecoIcon className="h-3.5 w-3.5" />
                                                )}
                                                {
                                                    activeMenu.recommendation
                                                        .badge
                                                }
                                            </span>
                                            <p className="mt-2 font-display text-sm font-bold text-[#111115]">
                                                {
                                                    activeMenu.recommendation
                                                        .title
                                                }
                                            </p>
                                            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                                                {
                                                    activeMenu.recommendation
                                                        .description
                                                }
                                            </p>
                                            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5]">
                                                {activeMenu.recommendation.cta}
                                                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                                                    →
                                                </span>
                                            </span>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    <div
                        className={cn(
                            'flex items-center',
                            compact ? 'gap-1' : 'gap-2',
                        )}
                    >
                        <button
                            type="button"
                            aria-label="Tanya AI"
                            onClick={onAskAI}
                            className={cn(
                                'hidden h-9 cursor-pointer items-center rounded-full bg-[#4F46E5] text-sm font-semibold text-white transition-all duration-200 hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] sm:flex',
                                compact
                                    ? 'w-9 justify-center gap-0 p-0'
                                    : 'gap-2 px-3.5',
                            )}
                        >
                            <Bot className="h-4 w-4 shrink-0" />
                            <span className={labelMotion(compact, 'max-w-24')}>
                                Tanya AI
                            </span>
                        </button>

                        <div
                            ref={regionRef}
                            className="relative hidden sm:block"
                        >
                            <button
                                type="button"
                                aria-expanded={regionOpen}
                                aria-controls="region-menu"
                                aria-label={`Pilihan region: ${selectedRegion.code}, ${selectedRegion.currency}`}
                                onClick={() => setRegionOpen(!regionOpen)}
                                className={cn(
                                    'flex h-9 cursor-pointer items-center rounded-full border border-[#E4E4E7] bg-white/70 text-sm font-medium text-[#111115] transition-all duration-200 hover:border-[#4F46E5] hover:bg-[#EEF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]',
                                    compact
                                        ? 'w-9 justify-center gap-0 p-0'
                                        : 'gap-1.5 px-3',
                                )}
                            >
                                <Flag code={selectedRegion.code} />
                                <span
                                    className={cn(
                                        labelMotion(compact, 'max-w-32'),
                                        'font-mono tabular-nums',
                                    )}
                                >
                                    {selectedRegion.code} ·{' '}
                                    {selectedRegion.currency}
                                </span>
                                <ChevronDown
                                    className={cn(
                                        'h-3.5 w-3.5 shrink-0 text-[#52525B] transition-transform',
                                        regionOpen && 'rotate-180',
                                        compact && 'hidden',
                                    )}
                                />
                            </button>

                            {regionOpen && (
                                <div
                                    id="region-menu"
                                    role="listbox"
                                    aria-label="Pilihan region"
                                    className="absolute top-full right-0 mt-3 w-60 rounded-2xl border border-white/70 bg-white/90 p-2 shadow-[0_24px_60px_-28px_rgba(17,17,21,0.3)] backdrop-blur-xl"
                                >
                                    {regions.map((item) => (
                                        <button
                                            key={item.code}
                                            type="button"
                                            role="option"
                                            aria-selected={region === item.code}
                                            onClick={() => {
                                                setRegion(item.code);
                                                setRegionOpen(false);
                                            }}
                                            className={cn(
                                                'flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-[#EEF2FF]',
                                                region === item.code
                                                    ? 'bg-[#EEF2FF] text-[#4F46E5]'
                                                    : 'text-[#111115]',
                                            )}
                                        >
                                            <span className="flex items-center gap-2">
                                                <Flag code={item.code} />
                                                <span>
                                                    <span className="block text-sm font-semibold">
                                                        {item.label}
                                                    </span>
                                                    <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                                                        {item.code} ·{' '}
                                                        {item.currency}
                                                    </span>
                                                </span>
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            aria-label="Buka halaman masuk"
                            onClick={() => onOpenAuth('login')}
                            className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#111115] text-white transition-colors hover:bg-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] sm:flex"
                        >
                            <UserRound className="h-4 w-4" />
                        </button>

                        <button
                            type="button"
                            aria-label="Buka menu navigasi"
                            aria-expanded={drawerOpen}
                            onClick={() => {
                                setOpenMenu(null);
                                setRegionOpen(false);
                                setDrawerOpen(true);
                            }}
                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-white/70 text-[#111115] transition-colors hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] lg:hidden"
                        >
                            <Menu className="h-4 w-4" />
                        </button>
                    </div>
                </nav>
            </header>

            {drawerOpen && (
                <div
                    className="fixed inset-0 z-100 lg:hidden"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu navigasi"
                >
                    <button
                        type="button"
                        aria-label="Tutup menu navigasi"
                        className="absolute inset-0 cursor-pointer bg-[#111115]/30 backdrop-blur-sm"
                        onClick={() => setDrawerOpen(false)}
                    />
                    <div className="absolute top-0 right-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-[#E4E4E7] bg-white p-5 shadow-2xl">
                        <div className="mb-6 flex items-center justify-between">
                            <span className="inline-flex items-center gap-2.5">
                                <img
                                    src="/images/logo.png"
                                    alt="BizFlow"
                                    className="h-10 w-10 rounded-lg object-cover"
                                />
                                <span className="font-display text-lg font-bold tracking-tight text-[#111115]">
                                    BizFlow
                                </span>
                            </span>
                            <button
                                type="button"
                                aria-label="Tutup menu"
                                onClick={() => setDrawerOpen(false)}
                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] text-[#111115] transition-colors hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            {navMenus.map((menu, index) => {
                                const MenuIcon = menu.icon;

                                return (
                                    <div key={menu.label}>
                                        <p className="mb-2 flex items-center gap-2 px-2 text-xs font-bold tracking-wider text-[#4F46E5] uppercase">
                                            <MenuIcon className="h-3.5 w-3.5" />
                                            {menu.label}
                                        </p>
                                        {menu.items.map((item) => {
                                            const ItemIcon = item.icon;

                                            return (
                                                <button
                                                    key={item.title}
                                                    type="button"
                                                    onClick={() => {
                                                        setDrawerOpen(false);
                                                        navigateItem(index);
                                                    }}
                                                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 text-left text-sm font-medium text-[#111115] transition-colors hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                                                >
                                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
                                                        <ItemIcon className="h-4 w-4" />
                                                    </span>
                                                    {item.title}
                                                </button>
                                            );
                                        })}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-6 space-y-3 border-t border-[#E4E4E7] pt-6">
                            <a
                                href="#harga"
                                onClick={() => setDrawerOpen(false)}
                                className="block rounded-xl px-2 py-2 text-sm font-semibold text-[#111115] transition-colors hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                            >
                                Paket &amp; Harga
                            </a>
                            <div className="flex gap-2">
                                {regions.map((item) => (
                                    <button
                                        key={item.code}
                                        type="button"
                                        aria-pressed={region === item.code}
                                        onClick={() => setRegion(item.code)}
                                        className={cn(
                                            'flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs transition-colors',
                                            region === item.code
                                                ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                                                : 'border-[#E4E4E7] text-[#52525B] hover:border-[#4F46E5] hover:text-[#4F46E5]',
                                        )}
                                    >
                                        <Flag code={item.code} />
                                        <span className="font-mono font-semibold tabular-nums">
                                            {item.code}
                                        </span>
                                    </button>
                                ))}
                            </div>
                            <ActionButton
                                className="w-full"
                                onClick={() => {
                                    setDrawerOpen(false);
                                    onOpenAuth('register');
                                }}
                            >
                                Mulai Gratis
                            </ActionButton>
                            <ActionButton
                                tone="light"
                                className="w-full border border-[#E4E4E7] text-[#111115]"
                                onClick={() => {
                                    setDrawerOpen(false);
                                    onAskAI();
                                }}
                            >
                                <Bot className="h-4 w-4" />
                                Tanya AI
                            </ActionButton>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
