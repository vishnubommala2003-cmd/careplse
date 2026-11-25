import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import NurseSidebar from './NurseSidebar';
import NurseHeader from './NurseHeader';
import './NurseLayout.css';

export function NurseLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className={`nurse-app-layout ${sidebarCollapsed ? 'layout-sidebar-collapsed' : ''}`}>
      {/* Mobile Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="nurse-mobile-backdrop"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Fixed Sidebar */}
      <NurseSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        isMobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Container */}
      <div className="nurse-main-wrapper">
        <NurseHeader onOpenMobile={() => setMobileSidebarOpen(true)} />

        <main className="nurse-page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default NurseLayout;
