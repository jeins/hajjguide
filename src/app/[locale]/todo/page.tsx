 'use client';

import { useState } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { TodoItem } from '@/components/features';
import { t } from '@/lib/i18n';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';

export default function TodoPage({ params }: { params: { locale: string } }) {
    const locale = params.locale;
    const [newItem, setNewItem] = useState('');
    const { items, addItem, toggleItem, removeItem, clearCompleted, reset } =
        useTodoStore();
    const completedCount = items.filter((item) => item.completed).length;
    const progress =
        items.length > 0 ? (completedCount / items.length) * 100 : 0;
    const hasCompletedItems = items.some((item) => item.completed);

    const handleAddItem = () => {
        const normalizedText = newItem.trim();
        if (!normalizedText) return;
        addItem(normalizedText);
        setNewItem('');
    };

    return (
        <div className="container mx-auto px-4 py-6 pb-24">
            <header className="mb-6 animate-fade-in">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-foreground">
                            {t('todo_title', locale)}
                        </h1>
                        <p className="mt-1 text-muted-foreground">
                            {t('todo_ready', locale, {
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
            <div className="mb-4 flex gap-2">
                <input
                    value={newItem}
                    onChange={(event) => setNewItem(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') handleAddItem();
                    }}
                    placeholder={t('todo_desc', locale)}
                    className="flex-1 rounded-xl border bg-card px-4 py-3 text-sm shadow-soft focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                    type="button"
                    onClick={handleAddItem}
                    className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-white transition hover:bg-primary-600"
                >
                    <Plus className="h-4 w-4" />
                    Add
                </button>
            </div>

            <div className="mb-4 flex gap-2">
                <button
                    type="button"
                    onClick={clearCompleted}
                    disabled={!hasCompletedItems}
                    className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-soft disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Trash2 className="h-4 w-4" />
                    Clear completed
                </button>
                <button
                    type="button"
                    onClick={reset}
                    className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-soft"
                >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                </button>
            </div>

            <div className="space-y-3">
                {items.map((item) => (
                    <TodoItem
                        key={item.id}
                        id={item.id}
                        text={item.text}
                        completed={item.completed}
                        onToggle={toggleItem}
                        onRemove={removeItem}
                    />
                ))}
            </div>
        </div>
    );
}
