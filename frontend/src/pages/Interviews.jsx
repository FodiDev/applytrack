import { React, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { motion } from 'framer-motion';

import DashboardLayout from '../compenents/layout/DashboardLayout';
import InterviewStats from '../compenents/interviews/InterviewStats';
import InterviewList from '../compenents/interviews/InterviewList';
import { interviewsData } from '../compenents/interviews/interviewsData';
import ScheduleInterviewModal from '../compenents/interviews/ScheduleInterviewModal';
import DeleteInterviewModal from '../compenents/interviews/DeleteInterviewModal';

const Interviews = () => {
  const [interviews, setInterviews] = useState(interviewsData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const upcomingInterviews = interviews
    .filter((interview) => interview.status === 'Scheduled')
    .sort(
      (a, b) =>
        new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`),
    );

  const completedInterviews = interviews.filter(
    (interview) => interview.status === 'Completed',
  );

  const handleScheduleInterview = (newInterview) => {
    setInterviews((previous) => [...previous, newInterview]);
  };

  const handleUpdateInterview = (updatedInterview) => {
    setInterviews((previous) =>
      previous.map((interview) =>
        interview.id === updatedInterview.id ? updatedInterview : interview,
      ),
    );
  };

  const handleDeleteInterview = (interviewId) => {
    setInterviews((previous) =>
      previous.filter((interview) => interview.id !== interviewId),
    );
  };

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Interviews</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your upcoming interviews and track your progress.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <CalendarPlus size={18} />
            Schedule Interview
          </button>
        </div>

        <InterviewStats interviews={interviews} />

        <InterviewList
          title="Upcoming Interviews"
          interviews={upcomingInterviews}
          emptyMessage="You don't have any upcoming interviews."
          onUpdateInterview={handleUpdateInterview}
          onDeleteInterview={handleDeleteInterview}
        />

        <InterviewList
          title="Recent Interviews"
          interviews={completedInterviews}
          emptyMessage="You haven't completed any interviews yet."
          onUpdateInterview={handleUpdateInterview}
          onDeleteInterview={handleDeleteInterview}
        />
      </motion.div>
      {isModalOpen && (
        <ScheduleInterviewModal
          onClose={() => setIsModalOpen(false)}
          onSchedule={handleScheduleInterview}
        />
      )}
    </DashboardLayout>
  );
};

export default Interviews;
