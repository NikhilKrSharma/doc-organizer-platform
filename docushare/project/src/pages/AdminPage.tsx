import React from 'react';
import { Link } from 'react-router-dom';

const AdminPage: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Portal</h1>
      <ul className="list-disc pl-5">
        <li>
          <Link to="/admin/dashboard" className="text-blue-500 hover:underline">
            Admin Dashboard
          </Link>
        </li>
        <li>
          <Link to="/admin/users" className="text-blue-500 hover:underline">
            User Management
          </Link>
        </li>
        <li>
          <Link to="/admin/system" className="text-blue-500 hover:underline">
            System Monitoring
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminPage;