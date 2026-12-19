import {
    CheckCircle2,
    CreditCard,
    LockKeyhole,
    Mail,
    UserRound,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ActionButton, Logo } from '@/components/landing/shared';
import type { AuthMode, PackagePlan } from '@/components/landing/types';

type Props = {
    open: boolean;
    mode: AuthMode;
    plan?: PackagePlan;
    onClose: () => void;
    onModeChange: (mode: AuthMode) => void;
};

type DialogProps = Omit<Props, 'open'>;

const labels: Record<
    AuthMode,
    { title: string; description: string; submit: string }
> = {
    login: {
        title: 'Masuk ke BizFlow',
        description: 'Lanjut kelola bisnis Anda dari terakhir kali berhenti.',
        submit: 'Masuk',
    },
    register: {
        title: 'Mulai dari Langkah 1',
        description: 'Buat akun gratis, lalu pilih paket yang paling pas.',
        submit: 'Buat Akun',
    },
    checkout: {
        title: 'Selesaikan Pesanan',
        description:
            'Paket pilihan Anda siap diproses. Masuk untuk melanjutkan.',
        submit: 'Bayar Sekarang',
    },
};

export default function AuthModal({
    open,
    mode,
    plan,
    onClose,
    onModeChange,
}: Props) {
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
            className="fixed inset-0 z-100 flex items-center justify-center bg-[#0F0F14]/60 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <AuthDialog
                key={`${mode}-${plan?.id ?? ''}`}
                mode={mode}
                plan={plan}
                onClose={onClose}
                onModeChange={onModeChange}
            />
        </div>
    );
}

function AuthDialog({ mode, plan, onClose, onModeChange }: DialogProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitted(true);
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            className="w-full max-w-md rounded-2xl border border-[#2E2E37] bg-[#1B1B22] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
        >
            <div className="mb-6 flex items-center justify-between">
                <Logo />
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#2E2E37] text-[#A1A1AA] transition-colors hover:bg-[#23232C]"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>

            {plan && (
                <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#2E2E37] bg-[#1E1B4B] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B1B22] text-[#A5B4FC]">
                        <CreditCard className="h-5 w-5" />
                    </span>
                    <div>
                        <p className="text-xs font-semibold tracking-wide text-[#A5B4FC] uppercase">
                            Paket terpilih
                        </p>
                        <p className="font-display text-base font-bold text-[#F4F4F5]">
                            {plan.name}
                            <span className="ml-2 font-mono text-sm text-[#A1A1AA] tabular-nums">
                                Rp {plan.price.toLocaleString('id-ID')}/bln
                            </span>
                        </p>
                    </div>
                </div>
            )}

            {submitted ? (
                <div className="py-6 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#34D399]" />
                    <h2
                        id="auth-modal-title"
                        className="mt-4 font-display text-xl font-bold"
                    >
                        {mode === 'checkout' ? 'Pesanan dicatat' : 'Berhasil'}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {mode === 'checkout'
                            ? `Paket ${plan?.name ?? 'pilihan Anda'} siap dilanjutkan. Tim kami akan menghubungi Anda.`
                            : 'Akun Anda siap digunakan. Selamat memulai perjalanan di BizFlow.'}
                    </p>
                    <ActionButton className="mt-6 w-full" onClick={onClose}>
                        Tutup
                    </ActionButton>
                </div>
            ) : (
                <>
                    <h2
                        id="auth-modal-title"
                        className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5]"
                    >
                        {labels[mode].title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {labels[mode].description}
                    </p>

                    <form className="mt-6 space-y-4" onSubmit={submit}>
                        {mode === 'register' && (
                            <label className="block">
                                <span className="mb-1.5 block text-sm font-medium text-[#F4F4F5]">
                                    Nama usaha
                                </span>
                                <span className="relative block">
                                    <UserRound className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(event) =>
                                            setName(event.target.value)
                                        }
                                        placeholder="Nama toko atau usaha"
                                        className="w-full rounded-xl border border-[#2E2E37] bg-[#1B1B22] py-3 pr-4 pl-10 text-sm transition-colors outline-none placeholder:text-[#A1A1AA]/60 focus:border-[#4F46E5]"
                                    />
                                </span>
                            </label>
                        )}

                        <label className="block">
                            <span className="mb-1.5 block text-sm font-medium text-[#F4F4F5]">
                                Email
                            </span>
                            <span className="relative block">
                                <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
                                <input
                                    type="email"
                                    required
                                    autoFocus
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    placeholder="nama@email.com"
                                    className="w-full rounded-xl border border-[#2E2E37] bg-[#1B1B22] py-3 pr-4 pl-10 text-sm transition-colors outline-none placeholder:text-[#A1A1AA]/60 focus:border-[#4F46E5]"
                                />
                            </span>
                        </label>

                        <label className="block">
                            <span className="mb-1.5 block text-sm font-medium text-[#F4F4F5]">
                                Kata sandi
                            </span>
                            <span className="relative block">
                                <LockKeyhole className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
                                <input
                                    type="password"
                                    required
                                    minLength={8}
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    placeholder="Minimal 8 karakter"
                                    className="w-full rounded-xl border border-[#2E2E37] bg-[#1B1B22] py-3 pr-4 pl-10 text-sm transition-colors outline-none placeholder:text-[#A1A1AA]/60 focus:border-[#4F46E5]"
                                />
                            </span>
                        </label>

                        <ActionButton type="submit" className="w-full">
                            {labels[mode].submit}
                        </ActionButton>
                    </form>

                    {mode !== 'checkout' && (
                        <p className="mt-5 text-center text-sm text-[#A1A1AA]">
                            {mode === 'login'
                                ? 'Belum punya akun? '
                                : 'Sudah punya akun? '}
                            <button
                                type="button"
                                onClick={() =>
                                    onModeChange(
                                        mode === 'login' ? 'register' : 'login',
                                    )
                                }
                                className="cursor-pointer font-semibold text-[#A5B4FC] hover:text-[#4338CA]"
                            >
                                {mode === 'login' ? 'Daftar sekarang' : 'Masuk'}
                            </button>
                        </p>
                    )}
                </>
            )}
        </div>
    );
}
