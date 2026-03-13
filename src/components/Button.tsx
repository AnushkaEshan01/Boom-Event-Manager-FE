import type { LucideIcon } from 'lucide-react';
import React from 'react'; 

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: LucideIcon;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  
  disabled?: boolean; 
}

export default function Button({
  children,
  variant = 'primary',
  icon: Icon,
  onClick,
  className = '',
  type = 'button',
  disabled = false, 
}: ButtonProps) {
  
  const baseStyles = `inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 
    ${disabled ? 'opacity-50 cursor-not-allowed shadow-none' : 'hover:scale-105 hover:shadow-lg'}`;

  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white',
    secondary: 'bg-gray-900 text-white hover:bg-gray-800',
    outline: 'border-2 border-gray-300 text-gray-700 hover:border-gray-400',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon className="w-5 h-5 mr-2" />}
      {children}
    </button>
  );
}