import { React, useState } from 'react';

const statuses = ['Applied', 'Interview', 'Assessment', 'Rejected', 'Offered'];

const StatusSelector = ({ status, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const statusStyles = {
    Applied: 'bg-blue-50 text-blue-700 hover:bg-blue-100',
    Interview: 'bg-purple-50 text-purple-700 hover:bg-purple-100',
    Assessment: 'bg-amber-50 text-amber-700 hover:bg-amber-100',
    Rejected: 'bg-red-50 text-red-700 hover:bg-red-100',
    Offered: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
  };

  const handleSelect = (newStatus) => {
    onChange(newStatus);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
          statusStyles[status] || 'bg-slate-100 text-slate-600'
        }`}
      >
        {status || 'Applied'} <span className="ml-1">▾</span>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-30 mt-2 w-36 rounded-xl border border-slate-100 bg-white p-1 shadow-xl">
          {statuses.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleSelect(item)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
                item === status
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusSelector;
