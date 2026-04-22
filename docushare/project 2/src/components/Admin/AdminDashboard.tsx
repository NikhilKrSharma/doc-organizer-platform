import React, { useState } from 'react';
import { Users, Activity, TrendingUp, Settings, UserCheck, Shield, AlertTriangle, Clock } from 'lucide-react';
import { UserManagement } from './UserManagement';

type AdminView = 'analytics' | 'users';

export const AdminDashboard: React.FC = () => {
  const [currentView, setCurrentView] = useState<AdminView>('analytics');

  const stats = [
    { label: 'Total Users', value: '1,234', icon: Users, color: 'blue', change: '+12%' },
    { label: 'Active Sessions', value: '456', icon: Activity, color: 'green', change: '+8%' },
    { label: 'Security Alerts', value: '3', icon: AlertTriangle, color: 'red', change: '-25%' },
    { label: 'System Uptime', value: '99.9%', icon: TrendingUp, color: 'purple', change: '+0.1%' },
  ];

  const recentActivity = [
    { user: 'john.doe@example.com', action: 'User login', details: 'Successful login from New York', time: '2 minutes ago', type: 'login' },
    { user: 'jane.smith@example.com', action: 'Account created', details: 'New user registration', time: '5 minutes ago', type: 'registration' },
    { user: 'mike.johnson@example.com', action: 'Password reset', details: 'Password reset requested', time: '8 minutes ago', type: 'security' },
    { user: 'sarah.wilson@example.com', action: 'Profile updated', details: 'User profile information changed', time: '12 minutes ago', type: 'profile' },
    { user: 'admin@docushare.com', action: 'User blacklisted', details: 'Suspicious user account restricted', time: '15 minutes ago', type: 'admin' },
  ];

  const systemMetrics = [
    { name: 'Server Response Time', value: '45ms', status: 'good' },
    { name: 'Database Performance', value: '98%', status: 'excellent' },
    { name: 'Storage Usage', value: '67%', status: 'good' },
    { name: 'API Rate Limit', value: '23%', status: 'excellent' },
  ];

  return (
    <div>
      {/* Navigation Tabs */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Console</h1>
            <p className="text-gray-600">Monitor platform activity and manage users</p>
          </div>
          <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-lg p-1 border border-white/30 shadow-sm">
            <button
              onClick={() => setCurrentView('analytics')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                currentView === 'analytics'
                  ? 'bg-blue-600 text-white shadow-md scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              <Activity className="h-4 w-4" />
              <span>Analytics</span>
            </button>
            <button
              onClick={() => setCurrentView('users')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                currentView === 'users'
                  ? 'bg-blue-600 text-white shadow-md scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              <UserCheck className="h-4 w-4" />
              <span>User Management</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content based on current view */}
      {currentView === 'users' ? (
        <UserManagement />
      ) : (
        <div>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              const colorClasses = {
                blue: 'bg-blue-500 text-blue-600',
                green: 'bg-green-500 text-green-600',
                purple: 'bg-purple-500 text-purple-600',
                red: 'bg-red-500 text-red-600',
              };

              return (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6 hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                        <span className="text-sm text-gray-500 ml-1">vs last month</span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses].replace('text-', 'bg-').replace('-600', '-100')}`}>
                      <Icon className={`h-6 w-6 ${colorClasses[stat.color as keyof typeof colorClasses].split(' ')[1]}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Activity */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-gray-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => {
                    const getActivityIcon = (type: string) => {
                      switch (type) {
                        case 'login': return <Users className="h-4 w-4 text-green-500" />;
                        case 'registration': return <UserCheck className="h-4 w-4 text-blue-500" />;
                        case 'security': return <Shield className="h-4 w-4 text-orange-500" />;
                        case 'profile': return <Settings className="h-4 w-4 text-purple-500" />;
                        case 'admin': return <AlertTriangle className="h-4 w-4 text-red-500" />;
                        default: return <Activity className="h-4 w-4 text-gray-500" />;
                      }
                    };

                    return (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900">
                            <span className="font-medium">{activity.user}</span> {activity.action.toLowerCase()}
                          </p>
                          <p className="text-sm text-gray-600">{activity.details}</p>
                          <p className="text-xs text-gray-500 flex items-center mt-1">
                            <Clock className="h-3 w-3 mr-1" />
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* System Metrics */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-gray-600" />
                  <h2 className="text-lg font-semibold text-gray-900">System Performance</h2>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {systemMetrics.map((metric, index) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case 'excellent': return 'text-green-600 bg-green-100';
                        case 'good': return 'text-blue-600 bg-blue-100';
                        case 'warning': return 'text-orange-600 bg-orange-100';
                        case 'critical': return 'text-red-600 bg-red-100';
                        default: return 'text-gray-600 bg-gray-100';
                      }
                    };

                    return (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{metric.name}</p>
                          <p className="text-lg font-bold text-gray-900">{metric.value}</p>
                        </div>
                        <div className="flex items-center">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(metric.status)}`}>
                            {metric.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Security Alerts Section */}
          <div className="mt-8 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <h2 className="text-lg font-semibold text-gray-900">Security Alerts</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    <div>
                      <p className="text-sm font-medium text-red-800">Suspicious login attempt detected</p>
                      <p className="text-xs text-red-600">Multiple failed login attempts from IP: 192.168.1.999</p>
                    </div>
                  </div>
                  <span className="text-xs text-red-600">5 min ago</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-orange-500" />
                    <div>
                      <p className="text-sm font-medium text-orange-800">High storage usage warning</p>
                      <p className="text-xs text-orange-600">System storage is at 85% capacity</p>
                    </div>
                  </div>
                  <span className="text-xs text-orange-600">1 hour ago</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Settings className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium text-blue-800">System maintenance scheduled</p>
                      <p className="text-xs text-blue-600">Scheduled maintenance window: Tonight 2:00 AM - 4:00 AM</p>
                    </div>
                  </div>
                  <span className="text-xs text-blue-600">2 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};