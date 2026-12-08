import React from 'react';
import {
  X,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  UserRound,
  MapPin,
  Video,
  Phone,
  FileText,
} from 'lucide-react';

const InterviewDetailsModal = ({ interview, onClose }) => {
  if (!interview) return null;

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
      value: interview.company,
      icon: Building2,
    },
    {
      label: 'Job Position',
      value: interview.position,
      icon: BriefcaseBusiness,
    },
    {
      label: 'Interview Date',
      value: formatDate(interview.date),
      icon: CalendarDays,
    },
    {
      label: 'Interview Time',
      value: interview.time,
      icon: Clock3,
    },
    {
      label: 'Interviewer',
      value: interview.interviewer,
      icon: UserRound,
    },
    {
      label: 'Location',
      value: interview.location,
      icon: MapPin,
    },
  ];

  const TypeIcon =
    interview.type === 'Phone'
      ? Phone
      : interview.type === 'In-person'
        ? MapPin
        : Video;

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
        aria-labelledby="interview-details-title"
        className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div>
            <h2
              id="interview-details-title"
              className="text-xl font-bold text-slate-900"
            >
              Interview Details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Review your interview information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-slate-100 p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <TypeIcon size={25} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-lg font-bold text-slate-900">
                {interview.company}
              </h3>
              <p className="truncate text-sm text-slate-500">
                {interview.position}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
              {interview.type}
            </span>

            <span
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                interview.status === 'Scheduled'
                  ? 'bg-blue-50 text-blue-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {interview.status}
            </span>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <h3 className="text-sm font-semibold text-slate-900">
            Interview Information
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

          <div className="border-t border-slate-100 pt-5">
            <div className="mb-3 flex items-center gap-2">
              <FileText size={17} className="text-slate-500" />
              <h3 className="text-sm font-semibold text-slate-900">
                Preparation Notes
              </h3>
            </div>

            <p className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              {interview.notes || 'No preparation notes have been added.'}
            </p>
          </div>
        </div>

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

export default InterviewDetailsModal;
