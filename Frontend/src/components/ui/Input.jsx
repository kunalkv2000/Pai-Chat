import React, { useRef, useEffect } from 'react';

const Input = ({
    type = 'text',
    label,
    error,
    className = '',
    containerClassName = '',
    textarea = false,
    autoResize = false,
    ...props
}) => {
    const textareaRef = useRef(null);

    useEffect(() => {
        if (textarea && autoResize && textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [props.value, textarea, autoResize]);

    const baseStyles = `
    w-full px-4 py-2 bg-white dark:bg-zinc-900 border rounded-xl transition-all duration-200
    placeholder-gray-400 dark:placeholder-zinc-500 text-gray-900 dark:text-gray-100
    focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
    disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
  `;

    const stateStyles = error
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
        : 'border-gray-200 dark:border-zinc-700';

    return (
        <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
            {label && (
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {label}
                </label>
            )}

            {textarea ? (
                <textarea
                    ref={textareaRef}
                    className={`${baseStyles} ${stateStyles} resize-none ${className}`}
                    rows={1}
                    {...props}
                />
            ) : (
                <input
                    className={`${baseStyles} ${stateStyles} ${className}`}
                    type={type}
                    {...props}
                />
            )}

            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}
        </div>
    );
};

export default Input;
