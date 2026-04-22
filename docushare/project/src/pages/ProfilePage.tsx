import React from 'react';
import { Layout } from '../components/Layout/Layout';
import { ProfileSettings } from '../components/Profile/ProfileSettings';

export const ProfilePage: React.FC = () => {
  return (
    <Layout>
      <div className="relative min-h-screen">
        {/* Full Screen Glass Effect Container */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-sm border border-white/20 shadow-lg"></div>
        <div className="relative p-6">
          <ProfileSettings />
        </div>
      </div>
    </Layout>
  );
};