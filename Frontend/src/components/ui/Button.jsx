import React from 'react';
import { Loader2 } from 'lucide-react';

const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm border-transparent',
    secondary: 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 dark:bg-zinc-800 dark:text-gray-300 dark:border-zinc-700 dark:hover:bg-zinc-700',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-zinc-800 border-transparent',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100 border-transparent dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30',
};

const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    icon: 'p-2',
};

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    isLoading = false,
    disabled,
    type = 'button',
    icon: Icon,
    ...props
}) => {
    return (
        <button
            type={type}
            disabled={disabled || isLoading}
            className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200
        border focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500/20
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {!isLoading && Icon && <Icon size={18} />}
            {children}
        </button>
    );
};

export default Button;
