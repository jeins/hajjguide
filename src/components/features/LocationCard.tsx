import { MapPin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface LocationCardProps {
    name: string;
    distance: string;
    icon?: LucideIcon;
    iconColor?: string;
}

export function LocationCard({
    name,
    distance,
    icon: Icon = MapPin,
    iconColor = 'text-muted-foreground',
}: LocationCardProps) {
    return (
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 shadow-sm transition-all hover:shadow-md">
            <Icon className={`h-5 w-5 ${iconColor}`} />
            <div className="flex-1">
                <h3 className="font-medium text-foreground">{name}</h3>
                <p className="text-sm text-muted-foreground">{distance}</p>
            </div>
        </div>
    );
}
