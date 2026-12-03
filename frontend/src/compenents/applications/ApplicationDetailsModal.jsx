import React from 'react';
import {
  X,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Building2,
  Clock3,
  FileText,
} from 'lucide-react';

import StatusBadge from '../ui/StatusBadge';

const ApplicationDetailsModal = ({ application, onClose }) => {
  if (!application) return null;

  const formatDate = (date) => {
    if (!date) return 'Not provided';

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-ZA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const details = [
    {
      label: 'Company',
      value: application.company,
      icon: Building2,
    },
    {
      label: 'Job Position',
      value: application.position,
      icon: BriefcaseBusiness,
    },
    {
      label: 'Location',
      value: application.location,
      icon: MapPin,
    },
    {
      label: 'Application Date',
      value: formatDate(application.date),
      icon: CalendarDays,
    },
    {
      label: 'Employment Type',
      value: application.type,
      icon: Clock3,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-details-title"
        className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div>
            <h2
              id="application-details-title"
              className="text-xl font-bold text-slate-900"
            >
              Application Details
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review your job application information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Company Overview */}
        <div className="border-b border-slate-100 p-6">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl font-bold ${application.color}`}
            >
              {application.initials}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-lg font-bold text-slate-900">
                {application.company}
              </h3>

              <p className="truncate text-sm text-slate-500">
                {application.position}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Current Status
            </p>

            <StatusBadge status={application.status} />
          </div>
        </div>

        {/* Application Information */}
        <div className="space-y-5 p-6">
          <h3 className="text-sm font-semibold text-slate-900">
            Application Information
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {details.map((detail) => {
              const Icon = detail.icon;

              return (
                <div key={detail.label} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                    <Icon size={17} className="text-slate-500" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">{detail.label}</p>

                    <p className="mt-1 break-words text-sm font-medium text-slate-800">
                      {detail.value || 'Not provided'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Notes */}
          <div className="border-t border-slate-100 pt-5">
            <div className="mb-3 flex items-center gap-2">
              <FileText size={17} className="text-slate-500" />

              <h3 className="text-sm font-semibold text-slate-900">Notes</h3>
            </div>

            <p className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              {application.notes ||
                'No notes have been added to this application yet.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 p-6">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetailsModal;
