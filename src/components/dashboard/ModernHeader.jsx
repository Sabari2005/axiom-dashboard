import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Sun, Moon, Home } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import NotificationsDropdown from './NotificationsDropdown';
import { useTheme } from '../../context/ThemeContext';

const PATH_TITLES = {
    '/dashboard': 'Dashboard Overview',
    '/analysis': 'Analytics',
    '/activity': 'Activity',
    '/reports': 'Reports',
    '/history': 'Archives',
    '/team': 'Team',
    '/settings': 'Settings'
};

export default function ModernHeader({ onSearchClick, showSearch = true }) {
    const { isDarkMode, toggleTheme } = useTheme();
    const [showNotifications, setShowNotifications] = useState(false);
    const location = useLocation();

    const currentTitle = PATH_TITLES[location.pathname] || 'Dashboard Overview';

    return (
        <header className="fixed top-0 left-64 right-0 h-20 flex items-center justify-between px-8 z-30 transition-colors duration-300 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-md border-b border-neutral-200 dark:border-white/5">
            {/* Breadcrumb / Title */}
            <div className="flex items-center gap-2">
                <div className="p-1.5 bg-neutral-100 dark:bg-white/5 rounded-md border border-neutral-200 dark:border-white/5 transition-colors">
                    <Home className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                </div>
                <span className="text-neutral-400 dark:text-neutral-600">/</span>
                <span className="text-neutral-900 dark:text-white font-medium">{currentTitle}</span>
            </div>

            <div className="flex-1 max-w-2xl mx-auto flex justify-center">
                {showSearch && (
                    <button
                        onClick={onSearchClick}
                        className="flex items-center gap-3 px-4 py-2 bg-white dark:bg-[#151515] hover:bg-neutral-50 dark:hover:bg-[#1A1A1A] border border-neutral-200 dark:border-white/10 rounded-xl text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-all w-96 group shadow-sm dark:shadow-none"
                    >
                        <Search className="w-4 h-4" />
                        <span className="text-sm">Search...</span>
                        <span className="ml-auto text-[10px] border border-neutral-200 dark:border-white/10 rounded px-1.5 py-0.5 bg-neutral-100 dark:bg-white/5 group-hover:border-neutral-300 dark:group-hover:border-white/20 text-neutral-500 dark:text-neutral-400">⌘ K</span>
                    </button>
                )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 relative">
                <button
                    onClick={toggleTheme}
                    className="p-2 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors hover:bg-neutral-100 dark:hover:bg-white/5 rounded-lg border border-transparent hover:border-neutral-200 dark:hover:border-white/10"
                >
                    {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <div className="w-px h-4 bg-neutral-200 dark:bg-white/10" />
                <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className={`relative p-2 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors hover:bg-neutral-100 dark:hover:bg-white/5 rounded-lg border border-transparent hover:border-neutral-200 dark:hover:border-white/10 ${showNotifications ? 'bg-neutral-100 dark:bg-white/5 text-neutral-900 dark:text-white' : ''}`}
                >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full border border-white dark:border-black" />
                </button>

                {/* Notifications Dropdown */}
                <AnimatePresence>
                    {showNotifications && (
                        <NotificationsDropdown onClose={() => setShowNotifications(false)} />
                    )}
                </AnimatePresence>
            </div>
        </header>
    )
}
