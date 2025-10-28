
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  size?: 'md' | 'sm' | 'icon';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-bmad-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200';

  const variantStyles = {
    primary: 'bg-bmad-primary text-white hover:bg-bmad-primary-hover',
    ghost: 'bg-transparent text-bmad-text-secondary hover:bg-bmad-border/50 hover:text-bmad-text-primary',
  };

  const sizeStyles = {
    md: 'px-4 py-2 text-sm',
    sm: 'px-3 py-1 text-xs',
    icon: 'h-9 w-9',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
};
