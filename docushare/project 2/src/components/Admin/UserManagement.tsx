import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  UserX, 
  Shield, 
  ShieldOff, 
  MapPin, 
  Clock, 
  Eye, 
  AlertTriangle,
  Plus,
  Mail,
  Calendar,
  Globe,
  Smartphone,
  FileText,
  BarChart3
} from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';
import { useDocuments } from '../../contexts/DocumentContext';
import { User } from '../../types';

export const UserManagement: React.FC = () => {
  const { users, blacklistedEmails, removeUser, blacklistUser, unblacklistUser, blacklistEmail, unblacklistEmail } = useAdmin();
  const { documents } = useDocuments();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'blacklisted'>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showBlacklistModal, setShowBlacklistModal] = useState(false);
  const [showEmailBlacklistModal, setShowEmailBlacklistModal] = useState(false);
  const [newBlacklistEmail, setNewBlacklistEmail] = useState('');
  const [showRemoveConfirm, setShowRemoveConfirm] = useState<string | null>(null);

  // Get document count for a user (without exposing document content)
  const getUserDocumentCount = (userId: string) => {
    return documents.filter(doc => doc.uploadedBy === userId && !doc.isDeleted).length;
  };

  // Get total storage used by user (in bytes)
  const getUserStorageUsed = (userId: string) => {
    return documents
      .filter(doc => doc.uploadedBy === userId && !doc.isDeleted)
      .reduce((total, doc) => total + doc.size, 0);
  };

  // Format bytes to human readable
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'active' && !user.isBlacklisted) ||
                         (filterStatus === 'blacklisted' && user.isBlacklisted);
    
    return matchesSearch && matchesFilter;
  });

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleBlacklistUser = (userId: string) => {
    blacklistUser(userId);
    setShowBlacklistModal(false);
  };

  const handleAddEmailBlacklist = () => {
    if (newBlacklistEmail.trim()) {
      blacklistEmail(newBlacklistEmail.trim());
      setNewBlacklistEmail('');
      setShowEmailBlacklistModal(false);
    }
  };

  const handleRemoveUser = (userId: string) => {
    removeUser(userId);
    setShowRemoveConfirm(null);
  };

  // Calculate platform statistics
  const totalDocuments = documents.filter(doc => !doc.isDeleted).length;
  const totalStorage = documents
    .filter(doc => !doc.isDeleted)
    .reduce((total, doc) => total + doc.size, 0);

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
            <p className="text-gray-600">Manage users, monitor activity, and control access</p>
          </div>
          <button
            onClick={() => setShowEmailBlacklistModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-300 shadow-md"
          >
            <Shield className="h-4 w-4" />
            <span>Manage Email Blacklist</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{users.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-gray-900">{users.filter(u => !u.isBlacklisted).length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-red-100">
                <UserX className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Blacklisted</p>
                <p className="text-2xl font-bold text-gray-900">{users.filter(u => u.isBlacklisted).length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-purple-100">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Documents</p>
                <p className="text-2xl font-bold text-gray-900">{totalDocuments}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-orange-100">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Storage</p>
                <p className="text-2xl font-bold text-gray-900">{formatBytes(totalStorage)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search users by name or email..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'blacklisted')}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none min-w-40"
              >
                <option value="all">All Users</option>
                <option value="active">Active Users</option>
                <option value="blacklisted">Blacklisted</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50/80">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Documents
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Storage Used
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Login
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/60 divide-y divide-gray-200">
                {filteredUsers.map((user) => {
                  const documentCount = getUserDocumentCount(user.id);
                  const storageUsed = getUserStorageUsed(user.id);
                  
                  return (
                    <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            {user.profileImage ? (
                              <img
                                className="h-10 w-10 rounded-full object-cover"
                                src={user.profileImage}
                                alt={user.name}
                              />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <Users className="h-5 w-5 text-blue-600" />
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.role === 'admin' 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="font-medium">{documentCount}</span>
                          <span className="text-gray-500 ml-1">files</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <BarChart3 className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="font-medium">{formatBytes(storageUsed)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user.lastLogin ? (
                          <div>
                            <div>{getTimeAgo(user.lastLogin)}</div>
                            <div className="text-xs text-gray-500">{formatDate(user.lastLogin)}</div>
                          </div>
                        ) : (
                          <span className="text-gray-400">Never</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="truncate max-w-24">{user.loginLocation || 'Unknown'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {user.isBlacklisted ? (
                          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Blacklisted
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            <Shield className="h-3 w-3 mr-1" />
                            Active
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="text-blue-600 hover:text-blue-900 hover:scale-110 transition-all duration-200"
                            title="View details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          
                          {user.isBlacklisted ? (
                            <button
                              onClick={() => unblacklistUser(user.id)}
                              className="text-green-600 hover:text-green-900 hover:scale-110 transition-all duration-200"
                              title="Unblacklist user"
                            >
                              <ShieldOff className="h-4 w-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setSelectedUser(user);
                                setShowBlacklistModal(true);
                              }}
                              className="text-orange-600 hover:text-orange-900 hover:scale-110 transition-all duration-200"
                              title="Blacklist user"
                            >
                              <Shield className="h-4 w-4" />
                            </button>
                          )}
                          
                          <button
                            onClick={() => setShowRemoveConfirm(user.id)}
                            className="text-red-600 hover:text-red-900 hover:scale-110 transition-all duration-200"
                            title="Remove user"
                          >
                            <UserX className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Blacklisted Emails Section */}
        {blacklistedEmails.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/30 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Blacklisted Email Domains</h3>
            <div className="flex flex-wrap gap-2">
              {blacklistedEmails.map((email, index) => (
                <div key={index} className="flex items-center bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                  <Mail className="h-3 w-3 mr-1" />
                  {email}
                  <button
                    onClick={() => unblacklistEmail(email)}
                    className="ml-2 text-red-600 hover:text-red-800"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {selectedUser && !showBlacklistModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">User Details</h3>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              {/* User Info */}
              <div className="flex items-center space-x-4">
                {selectedUser.profileImage ? (
                  <img
                    className="h-16 w-16 rounded-full object-cover"
                    src={selectedUser.profileImage}
                    alt={selectedUser.name}
                  />
                ) : (
                  <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                )}
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">{selectedUser.name}</h4>
                  <p className="text-gray-600">{selectedUser.email}</p>
                  <p className="text-sm text-gray-500">
                    Member since {formatDate(selectedUser.createdAt)}
                  </p>
                </div>
              </div>

              {/* Usage Statistics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-8 w-8 text-blue-600 mr-3" />
                    <div>
                      <p className="text-2xl font-bold text-blue-900">{getUserDocumentCount(selectedUser.id)}</p>
                      <p className="text-sm text-blue-700">Documents</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <BarChart3 className="h-8 w-8 text-purple-600 mr-3" />
                    <div>
                      <p className="text-2xl font-bold text-purple-900">{formatBytes(getUserStorageUsed(selectedUser.id))}</p>
                      <p className="text-sm text-purple-700">Storage Used</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <div className="mt-1">
                    {selectedUser.isBlacklisted ? (
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-red-100 text-red-800">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        Blacklisted
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
                        <Shield className="h-4 w-4 mr-1" />
                        Active
                      </span>
                    )}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <div className="mt-1">
                    <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                      selectedUser.role === 'admin' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedUser.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Login Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Last Login</label>
                  <div className="mt-1 flex items-center text-sm text-gray-900">
                    <Clock className="h-4 w-4 mr-2 text-gray-400" />
                    {selectedUser.lastLogin ? formatDate(selectedUser.lastLogin) : 'Never'}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Login Location</label>
                  <div className="mt-1 flex items-center text-sm text-gray-900">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    {selectedUser.loginLocation || 'Unknown'}
                  </div>
                </div>
              </div>

              {/* Login History */}
              {selectedUser.loginHistory && selectedUser.loginHistory.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Recent Login History</label>
                  <div className="space-y-2">
                    {selectedUser.loginHistory.slice(0, 5).map((login) => (
                      <div key={login.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-2 h-2 rounded-full ${login.success ? 'bg-green-500' : 'bg-red-500'}`}></div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{formatDate(login.timestamp)}</p>
                            <p className="text-xs text-gray-500">{login.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">{login.ipAddress}</p>
                          <p className="text-xs text-gray-400 truncate max-w-32">{login.userAgent.split(' ')[0]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Blacklist Confirmation Modal */}
      {showBlacklistModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Blacklist User</h3>
                  <p className="text-sm text-gray-600">This action will restrict user access</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6">
                Are you sure you want to blacklist <strong>{selectedUser.name}</strong>? 
                This will prevent them from accessing the platform.
              </p>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowBlacklistModal(false);
                    setSelectedUser(null);
                  }}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleBlacklistUser(selectedUser.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Blacklist User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Email Blacklist Modal */}
      {showEmailBlacklistModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Email to Blacklist</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address or Domain
                </label>
                <input
                  type="email"
                  value={newBlacklistEmail}
                  onChange={(e) => setNewBlacklistEmail(e.target.value)}
                  placeholder="user@domain.com or @domain.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowEmailBlacklistModal(false);
                    setNewBlacklistEmail('');
                  }}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddEmailBlacklist}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Add to Blacklist
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Remove User Confirmation */}
      {showRemoveConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <UserX className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Remove User</h3>
                  <p className="text-sm text-gray-600">This action cannot be undone</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6">
                Are you sure you want to permanently remove this user? All their data will be deleted.
              </p>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowRemoveConfirm(null)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleRemoveUser(showRemoveConfirm)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Remove User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};