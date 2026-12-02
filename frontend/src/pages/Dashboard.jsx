import { React, useState } from 'react';
import DashboardLayout from '../compenents/layout/DashboardLayout';
import StatsGrid from '../compenents/dashboard/StatsGrid';
import ApplicationChart from '../compenents/dashboard/ApplicationChart';
import RecentApplications from '../compenents/dashboard/RecentApplications';
import { applicationsData } from '../compenents/applications/applicationsData';
import AddApplicationModal from '../compenents/applications/AddApplicationModal';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [applications, setApplications] = useState(applicationsData);

  const handleAddApplication = (newApplication) => {
    setApplications((previous) => [newApplication, ...previous]);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Welcome back! Here's an overview of your job search.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 hover:shadow-md"
          >
            <Plus size={18} />
            Add Application
          </button>
        </motion.div>

        {/* Statistics */}
        <StatsGrid />

        {/* Activity Chart */}
        <ApplicationChart />

        {/* Recent Applications */}
        <RecentApplications />
      </div>
      <AddApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddApplication={handleAddApplication}
      />
    </DashboardLayout>
  );
};

export default Dashboard;
