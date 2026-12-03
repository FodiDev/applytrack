import { React, useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseBusiness, Plus } from 'lucide-react';
import DashboardLayout from '../compenents/layout/DashboardLayout';
import ApplicationFilters from '../compenents/applications/ApplicationFilters';
import { applicationsData } from '../compenents/applications/applicationsData';
import ApplicationsTable from '../compenents/applications/ApplicationsTable';
import AddApplicationModal from '../compenents/applications/AddApplicationModal';

const Applications = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [applications, setApplications] = useState(applicationsData);

  const handleAddApplication = (newApplication) => {
    setApplications((previous) => [newApplication, ...previous]);
  };

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.position.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === 'All' || application.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });
  const handleUpdateApplication = (updatedApplication) => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === updatedApplication.id
          ? updatedApplication
          : application,
      ),
    );
  };

  const handleDeleteApplication = (applicationId) => {
    setApplications((previous) =>
      previous.filter((application) => application.id !== applicationId),
    );
  };
  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="space-y-8"
      >
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-2">
              <BriefcaseBusiness size={24} className="text-indigo-600" />

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Applications
              </h1>
            </div>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Keep track of your job applications and manage your job search.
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

        {/* Applications Overview */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total applications tracked
              </p>

              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                24
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Your job search activity in one place.
              </p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50">
              <BriefcaseBusiness size={26} className="text-indigo-600" />
            </div>
          </div>
        </motion.section>

        {/* Search and Filters */}
        <ApplicationFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />

        {/* Applications Table */}
        <section className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                All Applications
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage and monitor your job applications.
              </p>
            </div>

            <span className="text-sm font-medium text-slate-500">
              {filteredApplications.length} results found
            </span>
          </div>

          <ApplicationsTable
            applications={filteredApplications}
            onUpdateApplication={handleUpdateApplication}
            onDeleteApplication={handleDeleteApplication}
          />
        </section>
      </motion.div>
      <AddApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddApplication={handleAddApplication}
      />
    </DashboardLayout>
  );
};

export default Applications;
