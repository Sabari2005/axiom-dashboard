import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart2, History, Settings, Triangle, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingSidebar() {
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Analysis', icon: BarChart2, path: '/analysis' },
        { name: 'History', icon: History, path: '/history' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <aside className="fixed left-6 top-6 bottom-6 w-20 flex flex-col items-center py-8 bg-[#0F0F11]/80 backdrop-blur-2xl border border-white/10 rounded-3xl z-40 shadow-2xl shadow-black/50">
            {/* Logo */}
            <Link to="/" className="mb-12 group relative">
                <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-lg shadow-white/10 transition-transform group-hover:scale-105">
                    <Triangle className="w-5 h-5 text-black fill-black" />
                </div>
            </Link>

            {/* Nav Items */}
            <nav className="flex-1 flex flex-col gap-6 w-full px-3">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`relative p-3 rounded-xl flex items-center justify-center transition-all duration-300 group ${isActive ? 'text-white' : 'text-neutral-500 hover:text-white'}`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="sidebarActive"
                                    className="absolute inset-0 bg-highlight-blue shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] rounded-xl z-0"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <item.icon className={`w-5 h-5 relative z-10 ${isActive ? 'fill-white/20' : ''}`} />

                            {/* Tooltip */}
                            <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                {item.name}
                            </div>
                        </Link>
                    )
                })}
            </nav>

            {/* Bottom Actions */}
            <button className="mt-auto p-3 text-neutral-500 hover:text-red-400 transition-colors">
                <LogOut className="w-5 h-5" />
            </button>
        </aside>
    )
}
