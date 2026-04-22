import React from 'react';
import { Layout } from '../components/Layout/Layout';
import { DocumentGrid } from '../components/Documents/DocumentGrid';

export const DashboardPage: React.FC = () => {
  return (
    <Layout>
      <DocumentGrid />
    </Layout>
  );
};