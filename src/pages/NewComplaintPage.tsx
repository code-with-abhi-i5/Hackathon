import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, AlertCircle } from 'lucide-react';

export function NewComplaintPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Infrastructure',
    priority: 'Medium',
    location: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const categories = [
    'Infrastructure',
    'Water',
    'Sanitation',
    'Health',
    'Education',
    'Electricity',
    'Roads',
    'Other',
  ];

  const priorities = ['Low', 'Medium', 'High'];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim() || !formData.location.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.title.length < 5) {
      setError('Title must be at least 5 characters long');
      return;
    }

    if (formData.description.length < 20) {
      setError('Description must be at least 20 characters long');
      return;
    }

    setSuccess(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      navigate('/dashboard/complaints');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="rounded-lg p-2 hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-slate-300" />
            </Link>
            <h1 className="text-2xl font-bold text-white">File a New Complaint</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-6">
          {/* Success Message */}
          {success && (
            <div className="mb-6 rounded-lg bg-green-500/10 border border-green-500/20 p-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 text-green-400">✓</div>
                <div>
                  <p className="font-medium text-green-400">Complaint Submitted</p>
                  <p className="mt-1 text-sm text-green-300">
                    Your complaint has been successfully submitted. Redirecting...
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/20 p-4">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-white mb-2">
                Complaint Title
                <span className="text-red-400 ml-1">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Brief description of the issue"
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
              />
              <p className="mt-1 text-xs text-slate-400">
                Minimum 5 characters
              </p>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-white mb-2"
              >
                Detailed Description
                <span className="text-red-400 ml-1">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide detailed information about the issue"
                rows={5}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none resize-none"
              />
              <p className="mt-1 text-xs text-slate-400">
                Minimum 20 characters to help us understand the issue better
              </p>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-white mb-2">
                Location
                <span className="text-red-400 ml-1">*</span>
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Street, area, sector, or landmark"
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-white mb-2">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-white mb-2">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-2 text-white focus:border-blue-500 focus:outline-none"
              >
                {priorities.map((pri) => (
                  <option key={pri} value={pri}>
                    {pri}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-400">
                Select based on urgency and impact
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={success}
                className="flex-1 rounded-lg bg-blue-600 py-2 px-4 font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {success ? 'Submitting...' : 'Submit Complaint'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 rounded-lg bg-slate-700/50 py-2 px-4 font-medium text-slate-300 hover:bg-slate-600/50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-6 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
            <p className="text-sm text-blue-300">
              <strong>Note:</strong> Your complaint will be reviewed by our staff within 24 hours. 
              You will receive updates via email on the status of your complaint.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
