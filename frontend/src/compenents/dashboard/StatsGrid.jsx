import React from 'react';
import {
  BriefcaseBusiness,
  CalendarCheck,
  Trophy,
  XCircle,
} from 'lucide-react';
import StatCard from './StatCard';

const stats = [
  {
    title: 'Total Applications',
    value: '24',
    description: 'Jobs tracked',
    icon: BriefcaseBusiness,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    title: 'Interviews',
    value: '6',
    description: 'Interview stage',
    icon: CalendarCheck,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Offers',
    value: '2',
    description: 'Offers received',
    icon: Trophy,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    title: 'Rejected',
    value: '5',
    description: 'Applications closed',
    icon: XCircle,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
  },
];

const StatsGrid = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => (
        <StatCard key={stat.title} {...stat} delay={index * 0.1} />
      ))}
    </div>
  );
};

export default StatsGrid;
