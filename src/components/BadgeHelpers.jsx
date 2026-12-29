export { Modal } from './ui/Modal';

export function getStatusBadgeClass(status) {
  switch (status) {
    case 'Resolved':
      return 'badge-sage';
    case 'In Progress':
      return 'badge-blue';
    case 'Follow-up':
      return 'badge-amber';
    default:
      return 'badge-neutral';
  }
}

export function getCategoryBadgeClass(category) {
  switch (category) {
    case 'Town Hall':
      return 'badge-primary';
    case 'Issue Report':
      return 'badge-accent';
    case 'Volunteering':
      return 'badge-sage';
    case 'Voting':
      return 'badge-blue';
    case 'Petition':
      return 'badge-amber';
    default:
      return 'badge-neutral';
  }
}

export function getInitials(name = 'Citizen') {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'CN'
  );
}
