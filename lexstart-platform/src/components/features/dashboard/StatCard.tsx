import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'accent';
}

export function StatCard({ title, value, icon, trend, variant = 'default' }: StatCardProps) {
  return (
    <div className={cn(
      "p-6 rounded-xl border transition-all hover:shadow-md",
      variant === 'default' && "bg-card border-border",
      variant === 'primary' && "bg-primary/5 border-primary/20",
      variant === 'accent' && "bg-accent/5 border-accent/20"
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center",
          variant === 'default' && "bg-muted",
          variant === 'primary' && "bg-primary/10",
          variant === 'accent' && "bg-accent/10"
        )}>
          {icon}
        </div>
        {trend && (
          <span className={cn(
            "text-xs font-medium px-2 py-1 rounded-full",
            trend.isPositive 
              ? "text-green-700 bg-green-100" 
              : "text-red-700 bg-red-100"
          )}>
            {trend.isPositive ? '+' : ''}{trend.value}%
          </span>
        )}
      </div>
      <p className="text-sm text-muted-foreground mb-1">{title}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </div>
  );
}
