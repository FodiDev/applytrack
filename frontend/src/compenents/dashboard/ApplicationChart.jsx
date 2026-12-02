import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { motion } from 'framer-motion';

const data = [
  { month: 'Jan', applications: 2 },
  { month: 'Feb', applications: 5 },
  { month: 'Mar', applications: 3 },
  { month: 'Apr', applications: 7 },
  { month: 'May', applications: 4 },
  { month: 'Jun', applications: 9 },
  { month: 'Jul', applications: 6 },
  { month: 'Aug', applications: 11 },
  { month: 'Sep', applications: 8 },
  { month: 'Oct', applications: 13 },
  { month: 'Nov', applications: 10 },
  { month: 'Dec', applications: 15 },
];

const ApplicationChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Application Activity
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Your application submissions throughout the year
        </p>
      </div>

      {/* Chart */}
      <div className="mt-6 h-72 w-full sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 12 }}
              allowDecimals={false}
            />

            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              }}
            />

            <Line
              type="monotone"
              dataKey="applications"
              stroke="#4F46E5"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: '#4F46E5',
                strokeWidth: 2,
                stroke: '#FFFFFF',
              }}
              activeDot={{
                r: 6,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ApplicationChart;
