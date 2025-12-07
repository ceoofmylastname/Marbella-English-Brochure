import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'orange';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-8 py-4 rounded-md uppercase tracking-[0.15em] text-xs font-bold transition-all duration-300 transform active:scale-95";
  
  const variants = {
    primary: "bg-black text-white hover:bg-gray-800 shadow-soft",
    secondary: "bg-white text-black border border-black hover:bg-black hover:text-white",
    orange: "bg-luxury-orange text-white hover:bg-[#e08a15] shadow-soft"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};