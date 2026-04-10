import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const UsageChart = ({ units }) => {
  const data = [
    { name: 'Your Usage', value: units, color: '#f97316' },
    { name: 'Average (Similar)', value: 280, color: '#10b981' },
    { name: 'Efficient Range', value: 200, color: '#3b82f6' },
  ];
  
  return (
    <div className="card mb-5">
      <h3 className="font-semibold mb-3">📈 Usage Comparison</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" unit=" kWh" />
            <YAxis type="category" dataKey="name" width={120} />
            <Tooltip formatter={(value) => `${value} kWh`} />
            <Bar dataKey="value" radius={[0, 8, 8, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-gray-500 text-center mt-3">
        *Based on average household consumption in UP
      </p>
    </div>
  );
};

export default UsageChart;