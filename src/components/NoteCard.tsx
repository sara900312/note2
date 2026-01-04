import { Note } from '@/lib/db';
import { formatRelativeDate } from '@/lib/formatDate';
import { Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NoteCardProps {
  note: Note;
  onClick: () => void;
  onDelete: (e: React.MouseEvent) => void;
}

export function NoteCard({ note, onClick, onDelete }: NoteCardProps) {
  const preview = note.content.slice(0, 120) || 'No content';
  
  return (
    <article
      onClick={onClick}
      className={cn(
        "group relative p-5 bg-card rounded-lg border border-border",
        "shadow-soft hover:shadow-hover cursor-pointer",
        "transition-all duration-200 ease-out",
        "animate-fade-in"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-lg font-medium text-foreground truncate mb-1">
            {note.title || 'Untitled'}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {preview}
          </p>
          <time className="text-xs text-muted-foreground/70">
            {formatRelativeDate(note.updatedAt)}
          </time>
        </div>
        
        <button
          onClick={onDelete}
          className={cn(
            "p-2 rounded-md opacity-0 group-hover:opacity-100",
            "text-muted-foreground hover:text-destructive hover:bg-destructive/10",
            "transition-all duration-200"
          )}
          aria-label="Delete note"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
