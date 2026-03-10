import { Trash2 } from 'lucide-react';

interface TodoItemProps {
    id: string;
    text: string;
    completed: boolean;
    onToggle: (id: string) => void;
    onRemove: (id: string) => void;
}

export function TodoItem({
    id,
    text,
    completed,
    onToggle,
    onRemove,
}: TodoItemProps) {
    return (
        <div className="flex items-center gap-3 rounded-lg border bg-card p-4 shadow-sm">
            <input
                type="checkbox"
                checked={completed}
                onChange={() => onToggle(id)}
                className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span
                className={`flex-1 ${
                    completed
                        ? 'text-muted-foreground line-through'
                        : 'text-foreground'
                }`}
            >
                {text}
            </span>
            <button
                onClick={() => onRemove(id)}
                className="rounded p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
                <Trash2 className="h-4 w-4" />
            </button>
        </div>
    );
}
