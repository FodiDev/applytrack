import React from 'react';
import { CalendarDays, Clock3, CheckCircle2, Video } from 'lucide-react';
import InterviewStatCard from './InterviewStatCard';

const InterviewStats = ({ interviews }) => {
  const scheduled = interviews.filter(
    (interview) => interview.status === 'Scheduled',
  ).length;

  const completed = interviews.filter(
    (interview) => interview.status === 'Completed',
  ).length;

  const videoInterviews = interviews.filter(
    (interview) => interview.type === 'Video',
  ).length;

  const stats = [
    {
      title: 'Total Interviews',
      value: interviews.length,
      description: 'All recorded interviews',
      icon: CalendarDays,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Scheduled',
      value: scheduled,
      description: 'Upcoming interviews',
      icon: Clock3,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Completed',
      value: completed,
      description: 'Interviews completed',
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Video Interviews',
      value: videoInterviews,
      description: 'Interviews held online',
      icon: Video,
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <InterviewStatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};

export default InterviewStats;
