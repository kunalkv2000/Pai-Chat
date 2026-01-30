import React, { useState } from 'react';
import { Send } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';

const MessageInput = ({ onSendMessage, isLoading }) => {
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        onSendMessage(input);
        setInput('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="p-4 sm:p-6 bg-white dark:bg-zinc-900 border-t focus:outline-none border-gray-200 dark:border-zinc-800">
            <div className="max-w-4xl mx-auto relative flex items-end gap-2 bg-gray-50 dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-2xl px-4 py-3 focus:outline-none transition-all shadow-sm">
                <Input
                    textarea
                    autoResize
                    placeholder="Ask me anything..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent focus:outline-none border-none p-0 text-base leading-relaxed max-h-50"
                    containerClassName="flex-1"
                    style={{ minHeight: '24px' }}
                />
                <Button
                    size="icon"
                    variant={input.trim() ? "primary" : "ghost"}
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className={!input.trim() ? "bg-gray-200 dark:bg-zinc-700 focus:outline-none hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-400 dark:text-zinc-500" : "focus:outline-none"}
                >
                    <Send size={20} />
                </Button>
            </div>
            <div className="text-center mt-2 text-xs text-gray-400 dark:text-gray-500">
                AI can make mistakes. Please verify important information.
            </div>
        </div>
    );
};

export default MessageInput;
