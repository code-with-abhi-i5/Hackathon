import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Calendar, AlertCircle, MessageSquare, Download } from 'lucide-react';
import { MOCK_COMPLAINTS } from '@/services/mock.data';

export function ComplaintDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const complaint = useMemo(() => {
    return MOCK_COMPLAINTS.find((c) => c.id === parseInt(id || '0'));
  }, [id]);

  if (!complaint) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Complaint Not Found</h1>
          <Link
            to="/dashboard/complaints"
            className="text-blue-400 hover:text-blue-300"
          >
            Back to Complaints
          </Link>
        </div>
      </div>
    );
  }

  const statusColors = {
    Open: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    'In Progress': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Resolved: 'bg-green-500/10 text-green-400 border-green-500/20',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="rounded-lg p-2 hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-slate-300" />
            </button>
            <h1 className="text-2xl font-bold text-white">Complaint #{complaint.id}</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            {complaint.image_url && (
              <div className="overflow-hidden rounded-lg border border-slate-700">
                <img
                  src={complaint.image_url}
                  alt={complaint.title}
                  className="h-96 w-full object-cover"
                />
              </div>
            )}

            {/* Details */}
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-6">
              <h2 className="text-2xl font-bold text-white mb-4">{complaint.title}</h2>

              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-slate-700">
                <div>
                  <p className="text-sm text-slate-400">Category</p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {complaint.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Priority</p>
                  <p className={`mt-1 text-lg font-semibold ${
                    complaint.priority === 'High' ? 'text-red-400' :
                    complaint.priority === 'Medium' ? 'text-orange-400' :
                    'text-slate-400'
                  }`}>
                    {complaint.priority}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="mb-6 pb-6 border-b border-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-slate-500 mt-1" />
                  <div>
                    <p className="text-sm text-slate-400">Location</p>
                    <p className="mt-1 text-white">{complaint.location}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <p className="text-sm text-slate-400 mb-3">Description</p>
                <p className="text-slate-300 leading-relaxed">{complaint.description}</p>
              </div>

              {/* Timestamps */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Created: {new Date(complaint.created_at).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Updated: {new Date(complaint.updated_at).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="h-5 w-5 text-slate-400" />
                <h3 className="text-lg font-semibold text-white">Updates</h3>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg bg-slate-700/50 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-white">Status Update</p>
                    <span className="text-xs text-slate-400">2 hours ago</span>
                  </div>
                  <p className="text-slate-300">
                    Your complaint has been assigned to the maintenance team.
                  </p>
                </div>

                <div className="rounded-lg bg-slate-700/50 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-white">Complaint Received</p>
                    <span className="text-xs text-slate-400">
                      {new Date(complaint.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-slate-300">
                    Your complaint has been successfully registered.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status Card */}
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-6">
              <p className="text-sm text-slate-400 mb-2">Status</p>
              <span
                className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold ${statusColors[complaint.status as keyof typeof statusColors]}`}
              >
                {complaint.status}
              </span>
            </div>

            {/* ID Card */}
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-6">
              <p className="text-sm text-slate-400 mb-3">Complaint ID</p>
              <p className="text-2xl font-monospace text-white font-semibold">
                #{complaint.id}
              </p>
              <button className="mt-3 w-full rounded-lg bg-slate-700/50 py-2 text-sm text-slate-300 hover:bg-slate-600/50 transition-colors">
                Copy ID
              </button>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button className="w-full rounded-lg bg-blue-600/20 border border-blue-500/30 px-4 py-2 text-sm font-medium text-blue-400 hover:bg-blue-600/30 transition-colors">
                <Download className="inline h-4 w-4 mr-2" />
                Download Report
              </button>
              <button className="w-full rounded-lg bg-slate-700/50 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-600/50 transition-colors">
                Share
              </button>
            </div>

            {/* Help */}
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-4">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-white mb-1">Need Help?</p>
                  <p className="text-slate-400 text-xs mb-3">
                    Contact our support team for faster resolution.
                  </p>
                  <button className="text-blue-400 hover:text-blue-300 text-xs font-medium">
                    Contact Support →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
