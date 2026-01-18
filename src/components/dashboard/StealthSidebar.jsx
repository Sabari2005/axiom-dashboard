import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart2, History, Settings, Triangle, ChevronRight, Command } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StealthSidebar() {
    const location = useLocation();

    const navItems = [
        { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Intelligence', icon: BarChart2, path: '/analysis' },
        { name: 'Archive', icon: History, path: '/history' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-64 bg-black/50 backdrop-blur-xl flex flex-col z-40 pr-4">
            {/* Logo Area - Minimal */}
            <div className="h-16 flex items-center px-8 mb-6">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center">
                        <Triangle className="w-3 h-3 text-black fill-black" />
                    </div>
                    <span className="text-white font-medium tracking-tight text-sm">Axiom</span>
                </Link>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 flex flex-col gap-1 px-4">
                <div className="px-4 mb-2 text-[11px] font-medium text-neutral-600 uppercase tracking-wider">
                    Platform
                </div>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`group flex items-center justify-between px-4 py-2 rounded-lg transition-all duration-200 ${isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'}`}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} />
                                <span className={`text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`}>
                                    {item.name}
                                </span>
                            </div>
                        </Link>
                    )
                })}

                <div className="px-4 mb-2 mt-8 text-[11px] font-medium text-neutral-600 uppercase tracking-wider">
                    Shortcuts
                </div>
                <button className="flex items-center justify-between px-4 py-2 rounded-lg group text-neutral-500 hover:text-neutral-300 transition-colors">
                    <div className="flex items-center gap-3">
                        <Command className="w-4 h-4" />
                        <span className="text-sm font-medium">Search</span>
                    </div>
                    <span className="text-[10px] border border-white/10 rounded px-1.5 py-0.5 bg-white/5">⌘K</span>
                </button>
            </nav>

            {/* User Profile - Minimal */}
            <div className="p-4">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-neutral-700 to-neutral-600 flex items-center justify-center text-[10px] text-white font-medium ring-1 ring-white/10">
                        AC
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm text-neutral-400 group-hover:text-white transition-colors truncate">Alex Chen</p>
                    </div>
                </div>
            </div>
        </aside>
    )
}
