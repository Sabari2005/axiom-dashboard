import { Link, useLocation } from 'react-router-dom';
import { Triangle, Search, Bell, User, LayoutDashboard, BarChart2, History, Settings, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardNavbar() {
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Analysis', icon: BarChart2, path: '/analysis' },
        { name: 'History', icon: History, path: '/history' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 h-18 bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 z-50">
            <div className="container mx-auto px-6 h-full flex items-center justify-between">

                {/* Left: Logo & Nav */}
                <div className="flex items-center gap-12">
                    <Link to="/dashboard" className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center bg-white border border-white rounded-sm">
                            <Triangle className="w-5 h-5 text-black fill-black" />
                        </div>
                        <span className="text-lg font-bold text-white tracking-tight">Axiom</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`relative px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="dashNav"
                                            className="absolute inset-0 bg-white/5 border border-white/5 rounded-lg -z-10"
                                        />
                                    )}
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-6">
                    {/* Search */}
                    <div className="relative hidden lg:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                        <input
                            type="text"
                            placeholder="Search procurement data..."
                            className="bg-[#161618] border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/20 w-64 transition-all"
                        />
                    </div>

                    <div className="h-8 w-px bg-white/10 hidden lg:block" />

                    <div className="flex items-center gap-4">
                        <button className="p-2 text-neutral-400 hover:text-white transition-colors relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-highlight-blue rounded-full border border-black" />
                        </button>

                        <div className="flex items-center gap-3 pl-2">
                            <div className="w-8 h-8 rounded bg-gradient-to-br from-highlight-blue to-blue-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-black">
                                AC
                            </div>
                            <span className="hidden sm:block text-sm text-neutral-300 font-medium">Alex Chen</span>
                            <ChevronDown className="w-3 h-3 text-neutral-500" />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}
