'use client';

import React from 'react';
import { Info } from 'lucide-react';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export function Tooltip({ content, children, position = 'top' }: TooltipProps) {
  const [visible, setVisible] = React.useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
      </div>
      
      {visible && (
        <div
          className={`absolute z-50 px-3 py-2 text-sm bg-neutral-darkGray border border-accent-crimson/50 rounded-lg shadow-lg whitespace-nowrap ${positionClasses[position]}`}
        >
          {content}
          <div className="absolute w-2 h-2 bg-neutral-darkGray border-accent-crimson/50 transform rotate-45 
            ${position === 'top' ? 'bottom-[-4px] left-1/2 -translate-x-1/2 border-r border-b' : ''}
            ${position === 'bottom' ? 'top-[-4px] left-1/2 -translate-x-1/2 border-l border-t' : ''}
            ${position === 'left' ? 'right-[-4px] top-1/2 -translate-y-1/2 border-t border-r' : ''}
            ${position === 'right' ? 'left-[-4px] top-1/2 -translate-y-1/2 border-b border-l' : ''}"
          />
        </div>
      )}
    </div>
  );
}

interface MetricTooltipProps {
  title: string;
  description: string;
  impact: string;
}

export function MetricTooltip({ title, description, impact }: MetricTooltipProps) {
  return (
    <Tooltip content={`${description} | Impact: ${impact}`}>
      <Info className="inline-block ml-2 text-neutral-mediumGray hover:text-accent-crimson cursor-help" size={16} />
    </Tooltip>
  );
}
