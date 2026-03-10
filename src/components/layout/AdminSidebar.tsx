'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    BookOpen,
    MapPin,
    Settings,
    LogOut,
    Moon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/dashboard/doa', icon: BookOpen, label: 'Doa' },
    { href: '/dashboard/lokasi', icon: MapPin, label: 'Lokasi' },
    { href: '/dashboard/settings', icon: Settings, label: 'Pengaturan' },
];

export function AdminSidebar() {
    const pathname = usePathname();

    const handleLogout = async () => {
        await fetch('/api/admin/auth', { method: 'DELETE' });
        window.location.href = '/login';
    };

    return (
        <aside className="hidden w-64 flex-col border-r bg-card lg:flex">
            {/* Logo */}
            <div className="flex h-16 items-center gap-2 border-b px-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <Moon className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-foreground">Haji Admin</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-4">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex items-center gap-3 rounded-lg px-3 py-2 transition-colors',
                                isActive
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className="border-t p-4">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                    <LogOut className="h-5 w-5" />
                    <span className="font-medium">Keluar</span>
                </button>
            </div>
        </aside>
    );
}
