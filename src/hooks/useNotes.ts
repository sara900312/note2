import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllNotes, getNote, saveNote, deleteNote, searchNotes, Note } from '@/lib/db';

export function useNotes(searchQuery?: string) {
  return useQuery({
    queryKey: ['notes', searchQuery],
    queryFn: () => (searchQuery ? searchNotes(searchQuery) : getAllNotes()),
  });
}

export function useNote(id: string | undefined) {
  return useQuery({
    queryKey: ['note', id],
    queryFn: () => (id ? getNote(id) : Promise.resolve(undefined)),
    enabled: !!id,
  });
}

export function useSaveNote() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (note: { id?: string; title: string; content: string }) => saveNote(note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['note'] });
    },
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
}
