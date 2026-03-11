'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, CheckSquare, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    { href: '', icon: Home, label: 'Beranda' },
    { href: 'doa', icon: BookOpen, label: 'Doa' },
    { href: 'todo', icon: CheckSquare, label: 'Checklist' },
    { href: 'lokasi', icon: MapPin, label: 'Lokasi' },
];

export function MobileBottomNav({ locale }: { locale: string }) {
    const pathname = usePathname();
    return (
        <nav className="fixed bottom-4 left-4 right-4 z-50 safe-bottom animate-slide-up">
            <div className="rounded-2xl bg-white/90 shadow-soft-lg backdrop-blur-xl">
                <div className="flex items-center justify-around py-2">
                    {navItems.map((item) => {
                        const href = `/${locale}/${item.href}`;
                        const normalizedPathname =
                            pathname.endsWith('/') && pathname.length > 1
                                ? pathname.slice(0, -1)
                                : pathname;
                        const normalizedHref =
                            href.endsWith('/') && href.length > 1
                                ? href.slice(0, -1)
                                : href;
                        const isActive = normalizedPathname === normalizedHref;
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={cn(
                                    'flex flex-col items-center gap-1 px-4 py-2 transition-all duration-200',
                                    isActive
                                        ? 'scale-105'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                <div
                                    className={cn(
                                        'flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200',
                                        isActive
                                            ? 'bg-gradient-to-br from-primary-400 to-primary-500 text-white shadow-glow'
                                            : 'bg-transparent',
                                    )}
                                >
                                    <item.icon className="h-5 w-5" />
                                </div>
                                <span
                                    className={cn(
                                        'text-[10px] font-medium transition-colors',
                                        isActive ? 'text-primary-600' : '',
                                    )}
                                >
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
