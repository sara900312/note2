import { FileText, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  type: 'no-notes' | 'no-results';
  onCreateNote?: () => void;
}

export function EmptyState({ type, onCreateNote }: EmptyStateProps) {
  if (type === 'no-results') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="p-4 rounded-full bg-muted mb-4">
          <Search className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="font-serif text-xl text-foreground mb-2">No notes found</h3>
        <p className="text-muted-foreground text-sm max-w-xs">
          Try adjusting your search terms or create a new note
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
      <div className="p-4 rounded-full bg-muted mb-4">
        <FileText className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="font-serif text-xl text-foreground mb-2">No notes yet</h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-6">
        Start capturing your thoughts, ideas, and inspiration
      </p>
      {onCreateNote && (
        <button
          onClick={onCreateNote}
          className={cn(
            "px-5 py-2.5 rounded-lg",
            "bg-primary text-primary-foreground font-medium",
            "hover:opacity-90 transition-opacity"
          )}
        >
          Create your first note
        </button>
      )}
    </div>
  );
}
