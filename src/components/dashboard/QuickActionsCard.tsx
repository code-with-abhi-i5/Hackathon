import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  FileText,
  MapPin,
  FileCheck,
  Plus,
  Zap,
} from 'lucide-react';

interface QuickAction {
  id: string;
  icon: 'AlertCircle' | 'FileText' | 'MapPin' | 'FileCheck';
  label: string;
  color: string;
  path: string;
}

interface QuickActionsCardProps {
  actions?: QuickAction[];
}

const iconMap = {
  AlertCircle: AlertCircle,
  FileText: FileText,
  MapPin: MapPin,
  FileCheck: FileCheck,
};

const defaultActions: QuickAction[] = [
  {
    id: 'file_complaint',
    icon: 'AlertCircle',
    label: 'File Complaint',
    color: 'bg-red-500/10 hover:bg-red-500/20 border-red-500/20 text-red-400',
    path: '/dashboard/complaints/new',
  },
  {
    id: 'rti_request',
    icon: 'FileText',
    label: 'RTI Request',
    color: 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/20 text-blue-400',
    path: '/dashboard/rti',
  },
  {
    id: 'land_records',
    icon: 'MapPin',
    label: 'Land Records',
    color: 'bg-green-500/10 hover:bg-green-500/20 border-green-500/20 text-green-400',
    path: '/dashboard/land-records',
  },
  {
    id: 'contracts',
    icon: 'FileCheck',
    label: 'Contracts',
    color: 'bg-purple-500/10 hover:bg-purple-500/20 border-purple-500/20 text-purple-400',
    path: '/dashboard/contracts',
  },
];

export function QuickActionsCard({ actions = defaultActions }: QuickActionsCardProps) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-6">
      <div className="mb-4 flex items-center gap-2">
        <Zap className="h-5 w-5 text-yellow-400" />
        <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map((action) => {
          const IconComponent = iconMap[action.icon];
          return (
            <Link
              key={action.id}
              to={action.path}
              className={`flex flex-col items-center justify-center gap-2 rounded-lg border px-4 py-6 text-center transition-all ${action.color}`}
            >
              <IconComponent className="h-6 w-6" />
              <span className="text-xs font-medium">{action.label}</span>
            </Link>
          );
        })}
      </div>

      <button className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-slate-700/50 py-2 text-sm text-slate-300 hover:bg-slate-600/50">
        <Plus className="h-4 w-4" />
        More Actions
      </button>
    </div>
  );
}
