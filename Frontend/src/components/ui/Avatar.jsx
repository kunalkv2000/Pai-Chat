import React from 'react';
import { User, Bot } from 'lucide-react';

const Avatar = ({ isBot = false, className = '' }) => {
    return (
        <div className={`
      w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm
      ${isBot
                ? 'bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-blue-600 dark:text-blue-400'
                : 'bg-blue-600 text-white'
            }
      ${className}
    `}>
            {isBot ? <Bot size={18} /> : <User size={18} />}
        </div>
    );
};

export default Avatar;
