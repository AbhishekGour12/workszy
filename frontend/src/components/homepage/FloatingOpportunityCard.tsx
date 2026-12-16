import React from 'react';

interface FloatingOpportunityCardProps {
  icon: React.ReactNode;
  label: string;
  className?: string;
  duration?: number;
  yOffset?: number;
}

export default function FloatingOpportunityCard({
  icon,
  label,
  className = '',
  duration = 5,
}: FloatingOpportunityCardProps) {
  return (
    <div
      style={{ animationDuration: `${duration}s` }}
      className={`animate-workszy-float px-3.5 py-2.5 rounded-2xl bg-white/[0.11] backdrop-blur-md border border-white/20 shadow-[0_12px_32px_rgba(8,9,29,0.45)] flex items-center gap-2.5 ${className}`}
    >
      {icon}
      {label && (
        <span className="text-[11px] font-bold text-white leading-tight whitespace-pre-line">
          {label}
        </span>
      )}
    </div>
  );
}
