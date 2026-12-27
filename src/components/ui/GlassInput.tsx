import React, { InputHTMLAttributes } from 'react';

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const GlassInput = React.forwardRef<HTMLInputElement, GlassInputProps>(
  ({ label, className = '', ...props }, ref) => {
    return (
      <div className="w-full mb-6">
        {label && (
          <label className="block font-medium mb-2 text-text-secondary text-sm uppercase tracking-wider">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full p-4 border-b-2 border-border-ghost bg-transparent text-text-primary font-body transition-colors duration-150 outline-none focus:border-secondary focus:bg-surface-container-high/40 ${className}`}
          {...props}
        />
      </div>
    );
  }
);

GlassInput.displayName = 'GlassInput';
