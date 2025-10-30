import { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  color: 'blue' | 'green' | 'purple' | 'yellow';
  subtitle?: string;
}

const colorClasses = {
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    icon: 'text-blue-400',
    value: 'text-blue-300',
    glow: 'shadow-blue-500/25',
  },
  green: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    icon: 'text-green-400',
    value: 'text-green-300',
    glow: 'shadow-green-500/25',
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    icon: 'text-purple-400',
    value: 'text-purple-300',
    glow: 'shadow-purple-500/25',
  },
  yellow: {
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    icon: 'text-yellow-400',
    value: 'text-yellow-300',
    glow: 'shadow-yellow-500/25',
  },
};

export default function MetricCard({ title, value, unit, icon, color, subtitle }: MetricCardProps) {
  const classes = colorClasses[color];

  return (
    <div className={`
      ${classes.bg} ${classes.border} ${classes.glow}
      border rounded-xl p-6 backdrop-blur-sm
      shadow-2xl transition-all duration-300 hover:scale-105
      hover:shadow-lg
    `}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-300 text-sm font-medium uppercase tracking-wider">
          {title}
        </h3>
        <div className={`${classes.icon} transition-colors duration-300`}>
          {icon}
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-baseline space-x-2">
          <span className={`${classes.value} text-3xl font-bold tracking-tight transition-colors duration-300`}>
            {value}
          </span>
          {unit && (
            <span className="text-gray-400 text-lg font-medium">
              {unit}
            </span>
          )}
        </div>
        
        {subtitle && (
          <p className="text-gray-400 text-xs truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
