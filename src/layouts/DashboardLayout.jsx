import { useState, useEffect } from 'react';
import { Command, Sparkles } from 'lucide-react';
import ModernSidebar from '../components/dashboard/ModernSidebar';
import ModernHeader from '../components/dashboard/ModernHeader';
import AgentCommandCenter from '../components/dashboard/AgentCommandCenter';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout({ children, showGlobalSearch = true }) {
    const [isCommandOpen, setIsCommandOpen] = useState(false);

    // Cmd+K / Ctrl+K Listener
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsCommandOpen((prev) => !prev);
            }
            if (e.key === 'Escape') {
                setIsCommandOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="min-h-screen bg-neutral-50 dark:bg-[#050505] text-neutral-900 dark:text-white selection:bg-sky-500/30 relative font-sans overflow-hidden transition-colors duration-300">
            {/* Soft Ambient Background - Premium Feel */}
            <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="fixed bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

            <ModernSidebar />
            <ModernHeader
                onSearchClick={() => setIsCommandOpen(true)}
                showSearch={showGlobalSearch}
            />

            {/* Main Content */}
            <main className="pl-64 pt-24 min-h-screen relative z-10 transition-all duration-300 pr-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="container mx-auto max-w-[1600px]"
                >
                    {children}
                </motion.div>
            </main>

            {/* Visual Trigger (Launcher Pill) */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
                <button
                    onClick={() => setIsCommandOpen(true)}
                    className="flex items-center gap-3 px-4 py-2.5 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200 dark:border-white/10 rounded-full shadow-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors group"
                >
                    <Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                    <span className="text-sm text-neutral-600 dark:text-neutral-400 font-medium group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">Ask Axiom...</span>
                    <span className="flex items-center gap-1 text-[10px] text-neutral-400 dark:text-neutral-500 font-mono bg-neutral-100 dark:bg-white/5 px-1.5 py-0.5 rounded border border-neutral-200 dark:border-white/5 ml-2">
                        <Command className="w-3 h-3" /> K
                    </span>
                </button>
            </div>

            {/* Command Center Overlay */}
            <AnimatePresence>
                {isCommandOpen && (
                    <AgentCommandCenter isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
                )}
            </AnimatePresence>
        </div>
    )
}
