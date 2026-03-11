import { t } from '@/lib/i18n';
import { LocationCard } from '@/components/features';
import {
    MapPin,
    Building2,
    Landmark,
    Utensils,
    ChevronRight,
} from 'lucide-react';

const locationCategories = [
    {
        id: 'hotels',
        title: 'Hotel',
        icon: Building2,
        gradient: 'from-blue-100 to-blue-200',
        iconBg: 'bg-gradient-to-br from-blue-400 to-blue-500',
        items: [
            { name: 'Hotel Makkah', distance: '500m dari Masjidil Haram' },
            { name: 'Hotel Madinah', distance: '300m dari Masjid Nabawi' },
        ],
    },
    {
        id: 'historic',
        title: 'Tempat Bersejarah',
        icon: Landmark,
        gradient: 'from-gold-100 to-gold-200',
        iconBg: 'bg-gradient-to-br from-gold-300 to-gold-400',
        items: [
            { name: 'Jabal Rahmah', distance: 'Arafah' },
            { name: 'Gua Hira', distance: 'Makkah' },
            { name: 'Masjid Quba', distance: 'Madinah' },
        ],
    },
    {
        id: 'restaurants',
        title: 'Restoran Indonesia',
        icon: Utensils,
        gradient: 'from-primary-100 to-primary-200',
        iconBg: 'bg-gradient-to-br from-primary-400 to-primary-500',
        items: [{ name: 'RM Padang Al-Haram', distance: 'Makkah' }],
    },
];

export default function LokasiPage({ params }: { params: { locale: string } }) {
    const locale = params.locale;
    return (
        <div className="container mx-auto px-4 py-6 pb-24">
            <header className="mb-8 animate-fade-in">
                <div className="flex items-center gap-3 mb-2">
                    <div className="rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 p-3">
                        <MapPin className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-semibold text-foreground">
                            {t('location_title', locale)}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('location_desc', locale)}
                        </p>
                    </div>
                </div>
            </header>
            <div className="space-y-4">
                {locationCategories.map((category) => (
                    <section
                        key={category.id}
                        className={`rounded-2xl bg-gradient-to-br ${category.gradient} p-4 shadow-soft`}
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div
                                    className={`rounded-xl p-2 text-white ${category.iconBg}`}
                                >
                                    <category.icon className="h-5 w-5" />
                                </div>
                                <h2 className="text-base font-semibold text-foreground">
                                    {category.title}
                                </h2>
                            </div>
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="space-y-2">
                            {category.items.map((item) => (
                                <LocationCard
                                    key={`${category.id}-${item.name}`}
                                    name={item.name}
                                    distance={item.distance}
                                    icon={category.icon}
                                />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
