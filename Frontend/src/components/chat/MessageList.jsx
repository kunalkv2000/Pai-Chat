import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import { MessageCircle } from 'lucide-react';
import Loader from '../ui/Loader';

const MessageList = ({ messages, isLoading }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    if (messages.length === 0) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <MessageCircle size={48} className="mb-2 opacity-50" />
                <p>Start a conversation...</p>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6 scroll-smooth flex flex-col">
            {messages.map((msg, index) => (
                <MessageBubble key={index} role={msg.role} content={msg.content} />
            ))}

            {isLoading && (
                <div className="self-start ml-2">
                    <Loader text="Thinking..." />
                </div>
            )}

            <div ref={messagesEndRef} />
        </div>
    );
};

export default MessageList;
