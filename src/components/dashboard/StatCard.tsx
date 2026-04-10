import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: number;
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'red' | 'purple' | 'orange';
}

const colorClasses = {
  blue: 'from-blue-500/10 to-transparent border-blue-500/20',
  green: 'from-green-500/10 to-transparent border-green-500/20',
  red: 'from-red-500/10 to-transparent border-red-500/20',
  purple: 'from-purple-500/10 to-transparent border-purple-500/20',
  orange: 'from-orange-500/10 to-transparent border-orange-500/20',
};

const iconColorClasses = {
  blue: 'text-blue-400',
  green: 'text-green-400',
  red: 'text-red-400',
  purple: 'text-purple-400',
  orange: 'text-orange-400',
};

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  color = 'blue',
}: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-slate-700 bg-gradient-to-br ${colorClasses[color]} p-6 backdrop-blur-sm`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {icon && (
          <div className={`flex-shrink-0 rounded-lg bg-slate-800/50 p-3 ${iconColorClasses[color]}`}>
            {icon}
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className="mt-4 flex items-center">
          {trend >= 0 ? (
            <ArrowUpRight className="h-4 w-4 text-green-400" />
          ) : (
            <ArrowDownRight className="h-4 w-4 text-red-400" />
          )}
          <span className={`ml-1 text-xs ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {Math.abs(trend)}% this month
          </span>
        </div>
      )}
    </div>
  );
}
