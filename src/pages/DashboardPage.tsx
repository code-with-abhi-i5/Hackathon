import React, { useState, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  StatCard,
  ComplaintsCard,
  QuickActionsCard,
  NotificationsCard,
  ProfileCard,
} from '@/components/dashboard';
import {
  MOCK_USER,
  MOCK_COMPLAINTS,
  MOCK_DASHBOARD_STATS,
  MOCK_NOTIFICATIONS,
  MOCK_RTI_REQUESTS,
  MOCK_LAND_RECORDS,
} from '@/services/mock.data';
import {
  AlertCircle,
  FileText,
  MapPin,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';

export function DashboardPage() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Calculate stats
  const stats = useMemo(() => {
    return {
      totalComplaints: MOCK_COMPLAINTS.length,
      openComplaints: MOCK_COMPLAINTS.filter((c) => c.status === 'Open').length,
      inProgressComplaints: MOCK_COMPLAINTS.filter((c) => c.status === 'In Progress').length,
      resolvedComplaints: MOCK_COMPLAINTS.filter((c) => c.status === 'Resolved').length,
      pendingRTI: MOCK_RTI_REQUESTS.filter((r) => r.status === 'Under Review').length,
      approvedRTI: MOCK_RTI_REQUESTS.filter((r) => r.status === 'Approved').length,
      properties: MOCK_LAND_RECORDS.length,
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="rounded-lg p-2 hover:bg-slate-700 lg:hidden"
              >
                {sidebarOpen ? (
                  <X className="h-6 w-6 text-slate-300" />
                ) : (
                  <Menu className="h-6 w-6 text-slate-300" />
                )}
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Civic Hub</h1>
                <p className="text-xs text-slate-400">Citizen Services Portal</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-white">
                  {user?.first_name || 'Citizen'}
                </p>
                <p className="text-xs text-slate-400">Welcome back</p>
              </div>
              <button
                onClick={logout}
                className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500/20 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white">Dashboard</h2>
          <p className="text-sm text-slate-400">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Complaints"
            value={stats.totalComplaints}
            subtitle={`${stats.inProgressComplaints} in progress`}
            trend={12}
            icon={<AlertCircle className="h-6 w-6" />}
            color="red"
          />
          <StatCard
            title="Open Issues"
            value={stats.openComplaints}
            subtitle="Awaiting resolution"
            icon={<Clock className="h-6 w-6" />}
            color="orange"
          />
          <StatCard
            title="Resolved"
            value={stats.resolvedComplaints}
            subtitle={`${Math.round((stats.resolvedComplaints / stats.totalComplaints) * 100)}% resolution rate`}
            trend={8}
            icon={<CheckCircle className="h-6 w-6" />}
            color="green"
          />
          <StatCard
            title="RTI Requests"
            value={stats.approvedRTI + stats.pendingRTI}
            subtitle={`${stats.pendingRTI} pending`}
            icon={<FileText className="h-6 w-6" />}
            color="blue"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <QuickActionsCard />

            {/* Recent Complaints */}
            <ComplaintsCard complaints={MOCK_COMPLAINTS} limit={6} />

            {/* Additional Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <StatCard
                title="Land Records"
                value={stats.properties}
                subtitle="Properties on file"
                icon={<MapPin className="h-6 w-6" />}
                color="green"
              />
              <StatCard
                title="Pending RTI"
                value={stats.pendingRTI}
                subtitle={`${stats.approvedRTI} approved`}
                icon={<Zap className="h-6 w-6" />}
                color="purple"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Profile Card */}
            <ProfileCard user={MOCK_USER} />

            {/* Notifications */}
            <NotificationsCard notifications={MOCK_NOTIFICATIONS} limit={5} />

            {/* Stats */}
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <BarChart3 className="h-5 w-5 text-slate-400" />
                Quick Stats
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Member Since</span>
                  <span className="font-medium text-white">Jan 2024</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700/50 pt-3">
                  <span className="text-slate-400">Total Files</span>
                  <span className="font-medium text-white">
                    {stats.totalComplaints + stats.properties}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700/50 pt-3">
                  <span className="text-slate-400">Help Requests</span>
                  <span className="font-medium text-white">12</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700/50 pt-3">
                  <span className="text-slate-400">Account Status</span>
                  <span className="font-medium text-green-400">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-800/50 backdrop-blur-sm mt-16 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
          <p>© 2026 Civic Hub - Citizen Services Portal. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">
              Help
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-slate-300 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
