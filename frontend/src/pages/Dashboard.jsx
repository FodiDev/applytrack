import React from 'react';
import DashboardLayout from '../compenents/layout/DashboardLayout';

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>

        <p className="mt-2 text-slate-500">
          Welcome back! Here's an overview of your job search.
        </p>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
