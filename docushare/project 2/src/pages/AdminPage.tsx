import React from 'react';
import { Layout } from '../components/Layout/Layout';
import { AdminDashboard } from '../components/Admin/AdminDashboard';

export const AdminPage: React.FC = () => {
  return (
    <Layout>
      <div className="relative">
        {/* Glass Effect Container */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg"></div>
        <div className="relative p-6">
          <AdminDashboard />
        </div>
      </div>
    </Layout>
  );
};