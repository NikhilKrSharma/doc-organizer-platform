import React from 'react';

const SystemMonitoring: React.FC = () => {
  const metrics = [
    { name: 'Server Response Time', value: '45ms', status: 'Good' },
    { name: 'Database Performance', value: '98%', status: 'Excellent' },
    { name: 'Storage Usage', value: '67%', status: 'Good' },
    { name: 'API Rate Limit', value: '23%', status: 'Excellent' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Excellent':
        return 'text-green-600';
      case 'Good':
        return 'text-blue-600';
      case 'Warning':
        return 'text-orange-600';
      case 'Critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">System Monitoring</h1>
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-white"
          >
            <div>
              <p className="text-sm font-medium text-gray-600">{metric.name}</p>
              <p className="text-lg font-bold text-gray-900">{metric.value}</p>
            </div>
            <span className={`text-sm font-medium ${getStatusColor(metric.status)}`}>
              {metric.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemMonitoring;
