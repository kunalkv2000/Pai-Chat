import api from './api';

// Get chat history for a session (returns messages array from session)
export const getChatHistory = async (sessionId) => {
    try {
        const response = await api.get(`/chat/sessions/${sessionId}`);
        // The backend returns a ChatSession object with a messages array
        // Transform to the format the frontend expects (array of {role, content})
        if (response.data && response.data.messages) {
            return response.data.messages.map(msg => ({
                role: msg.role,
                content: msg.content
            }));
        }
        return [];
    } catch (error) {
        // If session doesn't exist (404), return empty array
        if (error.response && error.response.status === 404) {
            return [];
        }
        throw error;
    }
};

// Send a chat message
export const sendChatMessage = async (data) => {
    // First, ensure session exists (create if needed)
    let sessionId = data.session_id;

    try {
        // Try to get the session first
        await api.get(`/chat/sessions/${sessionId}`);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            // Session doesn't exist, we need to create it
            // Note: Backend expects integer session IDs but frontend uses UUIDs
            // We'll need to create a new session and use its ID
            const createResponse = await api.post('/chat/sessions', { topic: 'Chat' });
            sessionId = createResponse.data.id;
        }
    }

    // Send the message
    const response = await api.post(`/chat/sessions/${sessionId}/messages`, {
        content: data.message,
        role: 'user'
    });

    // After sending user message, the backend auto-generates AI response
    // We need to fetch the session again to get the AI response
    const sessionResponse = await api.get(`/chat/sessions/${sessionId}`);
    const messages = sessionResponse.data.messages || [];

    // Return the last message (should be the AI response)
    if (messages.length > 0) {
        const lastMessage = messages[messages.length - 1];
        return { answer: lastMessage.content };
    }

    return { answer: response.data.content };
};

// Create a new chat session
export const createSession = async (data = { topic: 'New Chat' }) => {
    const response = await api.post('/chat/sessions', data);
    return response.data;
};

// Get all chat sessions
export const getAllSessions = async () => {
    const response = await api.get('/chat/sessions');
    return response.data;
};

// Update session topic
export const updateSessionTopic = async (sessionId, topic) => {
    const response = await api.patch(`/chat/sessions/${sessionId}`, { topic });
    return response.data;
};

// Delete a session
export const deleteSession = async (sessionId) => {
    const response = await api.delete(`/chat/sessions/${sessionId}`);
    return response.data;
};
