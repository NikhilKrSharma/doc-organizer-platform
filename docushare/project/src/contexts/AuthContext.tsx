import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthContextType } from '../types';
import UserModel from '../models/User';
import bcrypt from 'bcrypt';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('docushare_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      // Convert date strings back to Date objects
      if (parsedUser.createdAt) parsedUser.createdAt = new Date(parsedUser.createdAt);
      if (parsedUser.dateOfBirth) parsedUser.dateOfBirth = new Date(parsedUser.dateOfBirth);
      setUser(parsedUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Fetch user from the database
      const userRecord = await UserModel.findOne({ where: { email } });
      if (!userRecord) {
        throw new Error('User not found');
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, userRecord.password);
      if (!isPasswordValid) {
        throw new Error('Invalid credentials');
      }

      // Create user object
      const loggedInUser: User = {
        id: userRecord.id.toString(),
        email: userRecord.email,
        name: userRecord.username,
        role: userRecord.role as 'user' | 'admin', // Explicitly cast role
        createdAt: userRecord.createdAt || new Date(), // Fallback to current date
      };

      setUser(loggedInUser);
      localStorage.setItem('docushare_user', JSON.stringify(loggedInUser));
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message || 'Login failed');
      } else {
        throw new Error('An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, _password: string, name: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role: 'user',
        createdAt: new Date(),
      };
      
      setUser(mockUser);
      localStorage.setItem('docushare_user', JSON.stringify(mockUser));
    } catch (error) {
      throw new Error('Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<User>): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (user) {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('docushare_user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      throw new Error('Profile update failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('docushare_user');
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    updateProfile,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};