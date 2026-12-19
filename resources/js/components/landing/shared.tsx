import { Check } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ActionButtonProps = ComponentProps<'button'> & {
    tone?: 'indigo' | 'dark' | 'outline' | 'light';
};

const tones: Record<NonNullable<ActionButtonProps['tone']>, string> = {
    indigo: 'bg-[#4F46E5] text-white hover:bg-[#4338CA]',
    dark: 'bg-[#2A2A33] text-[#F4F4F5] hover:bg-[#3A3A46]',
    outline:
        'border border-[#2E2E37] bg-[#1B1B22] text-[#F4F4F5] hover:border-[#4F46E5] hover:text-[#A5B4FC]',
    light: 'bg-white text-[#111115] hover:bg-[#EEF2FF]',
};

export function ActionButton({
    tone = 'indigo',
    className,
    children,
    ...props
}: ActionButtonProps) {
    return (
        <button
            className={cn(
                'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5B4FC] disabled:cursor-not-allowed disabled:opacity-60',
                tones[tone],
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
}

export function Logo({ light = false }: { light?: boolean }) {
    return (
        <span className="inline-flex items-center gap-2.5">
            <img src="/images/logo_putih.png" alt="BizFlow" className="flex h-10 w-10 items-center justify-center rounded-md  font-display text-xl font-bold text-white">
                
            </img>
            <span
                className={cn(
                    'font-display text-lg font-bold tracking-tight',
                    light ? 'text-white' : 'text-[#F4F4F5]',
                )}
            >
                BizFlow
            </span>
        </span>
    );
}

export function Eyebrow({ children }: { children: ReactNode }) {
    return (
        <span className="inline-flex items-center rounded-full bg-[#1E1B4B] px-3 py-1 text-xs font-semibold tracking-wide text-[#A5B4FC]">
            {children}
        </span>
    );
}

export function CheckList({
    items,
    light = false,
}: {
    items: ReactNode[];
    light?: boolean;
}) {
    return (
        <ul className="space-y-3">
            {items.map((item, index) => (
                <li
                    key={index}
                    className={cn(
                        'flex items-start gap-3 text-sm leading-relaxed',
                        light ? 'text-white/80' : 'text-[#C4C4CC]',
                    )}
                >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E1B4B]">
                        <Check
                            className="h-3 w-3 text-[#A5B4FC]"
                            strokeWidth={3}
                        />
                    </span>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}
