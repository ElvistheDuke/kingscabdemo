import React from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'pending' | 'dispatched' | 'arrived' | 'completed' | 'online' | 'offline';

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  dispatched: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  arrived: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  online: 'bg-green-500/20 text-green-400 border-green-500/30',
  offline: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
