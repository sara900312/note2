import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Trash2, Clock } from 'lucide-react';
import { useNote, useSaveNote, useDeleteNote } from '@/hooks/useNotes';
import { formatFullDate } from '@/lib/formatDate';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function NoteEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isNew = id === 'new';
  
  const { data: existingNote, isLoading } = useNote(isNew ? undefined : id);
  const saveNoteMutation = useSaveNote();
  const deleteNoteMutation = useDeleteNote();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (existingNote) {
      setTitle(existingNote.title);
      setContent(existingNote.content);
    }
  }, [existingNote]);

  useEffect(() => {
    if (existingNote) {
      setHasChanges(
        title !== existingNote.title || content !== existingNote.content
      );
    } else if (isNew) {
      setHasChanges(title.trim() !== '' || content.trim() !== '');
    }
  }, [title, content, existingNote, isNew]);

  const handleSave = useCallback(() => {
    if (!title.trim() && !content.trim()) {
      toast({
        title: 'Cannot save empty note',
        description: 'Please add a title or some content.',
        variant: 'destructive',
      });
      return;
    }

    saveNoteMutation.mutate(
      {
        id: isNew ? undefined : id,
        title: title.trim() || 'Untitled',
        content: content.trim(),
      },
      {
        onSuccess: (savedNote) => {
          toast({
            title: isNew ? 'Note created' : 'Note saved',
            description: 'Your changes have been saved.',
          });
          if (isNew) {
            navigate(`/note/${savedNote.id}`, { replace: true });
          }
          setHasChanges(false);
        },
      }
    );
  }, [title, content, isNew, id, saveNoteMutation, navigate, toast]);

  const handleDelete = () => {
    if (!id || isNew) return;
    
    deleteNoteMutation.mutate(id, {
      onSuccess: () => {
        toast({
          title: 'Note deleted',
          description: 'Your note has been permanently removed.',
        });
        navigate('/');
      },
    });
  };

  const handleBack = () => {
    if (hasChanges) {
      const confirmed = window.confirm(
        'You have unsaved changes. Are you sure you want to leave?'
      );
      if (!confirmed) return;
    }
    navigate('/');
  };

  if (!isNew && isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className={cn(
                "flex items-center gap-2 px-3 py-2 -ml-3 rounded-lg",
                "text-muted-foreground hover:text-foreground hover:bg-muted",
                "transition-colors"
              )}
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            
            <div className="flex items-center gap-2">
              {!isNew && (
                <button
                  onClick={handleDelete}
                  disabled={deleteNoteMutation.isPending}
                  className={cn(
                    "p-2 rounded-lg",
                    "text-muted-foreground hover:text-destructive hover:bg-destructive/10",
                    "transition-colors"
                  )}
                  aria-label="Delete note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={handleSave}
                disabled={saveNoteMutation.isPending || !hasChanges}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg",
                  "bg-primary text-primary-foreground font-medium text-sm",
                  "hover:opacity-90 transition-all",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                <Save className="w-4 h-4" />
                <span>{saveNoteMutation.isPending ? 'Saving...' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Editor */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6">
        <div className="animate-fade-in">
          {existingNote && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
              <Clock className="w-3 h-3" />
              <span>Last edited {formatFullDate(existingNote.updatedAt)}</span>
            </div>
          )}
          
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className={cn(
              "w-full bg-transparent border-none outline-none",
              "font-serif text-3xl font-medium text-foreground",
              "placeholder:text-muted-foreground/50",
              "mb-4"
            )}
            autoFocus={isNew}
          />
          
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing..."
            className={cn(
              "w-full min-h-[60vh] bg-transparent border-none outline-none resize-none",
              "text-foreground leading-relaxed",
              "placeholder:text-muted-foreground/50"
            )}
          />
        </div>
      </main>
    </div>
  );
}
