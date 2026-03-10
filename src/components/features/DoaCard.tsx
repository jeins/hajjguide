import { BookOpen } from 'lucide-react';

interface DoaCardProps {
    title: string;
    arabic: string;
    latin: string;
    translation: string;
}

export function DoaCard({ title, arabic, latin, translation }: DoaCardProps) {
    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{title}</h3>
                    <p className="mt-2 text-right font-arabic text-lg leading-loose">
                        {arabic}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                        {latin}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        &quot;{translation}&quot;
                    </p>
                </div>
            </div>
        </div>
    );
}
