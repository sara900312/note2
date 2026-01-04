import { formatDistanceToNow, format, isToday, isYesterday } from 'date-fns';

export function formatRelativeDate(date: Date): string {
  const d = new Date(date);
  
  if (isToday(d)) {
    return formatDistanceToNow(d, { addSuffix: true });
  }
  
  if (isYesterday(d)) {
    return 'Yesterday';
  }
  
  return format(d, 'MMM d, yyyy');
}

export function formatFullDate(date: Date): string {
  return format(new Date(date), "MMMM d, yyyy 'at' h:mm a");
}
