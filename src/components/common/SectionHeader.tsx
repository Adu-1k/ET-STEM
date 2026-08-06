import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'left',
  action,
}) => {
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : 'text-left'} flex flex-col md:flex-row md:items-end justify-between gap-4`}>
      <div className={align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-3xl'}>
        {badge && (
          <span className="inline-block px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase bg-amber-50 text-[#C89B3C] border border-amber-200 rounded-md mb-3">
            {badge}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {title}
        </h2>
        <div className="w-12 h-1 bg-[#0B6B3A] rounded-full mt-2.5 mb-3" />
        {subtitle && (
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
