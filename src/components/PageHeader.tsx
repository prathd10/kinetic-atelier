import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}

/** Shared heading block for the informational pages. */
export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, intro, children }) => (
  <div className="pb-10 md:pb-14 border-b border-[#E5E5E5]">
    <p className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#737373]">{eyebrow}</p>
    <h1 className="mt-3 font-ui text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold tracking-[-0.03em] leading-[1.02] text-[#0A0A0A]">
      {title}
    </h1>
    {intro && (
      <p className="mt-5 max-w-2xl font-body text-base md:text-lg leading-relaxed text-[#525252]">{intro}</p>
    )}
    {children}
  </div>
);

export const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <p
    className={`font-body text-xs font-semibold uppercase tracking-[0.22em] ${
      light ? 'text-white/70' : 'text-[#737373]'
    }`}
  >
    {children}
  </p>
);
