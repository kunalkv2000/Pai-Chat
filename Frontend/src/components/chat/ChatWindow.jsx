import React, { useState, useEffect, useRef } from 'react';
import { getChatHistory, sendChatMessage, updateSessionTopic } from '../../services/chatService';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

const welcome = "Hello! I am Pagutharivu AI. How can I assist you today?";

const ChatWindow = ({ sessionId }) => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: welcome }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [task, setTask] = useState('qa'); // 'qa' or 'summarize'
    const isFirstMessage = useRef(true);

    useEffect(() => {
        const fetchHistory = async () => {
            if (!sessionId) return;
            try {
                const history = await getChatHistory(sessionId);
                if (history && history.length > 0) {
                    setMessages(history);
                    isFirstMessage.current = false; // Already has messages
                } else {
                    setMessages([{ role: 'assistant', content: welcome }]);
                    isFirstMessage.current = true;
                }
            } catch (err) {
                console.error("Failed to fetch history", err);
                setMessages([{ role: 'assistant', content: welcome }]);
            }
        };
        fetchHistory();
    }, [sessionId]);

    const handleSendMessage = async (inputContent) => {
        const userMessage = { role: 'user', content: inputContent };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        // Auto-generate topic from first message
        if (isFirstMessage.current && sessionId) {
            isFirstMessage.current = false;
            try {
                // Truncate to max 40 characters and add ellipsis if needed
                const topic = inputContent.length > 40
                    ? inputContent.substring(0, 37) + '...'
                    : inputContent;
                await updateSessionTopic(sessionId, topic);
            } catch (err) {
                console.error("Failed to auto-update topic", err);
            }
        }

        try {
            const data = await sendChatMessage({
                session_id: sessionId,
                task: task,
                message: userMessage.content
            });

            const botMessage = { role: 'assistant', content: data.answer };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full w-full bg-gray-50 dark:bg-zinc-900">
            <MessageList messages={messages} isLoading={isLoading} />
            <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
    );
};

export default ChatWindow;
