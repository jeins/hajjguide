import { BookOpen } from 'lucide-react';
import { t } from '@/lib/i18n';

const doaList = [
    {
        title: 'Doa Niat Ihram',
        arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
        latin: "Labbaikallahumma 'umratan",
        meaning: 'Aku penuhi panggilan-Mu ya Allah untuk melaksanakan umrah',
    },
    {
        title: 'Doa Talbiyah',
        arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيْكَ لَكَ لَبَّيْكَ',
        latin: 'Labbaikallahumma labbaik, labbaika la syarikalaka labbaik',
        meaning: 'Aku penuhi panggilan-Mu ya Allah, tidak ada sekutu bagi-Mu',
    },
];

export default function DoaPage({ params }: { params: { locale: string } }) {
    const locale = params.locale;
    return (
        <div className="container mx-auto px-4 py-6 pb-24">
            <header className="mb-8 animate-fade-in">
                <div className="flex items-center gap-3 mb-2">
                    <div className="rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 p-3">
                        <BookOpen className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-semibold text-foreground">
                            {t('doa_title', locale)}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('doa_desc', locale)}
                        </p>
                    </div>
                </div>
            </header>
            <div className="space-y-4">
                {doaList.map((doa, index) => (
                    <div
                        key={index}
                        className="rounded-xl bg-card p-4 shadow-soft"
                    >
                        <div className="font-bold text-lg">{doa.title}</div>
                        <div className="text-primary text-xl mb-2">
                            {doa.arabic}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {doa.latin}
                        </div>
                        <div className="text-sm mt-1">{doa.meaning}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
