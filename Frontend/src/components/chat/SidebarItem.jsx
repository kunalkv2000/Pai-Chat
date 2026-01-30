import React, { useState, useRef, useEffect } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';

const SidebarItem = ({ session, isSelected, onSelect, onDelete, onRename }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(session.topic || '');
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleStartEdit = (e) => {
        e.stopPropagation();
        setEditValue(session.topic || '');
        setIsEditing(true);
    };

    const handleSave = (e) => {
        e?.stopPropagation();
        const trimmedValue = editValue.trim();
        if (trimmedValue && trimmedValue !== session.topic) {
            onRename(session.id, trimmedValue);
        }
        setIsEditing(false);
    };

    const handleCancel = (e) => {
        e?.stopPropagation();
        setEditValue(session.topic || '');
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave(e);
        } else if (e.key === 'Escape') {
            handleCancel(e);
        }
    };

    const displayName = session.topic || 'Untitled Chat';

    return (
        <div className="group relative">
            {isEditing ? (
                <div className="flex items-center gap-1 px-2 py-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleSave}
                        className="flex-1 px-2 py-1 text-sm bg-white dark:bg-zinc-800 border border-blue-400 dark:border-blue-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-gray-100"
                        placeholder="Enter chat name..."
                    />
                    <button
                        onClick={handleSave}
                        className="p-1 text-green-600 hover:bg-green-100 dark:hover:bg-green-900 rounded border-none cursor-pointer"
                        title="Save"
                    >
                        <Check size={14} />
                    </button>
                    <button
                        onClick={handleCancel}
                        className="p-1 text-gray-500 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded border-none cursor-pointer"
                        title="Cancel"
                    >
                        <X size={14} />
                    </button>
                </div>
            ) : (
                <>
                    <button
                        onClick={() => onSelect(session.id)}
                        className={`
                        w-full text-left px-4 py-3 rounded-lg flex items-start gap-3 transition-colors border-none focus:outline-none cursor-pointer pr-16
                        ${isSelected
                                ? 'bg-blue-50 dark:bg-zinc-800 text-blue-700 dark:text-blue-400 focus:outline-none'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 focus:outline-none'
                            }
                        `}
                    >
                        <div className="min-w-0">
                            <p className="text-sm font-medium truncate">
                                {displayName}
                            </p>
                        </div>
                    </button>

                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        <button
                            onClick={handleStartEdit}
                            className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-md border-none cursor-pointer"
                            title="Rename chat"
                        >
                            <Pencil size={14} />
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete(session.id);
                            }}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-md border-none cursor-pointer"
                            title="Delete chat"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default SidebarItem;
