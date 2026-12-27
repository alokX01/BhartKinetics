import React from 'react';
import { motion } from 'framer-motion';

interface ProgressTrackerProps {
  steps: number;
  currentStep: number;
  className?: string;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ steps, currentStep, className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {Array.from({ length: steps }).map((_, index) => {
        const isActive = index <= currentStep - 1;
        const isCurrent = index === currentStep - 1;
        
        return (
          <motion.div
            key={index}
            initial={false}
            animate={{
              backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-secondary-container)',
              scale: isCurrent ? 1.2 : 1,
              opacity: isActive ? 1 : 0.4,
              boxShadow: isCurrent ? '0 0 20px rgba(134,254,167,0.4)' : 'none'
            }}
            transition={{ duration: 0.3 }}
            className="w-3 h-3 rounded-full"
          />
        );
      })}
    </div>
  );
};
