import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, ChevronLeft, Circle } from 'lucide-react';
import { MOCK_COMPLAINTS } from '@/services/mock.data';

export function ComplaintsListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');

  // Filter complaints
  const filteredComplaints = useMemo(() => {
    let result = MOCK_COMPLAINTS;

    if (searchTerm) {
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'All') {
      result = result.filter((c) => c.status === filterStatus);
    }

    if (filterPriority !== 'All') {
      result = result.filter((c) => c.priority === filterPriority);
    }

    return result;
  }, [searchTerm, filterStatus, filterPriority]);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="rounded-lg p-2 hover:bg-slate-700 transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-slate-300" />
              </Link>
              <h1 className="text-2xl font-bold text-white">All Complaints</h1>
            </div>
            <Link
              to="/dashboard/complaints/new"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              New Complaint
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search complaints..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800/50 py-2 pl-10 pr-4 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-400">Status:</span>
            </div>
            {['All', 'Open', 'In Progress', 'Resolved'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`rounded-full px-4 py-1 text-sm font-medium transition-colors ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {status}
              </button>
            ))}

            <div className="flex items-center gap-2 ml-4">
              <span className="text-sm text-slate-400">Priority:</span>
            </div>
            {['All', 'Low', 'Medium', 'High'].map((priority) => (
              <button
                key={priority}
                onClick={() => setFilterPriority(priority)}
                className={`rounded-full px-4 py-1 text-sm font-medium transition-colors ${
                  filterPriority === priority
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {priority}
              </button>
            ))}
          </div>
        </div>

        {/* Complaints List */}
        <div className="space-y-3">
          {filteredComplaints.length > 0 ? (
            filteredComplaints.map((complaint) => (
              <Link
                key={complaint.id}
                to={`/dashboard/complaints/${complaint.id}`}
                className="block rounded-lg border border-slate-700 bg-slate-800/50 p-4 hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {complaint.image_url && (
                          <img
                            src={complaint.image_url}
                            alt={complaint.title}
                            className="h-12 w-12 rounded object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{complaint.title}</h3>
                        <p className="text-sm text-slate-400">{complaint.description}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          Location: {complaint.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${statusColors[complaint.status as keyof typeof statusColors]}`}
                      >
                        <Circle className="h-1.5 w-1.5" />
                        {complaint.status}
                      </span>
                      <span
                        className={`text-xs font-medium ${priorityColors[complaint.priority as keyof typeof priorityColors]}`}
                      >
                        {complaint.priority}
                      </span>
                      <p className="text-xs text-slate-500">
                        #{complaint.id}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-8 text-center">
              <p className="text-slate-400">No complaints found matching your filters</p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-4 gap-4">
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4 text-center">
            <p className="text-2xl font-bold text-white">{MOCK_COMPLAINTS.length}</p>
            <p className="text-xs text-slate-400">Total</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4 text-center">
            <p className="text-2xl font-bold text-yellow-400">
              {MOCK_COMPLAINTS.filter((c) => c.status === 'Open').length}
            </p>
            <p className="text-xs text-slate-400">Open</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4 text-center">
            <p className="text-2xl font-bold text-blue-400">
              {MOCK_COMPLAINTS.filter((c) => c.status === 'In Progress').length}
            </p>
            <p className="text-xs text-slate-400">In Progress</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4 text-center">
            <p className="text-2xl font-bold text-green-400">
              {MOCK_COMPLAINTS.filter((c) => c.status === 'Resolved').length}
            </p>
            <p className="text-xs text-slate-400">Resolved</p>
          </div>
        </div>
      </main>
    </div>
  );
}
