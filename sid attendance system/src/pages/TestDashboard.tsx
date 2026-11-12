import React from 'react';

const TestDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Test Dashboard</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-lg">Dashboard is loading successfully! ✅</p>
          <p className="text-gray-600 mt-2">This confirms the routing is working.</p>
        </div>
      </div>
    </div>
  );
};

export default TestDashboard;
