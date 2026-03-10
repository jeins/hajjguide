import { LayoutDashboard, BookOpen, MapPin, Settings } from 'lucide-react';

const stats = [
    { label: 'Total Doa', value: '25', icon: BookOpen },
    { label: 'Total Lokasi', value: '12', icon: MapPin },
];

export default function DashboardPage() {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">
                    Dashboard
                </h1>
                <p className="mt-2 text-muted-foreground">
                    Kelola konten Haji Guide 2026
                </p>
            </header>

            {/* Stats Grid */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl border bg-card p-6 shadow-sm"
                    >
                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-primary/10 p-3">
                                <stat.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-foreground">
                                    {stat.value}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {stat.label}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <section>
                <h2 className="mb-4 text-xl font-semibold text-foreground">
                    Quick Actions
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <button className="flex items-center gap-3 rounded-xl border bg-card p-4 text-left transition-all hover:shadow-md">
                        <div className="rounded-lg bg-primary/10 p-2">
                            <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="font-medium text-foreground">
                                Tambah Doa
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Buat doa baru
                            </p>
                        </div>
                    </button>

                    <button className="flex items-center gap-3 rounded-xl border bg-card p-4 text-left transition-all hover:shadow-md">
                        <div className="rounded-lg bg-gold/10 p-2">
                            <MapPin className="h-5 w-5 text-gold-600" />
                        </div>
                        <div>
                            <p className="font-medium text-foreground">
                                Tambah Lokasi
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Buat lokasi baru
                            </p>
                        </div>
                    </button>

                    <button className="flex items-center gap-3 rounded-xl border bg-card p-4 text-left transition-all hover:shadow-md">
                        <div className="rounded-lg bg-muted p-2">
                            <Settings className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                            <p className="font-medium text-foreground">
                                Pengaturan
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Konfigurasi aplikasi
                            </p>
                        </div>
                    </button>
                </div>
            </section>
        </div>
    );
}
