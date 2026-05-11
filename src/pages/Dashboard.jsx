import React from 'react';
import ErrorBoundary from '../components/ErrorBoundary';
import StatCards from '../components/StatCards';
import VisitorInsights from '../components/VisitorInsights';
import TotalRevenue from '../components/TotalRevenue';
import CustomerSatisfaction from '../components/CustomerSatisfaction';
import TargetVsReality from '../components/TargetVsReality';
import TopProducts from '../components/TopProducts';
import SalesMappingByCountry from '../components/SalesMappingByCountry';
import VolumeVsServiceLevel from '../components/VolumeVsServiceLevel';
import UsersTable from '../components/UsersTable';

const Dashboard = () => {
  return (
    <div className="space-y-5">

      {/* Row 1: Stats + Visitor Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <ErrorBoundary><StatCards /></ErrorBoundary>
        </div>
        <div>
          <ErrorBoundary><VisitorInsights /></ErrorBoundary>
        </div>
      </div>

      {/* Row 2: Total Revenue + Customer Satisfaction + Target vs Reality */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <ErrorBoundary><TotalRevenue /></ErrorBoundary>
        </div>
        <div>
          <ErrorBoundary><CustomerSatisfaction /></ErrorBoundary>
        </div>
        <div>
          <ErrorBoundary><TargetVsReality /></ErrorBoundary>
        </div>
      </div>

      {/* Row 3: Top Products + Sales Map + Volume vs Service */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <ErrorBoundary><TopProducts /></ErrorBoundary>
        </div>
        <div>
          <ErrorBoundary><SalesMappingByCountry /></ErrorBoundary>
        </div>
        <div>
          <ErrorBoundary><VolumeVsServiceLevel /></ErrorBoundary>
        </div>
      </div>

      {/* Row 4: Users Table (API Integration) */}
      <ErrorBoundary><UsersTable /></ErrorBoundary>

    </div>
  );
};

export default Dashboard;
