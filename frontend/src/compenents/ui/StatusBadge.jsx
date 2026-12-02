import React from 'react';

const StatusBadge = ({ status }) => {
  const statusStyles = {
    Applied: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    Interview: 'bg-violet-50 text-violet-700 ring-violet-600/20',
    Assessment: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    Rejected: 'bg-rose-50 text-rose-700 ring-rose-600/20',
    Offered: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  };

  const styles =
    statusStyles[status] || 'bg-slate-50 text-slate-700 ring-slate-600/20';

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${styles}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
