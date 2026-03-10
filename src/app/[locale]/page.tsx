import { DateTimeDisplay } from '@/components/features/DateTimeDisplay';
import { t } from '@/lib/i18n';
import Link from 'next/link';

export default function LocaleHome({ params }: { params: { locale: string } }) {
    const locale = params.locale;
    const quickLinks = [
        {
            href: `/${locale}/doa`,
            title: t('doa_title', locale),
            description: t('doa_desc', locale),
        },
        {
            href: `/${locale}/todo`,
            title: t('todo_title', locale),
            description: t('todo_desc', locale),
        },
        {
            href: `/${locale}/lokasi`,
            title: t('location_title', locale),
            description: t('location_desc', locale),
        },
    ];

    return (
        <div className="container mx-auto px-4 py-6 pb-24">
            <DateTimeDisplay locale={locale} />
            <h1 className="text-2xl font-semibold mt-4 mb-2">
                {t('welcome', locale)}
            </h1>
            <div className="space-y-4">
                {quickLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="block rounded-xl bg-card p-4 shadow-soft"
                    >
                        <div className="font-bold text-lg">{link.title}</div>
                        <div className="text-sm text-muted-foreground">
                            {link.description}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
