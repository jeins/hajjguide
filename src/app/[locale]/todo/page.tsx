import { useTodoStore } from '@/store/useTodoStore';
import { t } from '@/lib/i18n';

export default function TodoPage({ params }: { params: { locale: string } }) {
    const locale = params.locale;
    const { items, addItem, toggleItem, removeItem } = useTodoStore();
    const completedCount = items.filter((item) => item.completed).length;
    const progress =
        items.length > 0 ? (completedCount / items.length) * 100 : 0;

    return (
        <div className="container mx-auto px-4 py-6 pb-24">
            <header className="mb-6 animate-fade-in">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-foreground">
                            {t('todo_title', locale)}
                        </h1>
                        <p className="mt-1 text-muted-foreground">
                            {t('todo_progress', locale, {
                                completed: completedCount,
                                total: items.length,
                            })}
                        </p>
                    </div>
                    {items.length > 0 && (
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200">
                            <span className="text-lg font-semibold text-primary-700">
                                {Math.round(progress)}%
                            </span>
                        </div>
                    )}
                </div>
            </header>
            {/* ...existing code for todo list... */}
        </div>
    );
}
