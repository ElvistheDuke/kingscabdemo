import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-[#0f172a] border border-[#1e293b] rounded-2xl p-6',
        onClick && 'cursor-pointer hover:border-[#f59e0b] transition-colors duration-150',
        className,
      )}
    >
      {children}
    </div>
  );
}
