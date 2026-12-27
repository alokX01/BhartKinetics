import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
}

export const GlassButton: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '',
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center py-3 px-8 font-heading font-semibold text-lg tracking-wide rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-to-br from-primary to-primary-container text-[#002910] shadow-[0_0_40px_rgba(134,254,167,0.08)] hover:shadow-[0_0_60px_rgba(134,254,167,0.15)]",
    secondary: "bg-transparent text-primary border border-border-ghost backdrop-blur-[20px] hover:bg-primary/5 hover:border-primary/20",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin mr-2 border-2 border-current border-t-transparent rounded-full w-5 h-5"></span>
      ) : null}
      {children}
    </motion.button>
  );
};
