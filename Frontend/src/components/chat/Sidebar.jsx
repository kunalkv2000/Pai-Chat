import { Plus } from 'lucide-react';
import blackLogo from '../../assets/black.svg';
import Button from '../ui/Button';
import SidebarItem from './SidebarItem';

const Sidebar = ({ sessions, onSelectSession, onNewChat, onDeleteSession, onRenameSession, selectedSessionId, isOpen, toggleSidebar }) => {
    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 sm:hidden transition-opacity backdrop-blur-sm"
                    onClick={toggleSidebar}
                />
            )}

            <div className={`
                fixed sm:static inset-y-0 left-0 z-30
                w-72 bg-gray-50 dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800
                transform transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full sm:translate-x-0'}
                flex flex-col
            `}>
                <div className="p-4 flex items-center justify-between pb-6 pt-8 ">
                    <div className="flex items-center gap-3">
                        <img src={blackLogo} alt="Logo" className="w-8 h-8" />
                        <span className="font-bold text-xl text-gray-800 dark:text-gray-100 tracking-tight">Pagutharivu AI</span>
                    </div>
                </div>

                <div className="px-4 pb-4">
                    <Button
                        onClick={onNewChat}
                        className="w-full justify-start pl-4"
                        size="lg"
                        icon={Plus}
                    >
                        New Chat
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
                    {sessions.length === 0 ? (
                        <div className="text-center text-gray-400 mt-10 text-sm">
                            <p>No history yet.</p>
                        </div>
                    ) : (
                        sessions.map((session) => (
                            <SidebarItem
                                key={session.id}
                                session={session}
                                isSelected={selectedSessionId === session.id}
                                onSelect={onSelectSession}
                                onDelete={onDeleteSession}
                                onRename={onRenameSession}
                            />
                        ))
                    )}
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-zinc-800 text-xs text-center text-gray-400">
                    <p>Pagutharivu AI v1.0</p>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
