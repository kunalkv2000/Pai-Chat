import React from 'react';

const Loader = ({ text = "Thinking..." }) => {
    return (
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm animate-pulse">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-75" />
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-150" />
            {text && <span>{text}</span>}
        </div>
    );
};

export default Loader;
