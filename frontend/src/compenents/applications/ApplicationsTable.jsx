import { React, useState } from 'react';
import {
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  MapPin,
  CalendarDays,
  BriefcaseBusiness,
} from 'lucide-react';
import { motion } from 'framer-motion';
import ApplicationDetailsModal from './ApplicationDetailsModal';
import EditApplicationModal from './EditApplicationModal';
import DeleteApplicationModal from './DeleteApplicationModal';
import StatusSelector from './StatusSelector';

const ApplicationsTable = ({
  applications,
  onUpdateApplication,
  onDeleteApplication,
}) => {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [editingApplication, setEditingApplication] = useState(null);
  const [deletingApplication, setDeletingApplication] = useState(null);

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString('en-ZA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              {[
                'Company',
                'Position',
                'Location',
                'Applied Date',
                'Type',
                'Status',
                'Actions',
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {applications.length > 0 ? (
              applications.map((application, index) => (
                <motion.tr
                  key={application.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                  className="transition hover:bg-slate-50"
                >
                  {/* Company */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-semibold ${application.color}`}
                      >
                        {application.initials}
                      </div>

                      <span className="font-semibold text-slate-900">
                        {application.company}
                      </span>
                    </div>
                  </td>

                  {/* Position */}
                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-slate-700">
                      {application.position}
                    </span>
                  </td>

                  {/* Location */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <MapPin size={15} />
                      {application.location}
                    </div>
                  </td>

                  {/* Applied Date */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays size={15} />
                      {formatDate(application.date)}
                    </div>
                  </td>

                  {/* Type */}
                  <td className="px-5 py-4">
                    <span className="text-sm text-slate-600">
                      {application.type}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <StatusSelector
                      status={application.status}
                      onChange={(newStatus) =>
                        onUpdateApplication({
                          ...application,
                          status: newStatus,
                        })
                      }
                    />
                  </td>

                  {/* Actions */}
                  <td className="relative px-5 py-4">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId(
                          openMenuId === application.id ? null : application.id,
                        )
                      }
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                      aria-label={`Actions for ${application.company}`}
                    >
                      <MoreHorizontal size={20} />
                    </button>

                    {openMenuId === application.id && (
                      <div className="absolute right-8 top-12 z-20 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedApplication(application);
                            setOpenMenuId(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={16} />
                          View details
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingApplication(application);
                            setOpenMenuId(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Pencil size={16} />
                          Edit application
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDeletingApplication(application);
                            setOpenMenuId(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                          Delete application
                        </button>
                      </div>
                    )}
                  </td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-5 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50">
                    <BriefcaseBusiness size={26} className="text-indigo-600" />
                  </div>

                  <h3 className="mt-4 font-semibold text-slate-900">
                    No applications found
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                    We couldn't find any applications matching your current
                    search or filters. Try adjusting your filters or adding a
                    new application.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-4">
        <p className="text-sm text-slate-500">
          Showing{' '}
          <span className="font-semibold text-slate-900">
            {applications.length}
          </span>{' '}
          applications
        </p>
      </div>
      <ApplicationDetailsModal
        application={selectedApplication}
        onClose={() => setSelectedApplication(null)}
      />
      <EditApplicationModal
        application={editingApplication}
        onClose={() => setEditingApplication(null)}
        onUpdate={onUpdateApplication}
      />
      <DeleteApplicationModal
        application={deletingApplication}
        onClose={() => setDeletingApplication(null)}
        onConfirm={onDeleteApplication}
      />
    </div>
  );
};

export default ApplicationsTable;
