import { React, useState } from 'react';
import { MoreHorizontal, BriefcaseBusiness, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import StatusBadge from '../ui/StatusBadge';
import { recentApplications } from './recentApplicationsData';

const RecentApplications = () => {
  const [openMenuId, setOpenMenuId] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Applications
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Track your latest job applications
          </p>
        </div>

        <button
          onClick={() => (window.location.href = '/applications')}
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
        >
          View all
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Company
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Position
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Date Applied
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Status
              </th>

              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {recentApplications.map((application) => (
              <tr
                key={application.id}
                className="border-b border-slate-100 transition hover:bg-slate-50/50 last:border-b-0"
              >
                {/* Company */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl font-semibold ${application.color}`}
                    >
                      {application.initials}
                    </div>

                    <span className="text-sm font-semibold text-slate-900">
                      {application.company}
                    </span>
                  </div>
                </td>

                {/* Position */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <BriefcaseBusiness size={15} className="text-slate-400" />

                    {application.position}
                  </div>
                </td>

                {/* Date */}
                <td className="px-6 py-4 text-sm text-slate-500">
                  {application.date}
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <StatusBadge status={application.status} />
                </td>

                {/* Actions */}
                <td className="relative px-6 py-4">
                  <button
                    onClick={() =>
                      setOpenMenuId(
                        openMenuId === application.id ? null : application.id,
                      )
                    }
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                    aria-label={`Toggle actions for ${application.company}`}
                    aria-expanded={openMenuId === application.id}
                  >
                    <MoreHorizontal size={20} />
                  </button>

                  {openMenuId === application.id && (
                    <div className="absolute right-6 top-14 z-20 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                      <p className="px-3 py-2 text-xs font-medium text-slate-500">
                        Application actions
                      </p>

                      <button
                        onClick={() => setOpenMenuId(null)}
                        className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                      >
                        Close menu
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
        <p className="text-sm text-slate-500">
          Showing {recentApplications.length} recent applications
        </p>
      </div>
    </motion.div>
  );
};

export default RecentApplications;
