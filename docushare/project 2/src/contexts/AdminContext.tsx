import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, LoginRecord, AdminContextType } from '../types';

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [blacklistedEmails, setBlacklistedEmails] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock user data with login history
  useEffect(() => {
    const mockUsers: User[] = [
      {
        id: '1',
        email: 'admin@docushare.com',
        name: 'Admin User',
        role: 'admin',
        createdAt: new Date(Date.now() - 86400000 * 30),
        lastLogin: new Date(Date.now() - 3600000),
        loginLocation: 'New York, NY, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '1',
            timestamp: new Date(Date.now() - 3600000),
            location: 'New York, NY, USA',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            success: true,
          },
          {
            id: '2',
            timestamp: new Date(Date.now() - 86400000),
            location: 'New York, NY, USA',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            success: true,
          },
        ],
      },
      {
        id: '2',
        email: 'john.doe@company.com',
        name: 'John Doe',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 15),
        lastLogin: new Date(Date.now() - 7200000),
        loginLocation: 'San Francisco, CA, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '3',
            timestamp: new Date(Date.now() - 7200000),
            location: 'San Francisco, CA, USA',
            ipAddress: '10.0.0.50',
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
            success: true,
          },
        ],
      },
      {
        id: '3',
        email: 'jane.smith@techcorp.com',
        name: 'Jane Smith',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 10),
        lastLogin: new Date(Date.now() - 10800000),
        loginLocation: 'Austin, TX, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '4',
            timestamp: new Date(Date.now() - 10800000),
            location: 'Austin, TX, USA',
            ipAddress: '172.16.0.25',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            success: true,
          },
        ],
      },
      {
        id: '4',
        email: 'mike.johnson@startup.io',
        name: 'Mike Johnson',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 7),
        lastLogin: new Date(Date.now() - 14400000),
        loginLocation: 'Seattle, WA, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '5',
            timestamp: new Date(Date.now() - 14400000),
            location: 'Seattle, WA, USA',
            ipAddress: '203.0.113.10',
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
            success: true,
          },
        ],
      },
      {
        id: '5',
        email: 'sarah.wilson@agency.com',
        name: 'Sarah Wilson',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 5),
        lastLogin: new Date(Date.now() - 18000000),
        loginLocation: 'Miami, FL, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '6',
            timestamp: new Date(Date.now() - 18000000),
            location: 'Miami, FL, USA',
            ipAddress: '198.51.100.42',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            success: true,
          },
        ],
      },
      {
        id: '6',
        email: 'alex.brown@consulting.com',
        name: 'Alex Brown',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 3),
        lastLogin: new Date(Date.now() - 21600000),
        loginLocation: 'Chicago, IL, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '7',
            timestamp: new Date(Date.now() - 21600000),
            location: 'Chicago, IL, USA',
            ipAddress: '192.0.2.15',
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
            success: true,
          },
        ],
      },
      {
        id: '7',
        email: 'emily.davis@nonprofit.org',
        name: 'Emily Davis',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 2),
        lastLogin: new Date(Date.now() - 25200000),
        loginLocation: 'Boston, MA, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '8',
            timestamp: new Date(Date.now() - 25200000),
            location: 'Boston, MA, USA',
            ipAddress: '203.0.113.75',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            success: true,
          },
        ],
      },
      {
        id: '8',
        email: 'david.lee@finance.com',
        name: 'David Lee',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 1),
        lastLogin: new Date(Date.now() - 28800000),
        loginLocation: 'Los Angeles, CA, USA',
        isBlacklisted: false,
        loginHistory: [
          {
            id: '9',
            timestamp: new Date(Date.now() - 28800000),
            location: 'Los Angeles, CA, USA',
            ipAddress: '198.51.100.88',
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
            success: true,
          },
        ],
      },
      {
        id: '9',
        email: 'spam@malicious.com',
        name: 'Suspicious User',
        role: 'user',
        createdAt: new Date(Date.now() - 86400000 * 20),
        lastLogin: new Date(Date.now() - 86400000 * 15),
        loginLocation: 'Unknown Location',
        isBlacklisted: true,
        blacklistedAt: new Date(Date.now() - 86400000 * 10),
        blacklistedBy: '1',
        loginHistory: [
          {
            id: '10',
            timestamp: new Date(Date.now() - 86400000 * 15),
            location: 'Unknown Location',
            ipAddress: '192.0.2.99',
            userAgent: 'Suspicious Bot/1.0',
            success: false,
          },
        ],
      },
    ];

    setUsers(mockUsers);
    setBlacklistedEmails(['spam@example.com', 'malicious@domain.com']);
  }, []);

  const addUser = (user: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...user,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    };
    setUsers(prev => [newUser, ...prev]);
  };

  const removeUser = (userId: string) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
  };

  const blacklistUser = (userId: string, reason?: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { 
            ...user, 
            isBlacklisted: true, 
            blacklistedAt: new Date(),
            blacklistedBy: '1' // Current admin user ID
          }
        : user
    ));
  };

  const unblacklistUser = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { 
            ...user, 
            isBlacklisted: false, 
            blacklistedAt: undefined,
            blacklistedBy: undefined
          }
        : user
    ));
  };

  const blacklistEmail = (email: string) => {
    setBlacklistedEmails(prev => [...prev, email]);
  };

  const unblacklistEmail = (email: string) => {
    setBlacklistedEmails(prev => prev.filter(e => e !== email));
  };

  const getUserLoginHistory = (userId: string): LoginRecord[] => {
    const user = users.find(u => u.id === userId);
    return user?.loginHistory || [];
  };

  const value: AdminContextType = {
    users,
    blacklistedEmails,
    addUser,
    removeUser,
    blacklistUser,
    unblacklistUser,
    blacklistEmail,
    unblacklistEmail,
    getUserLoginHistory,
    isLoading,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};