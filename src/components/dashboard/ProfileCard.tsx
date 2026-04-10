import React from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Edit2 } from 'lucide-react';

interface UserProfile {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  address?: string;
}

interface ProfileCardProps {
  user: UserProfile;
}

export function ProfileCard({ user }: ProfileCardProps) {
  const initials = `${user.first_name[0]}${user.last_name[0]}`.toUpperCase();

  return (
    <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-blue-500/10 to-transparent backdrop-blur-sm">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/20 border border-blue-500/30">
              <span className="text-2xl font-bold text-blue-400">{initials}</span>
            </div>
            <div>
              <p className="text-lg font-semibold text-white">
                {user.first_name} {user.last_name}
              </p>
              <p className="text-sm text-slate-400">Citizen ID: #{user.id}</p>
            </div>
          </div>
          <Link
            to="/dashboard/profile"
            className="rounded-lg bg-slate-700/50 p-2 hover:bg-slate-600/50 transition-colors"
          >
            <Edit2 className="h-4 w-4 text-slate-300" />
          </Link>
        </div>

        <div className="mt-6 space-y-3 py-4 border-t border-slate-700/50">
          <div className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-xs text-slate-500">Email</p>
              <p className="text-slate-300">{user.email}</p>
            </div>
          </div>

          {user.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-slate-500" />
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="text-slate-300">{user.phone}</p>
              </div>
            </div>
          )}

          {user.address && (
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="h-4 w-4 text-slate-500 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500">Address</p>
                <p className="text-slate-300">{user.address}</p>
              </div>
            </div>
          )}
        </div>

        <Link
          to="/dashboard/profile"
          className="mt-4 w-full rounded-lg bg-blue-600/20 border border-blue-500/30 py-2 text-center text-sm font-medium text-blue-400 hover:bg-blue-600/30 transition-colors"
        >
          View Full Profile
        </Link>
      </div>
    </div>
  );
}
