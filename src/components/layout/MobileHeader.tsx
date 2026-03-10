'use client';

import { Sparkles } from 'lucide-react';
import { t } from '@/lib/i18n';
import { useState } from 'react';
import { CompactDateDisplay } from '@/components/features';

const LANG_OPTIONS = [
    { code: 'id', label: 'ID' },
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
];

export function MobileHeader({ locale }: { locale: string }) {
    const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLocale = e.target.value;
        // Navigate to the same path but with new locale
        if (typeof window !== 'undefined') {
            const path = window.location.pathname.replace(
                /^\/(id|en|de)/,
                `/${newLocale}`,
            );
            window.location.href = path;
        }
    };

    return (
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl safe-top">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-soft">
                        <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <span className="font-semibold text-foreground">
                            Haji Guide
                        </span>
                        <p className="text-xs text-muted-foreground">
                            Panduan Lengkap
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <CompactDateDisplay />
                    <select
                        value={locale}
                        onChange={handleLangChange}
                        className="rounded-lg border bg-muted px-2 py-1 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        aria-label={t('language', locale)}
                    >
                        {LANG_OPTIONS.map((opt) => (
                            <option key={opt.code} value={opt.code}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </header>
    );
}
