import { useState, useEffect } from 'react';
import ChatWindow from './components/chat/ChatWindow';
import Sidebar from './components/chat/Sidebar';
import Header from './components/layout/Header';
import { ConfirmModal } from './components/ui/Modal';
import { getAllSessions, deleteSession, createSession, updateSessionTopic } from './services/chatService';
import './App.css';

function App() {

  const [sessionId, setSessionId] = useState(() => {
    const savedSessionId = localStorage.getItem("chat_session_id");
    // Return null if no saved session, we'll handle this in useEffect
    return savedSessionId ? parseInt(savedSessionId, 10) : null;
  });

  const [sessions, setSessions] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState(null);

  const fetchSessions = async () => {
    try {
      const data = await getAllSessions();
      setSessions(data);
      return data;
    } catch (error) {
      console.error("Failed to fetch sessions", error);
      return [];
    }
  };

  useEffect(() => {
    const initSession = async () => {
      const existingSessions = await fetchSessions();

      // If no current session or current session is invalid
      if (!sessionId) {
        if (existingSessions.length > 0) {
          // Use the first existing session
          const firstSession = existingSessions[0];
          setSessionId(firstSession.id);
          localStorage.setItem("chat_session_id", firstSession.id.toString());
        } else {
          // No sessions exist, create a new one
          try {
            const newSession = await createSession({ topic: 'New Chat' });
            setSessionId(newSession.id);
            localStorage.setItem("chat_session_id", newSession.id.toString());
          } catch (error) {
            console.error("Failed to create initial session", error);
          }
        }
      }
    };
    initSession();
  }, []);

  // Refetch sessions when sessionId changes
  useEffect(() => {
    if (sessionId) {
      fetchSessions();
    }
  }, [sessionId]);

  const handleNewChat = async () => {
    try {
      const newSession = await createSession({ topic: 'New Chat' });
      setSessionId(newSession.id);
      localStorage.setItem("chat_session_id", newSession.id.toString());
      setIsSidebarOpen(false);
      fetchSessions();
    } catch (error) {
      console.error("Failed to create new session", error);
    }
  };

  const handleSelectSession = (id) => {
    setSessionId(id);
    localStorage.setItem("chat_session_id", id.toString());
    setIsSidebarOpen(false);
  };

  const confirmDeleteSession = (id) => {
    setSessionToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteSession = async () => {
    if (!sessionToDelete) return;

    try {
      await deleteSession(sessionToDelete);

      const updatedSessions = sessions.filter(s => s.id !== sessionToDelete);
      setSessions(updatedSessions);

      // If we deleted the current session, switch to another or create new
      if (sessionId === sessionToDelete) {
        if (updatedSessions.length > 0) {
          handleSelectSession(updatedSessions[0].id);
        } else {
          handleNewChat();
        }
      }
    } catch (error) {
      console.error("Failed to delete session", error);
    }
  };

  const handleRenameSession = async (id, newTopic) => {
    try {
      await updateSessionTopic(id, newTopic);
      // Update local state
      setSessions(prev => prev.map(s =>
        s.id === id ? { ...s, topic: newTopic } : s
      ));
    } catch (error) {
      console.error("Failed to rename session", error);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-white dark:bg-zinc-950 overflow-hidden">

      <Sidebar
        sessions={sessions}
        selectedSessionId={sessionId}
        onSelectSession={handleSelectSession}
        onNewChat={handleNewChat}
        onDeleteSession={confirmDeleteSession}
        onRenameSession={handleRenameSession}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 relative flex flex-col min-h-0 min-w-0">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="w-full flex-1 flex flex-col bg-white dark:bg-zinc-900 overflow-hidden">
          <ChatWindow sessionId={sessionId} key={sessionId} />
        </div>
      </main>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteSession}
        title="Delete Chat"
        message="Are you sure you want to delete this chat? This action cannot be undone."
        isDanger
        confirmText="Delete"
      />
    </div>
  );
}

export default App;
