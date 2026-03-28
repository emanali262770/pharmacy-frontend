import { getStatusColor } from '../../utils/helpers';

export default function StatusBadge({ status }) {
  const label = status ? status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : '—';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(status)}`}>
      {label}
    </span>
  );
}
