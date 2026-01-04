import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, BookOpen } from 'lucide-react';
import { useNotes, useDeleteNote } from '@/hooks/useNotes';
import { NoteCard } from '@/components/NoteCard';
import { SearchInput } from '@/components/SearchInput';
import { EmptyState } from '@/components/EmptyState';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function NotesList() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  
  const { data: notes = [], isLoading } = useNotes();
  const deleteNoteMutation = useDeleteNote();

  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) return notes;
    const query = searchQuery.toLowerCase();
    return notes.filter(
      note =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
    );
  }, [notes, searchQuery]);

  const handleCreateNote = () => {
    navigate('/note/new');
  };

  const handleEditNote = (id: string) => {
    navigate(`/note/${id}`);
  };

  const handleDeleteNote = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteNoteMutation.mutate(id, {
      onSuccess: () => {
        toast({
          title: 'Note deleted',
          description: 'Your note has been permanently removed.',
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              <h1 className="font-serif text-2xl font-semibold text-foreground">
                Notes
              </h1>
            </div>
            <button
              onClick={handleCreateNote}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg",
                "bg-primary text-primary-foreground font-medium text-sm",
                "hover:opacity-90 transition-opacity shadow-soft"
              )}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Note</span>
            </button>
          </div>
          
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search your notes..."
          />
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-28 rounded-lg bg-muted animate-pulse"
              />
            ))}
          </div>
        ) : notes.length === 0 ? (
          <EmptyState type="no-notes" onCreateNote={handleCreateNote} />
        ) : filteredNotes.length === 0 ? (
          <EmptyState type="no-results" />
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
              {searchQuery && ' found'}
            </p>
            <div className="grid gap-3">
              {filteredNotes.map((note, index) => (
                <div
                  key={note.id}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <NoteCard
                    note={note}
                    onClick={() => handleEditNote(note.id)}
                    onDelete={(e) => handleDeleteNote(e, note.id)}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
