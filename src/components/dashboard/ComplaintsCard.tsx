import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Circle } from 'lucide-react';

interface Complaint {
  id: number;
  title: string;
  category: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  created_at: string;
  updated_at: string;
}

interface ComplaintsCardProps {
  complaints: Complaint[];
  limit?: number;
}

const statusColors = {
  Open: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  'In Progress': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Resolved: 'bg-green-500/10 text-green-400 border-green-500/20',
};

const priorityColors = {
  Low: 'text-slate-400',
  Medium: 'text-orange-400',
  High: 'text-red-400',
};

export function ComplaintsCard({ complaints, limit = 5 }: ComplaintsCardProps) {
  const displayComplaints = complaints.slice(0, limit);

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm">
      <div className="border-b border-slate-700 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Recent Complaints</h3>
          <Link
            to="/dashboard/complaints"
            className="flex items-center text-sm text-blue-400 hover:text-blue-300"
          >
            View All
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="divide-y divide-slate-700">
        {displayComplaints.length > 0 ? (
          displayComplaints.map((complaint) => (
            <Link
              key={complaint.id}
              to={`/dashboard/complaints/${complaint.id}`}
              className="block p-4 transition-colors hover:bg-slate-700/50"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{complaint.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{complaint.category}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs ${statusColors[complaint.status]}`}
                    >
                      <Circle className="h-1.5 w-1.5" />
                      {complaint.status}
                    </span>
                    <span
                      className={`text-xs font-medium ${priorityColors[complaint.priority]}`}
                    >
                      {complaint.priority}
                    </span>
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  <p className="text-xs text-slate-500">
                    {new Date(complaint.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="p-6 text-center">
            <p className="text-slate-400">No complaints found</p>
          </div>
        )}
      </div>

      {complaints.length > limit && (
        <div className="border-t border-slate-700 p-4 text-center">
          <Link
            to="/dashboard/complaints"
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            View all {complaints.length} complaints
          </Link>
        </div>
      )}
    </div>
  );
}
