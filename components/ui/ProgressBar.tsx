'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'red' | 'green' | 'yellow';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  color = 'red',
  height = 'md',
  showLabel = false,
  label,
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const colorClasses = {
    red: 'bg-accent-crimson',
    green: 'bg-status-high',
    yellow: 'bg-status-medium',
  };

  const heightClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };

  const BarComponent = animated ? motion.div : 'div';
  const barProps = animated
    ? {
        initial: { width: 0 },
        animate: { width: `${percentage}%` },
        transition: { duration: 1, ease: 'easeOut' },
      }
    : { style: { width: `${percentage}%` } };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-neutral-lightGray">{label}</span>
          <span className="text-sm font-semibold">{Math.round(percentage)}%</span>
        </div>
      )}
      
      <div className={`w-full bg-neutral-darkGray rounded-full overflow-hidden ${heightClasses[height]}`}>
        <BarComponent
          className={`${colorClasses[color]} ${heightClasses[height]} rounded-full transition-all duration-300`}
          {...barProps}
        />
      </div>
    </div>
  );
}

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  showValue?: boolean;
}

export function CircularProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  color = '#C1121F',
  showValue = true,
}: CircularProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#1A1A1A"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      
      {showValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold">{Math.round(percentage)}</span>
          <span className="text-xs text-neutral-mediumGray">Score</span>
        </div>
      )}
    </div>
  );
}
