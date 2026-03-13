import React from 'react';
import { useAuth } from '../context/AuthContext';
import OwnerDashboard from './dashboards/OwnerDashboard';
import SalesDashboard from './dashboards/SalesDashboard';
import StaffDashboard from './dashboards/StaffDashboard';

const DashboardManager = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case 'Owner':
      return <OwnerDashboard />;
    case 'Sales':
      return <SalesDashboard />;
    case 'Staff':
      return <StaffDashboard />;
    default:
      return <OwnerDashboard />; // Fallback
  }
};

export default DashboardManager;
