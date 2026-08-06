/**
 * Formatting and Utility Helpers for ET STEM Platform
 */

export const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

export const truncateText = (text: string, maxLength = 100): string => {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

export const getStatusBadgeStyle = (status: string): string => {
  switch (status?.toLowerCase()) {
    case 'active':
    case 'accepted':
    case 'graduated':
      return 'bg-emerald-100 text-[#0B6B3A] border-emerald-200';
    case 'under review':
    case 'pending':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'rejected':
    case 'inactive':
      return 'bg-rose-100 text-rose-700 border-rose-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
};
