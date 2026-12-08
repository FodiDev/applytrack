import { React, useState } from 'react';
import {
  Video,
  Phone,
  MapPin,
  CalendarDays,
  Clock3,
  UserRound,
  ArrowUpRight,
  Pencil,
  Trash2,
} from 'lucide-react';
import InterviewDetailsModal from './InterviewDetailsModal';
import EditInterviewModal from './EditInterviewModal';
import DeleteInterviewModal from './DeleteInterviewModal';

const typeIcons = {
  Video,
  Phone,
  'In-person': MapPin,
};

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-ZA', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const InterviewList = ({
  interviews,
  title,
  emptyMessage,
  onUpdateInterview,
  onDeleteInterview,
}) => {
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [editingInterview, setEditingInterview] = useState(null);
  const [deletingInterview, setDeletingInterview] = useState(null);
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-5">
        <h2 className="font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          {interviews.length} interview{interviews.length !== 1 ? 's' : ''}
        </p>
      </div>

      {interviews.length === 0 ? (
        <div className="p-10 text-center">
          <CalendarDays size={30} className="mx-auto text-slate-300" />
          <p className="mt-3 text-sm text-slate-500">{emptyMessage}</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {interviews.map((interview) => {
            const TypeIcon = typeIcons[interview.type] || Video;

            return (
              <div
                key={interview.id}
                onClick={() => setSelectedInterview(interview)}
                className="flex cursor-pointer flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <TypeIcon size={21} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-slate-900">
                      {interview.company}
                    </h3>

                    <p className="mt-1 truncate text-sm text-slate-500">
                      {interview.position}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {formatDate(interview.date)}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />
                        {interview.time}
                      </span>

                      <span className="flex items-center gap-1">
                        <UserRound size={14} />
                        {interview.interviewer}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      {interview.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      interview.status === 'Scheduled'
                        ? 'bg-blue-50 text-blue-700'
                        : interview.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {interview.status}
                  </span>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setEditingInterview(interview);
                      }}
                      className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setDeletingInterview(interview);
                      }}
                      className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>

                    <span className="text-xs text-slate-400">
                      {interview.type}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <InterviewDetailsModal
        interviews={selectedInterview}
        onClose={() => setSelectedInterview(null)}
      />
      <EditInterviewModal
        interview={editingInterview}
        onClose={() => setEditingInterview(null)}
        onUpdate={onUpdateInterview}
      />
      <DeleteInterviewModal
        interview={deletingInterview}
        onClose={() => setDeletingInterview(null)}
        onDelete={onDeleteInterview}
      />
    </div>
  );
};

export default InterviewList;
