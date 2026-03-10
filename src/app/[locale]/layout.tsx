import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { MobileHeader } from '@/components/layout/MobileHeader';
import { ReactNode } from 'react';

export default function LocaleLayout({
    children,
    params,
}: {
    children: ReactNode;
    params: { locale: string };
}) {
    return (
        <div className="flex min-h-screen flex-col bg-background">
            <MobileHeader locale={params.locale} />
            <main className="flex-1">{children}</main>
            <MobileBottomNav locale={params.locale} />
        </div>
    );
}
