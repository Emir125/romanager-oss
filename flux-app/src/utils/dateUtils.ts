import { formatDistanceToNow, format, isToday, isYesterday } from 'date-fns';

/**
 * Utility functions for date formatting and manipulation
 */

/**
 * Format date as relative time (e.g., "2h ago", "1d ago")
 * @param date Date to format
 * @returns Formatted relative time string
 */
export const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) {
    return 'Just now';
  }
  
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays}d ago`;
  }
  
  // For older dates, show the actual date
  if (isToday(date)) {
    return format(date, 'HH:mm');
  }
  
  if (isYesterday(date)) {
    return 'Yesterday';
  }
  
  return format(date, 'MMM d, yyyy');
};

/**
 * Check if a date is within the last N hours
 * @param date Date to check
 * @param hours Number of hours
 * @returns True if date is within the specified hours
 */
export const isWithinHours = (date: Date, hours: number): boolean => {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInHours = diffInMs / (1000 * 60 * 60);
  return diffInHours <= hours;
};

/**
 * Get formatted date for display
 * @param date Date to format
 * @returns Formatted date string
 */
export const formatDisplayDate = (date: Date): string => {
  if (isToday(date)) {
    return `Today, ${format(date, 'HH:mm')}`;
  }
  
  if (isYesterday(date)) {
    return `Yesterday, ${format(date, 'HH:mm')}`;
  }
  
  return format(date, 'MMM d, yyyy HH:mm');
};