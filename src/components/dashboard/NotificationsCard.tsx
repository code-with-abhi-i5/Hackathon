import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Bell, ChevronRight } from 'lucide-react';

interface Notification {
  id: number;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

interface NotificationsCardProps {
  notifications: Notification[];
  limit?: number;
}

const typeIcons = {
  complaint_update: '📋',
  rti_approved: '✓',
  system: '⚙️',
  complaint_resolved: '✅',
};

export function NotificationsCard({
  notifications,
  limit = 4,
}: NotificationsCardProps) {
  const displayNotifications = notifications.slice(0, limit);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm">
      <div className="border-b border-slate-700 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Notifications</h3>
            {unreadCount > 0 && (
              <span className="ml-2 inline-flex items-center justify-center rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                {unreadCount}
              </span>
            )}
          </div>
          <Link to="/dashboard/notifications" className="text-sm text-blue-400 hover:text-blue-300">
            View All
          </Link>
        </div>
      </div>

      <div className="divide-y divide-slate-700">
        {displayNotifications.length > 0 ? (
          displayNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 transition-colors hover:bg-slate-700/50 ${
                !notification.read ? 'bg-slate-700/30' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0 text-xl">
                  {typeIcons[notification.type as keyof typeof typeIcons] || '📌'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white">{notification.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{notification.message}</p>
                  <p className="mt-2 text-xs text-slate-500">{formatTime(notification.created_at)}</p>
                </div>
                {!notification.read && (
                  <div className="mt-1 flex-shrink-0 h-2 w-2 rounded-full bg-blue-500" />
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="p-6 text-center">
            <p className="text-slate-400">No notifications</p>
          </div>
        )}
      </div>

      {notifications.length > limit && (
        <div className="border-t border-slate-700 p-4 text-center">
          <Link
            to="/dashboard/notifications"
            className="flex items-center justify-center gap-1 text-sm text-blue-400 hover:text-blue-300"
          >
            View all notifications
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
