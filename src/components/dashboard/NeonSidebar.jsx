import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart2, History, Settings, Triangle, Zap, Shield, Cpu } from 'lucide-react';

export default function NeonSidebar() {
    const location = useLocation();

    const navItems = [
        { name: 'Mission Control', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Data Stream', icon: BarChart2, path: '/analysis' },
        { name: 'Chronology', icon: History, path: '/history' },
        { name: 'System Core', icon: Settings, path: '/settings' },
    ];

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-72 bg-[#030305] border-r border-white/10 z-40 flex flex-col relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-0 w-full h-96 bg-highlight-blue/5 blur-[80px] pointer-events-none" />

            {/* Logo */}
            <div className="h-20 flex items-center px-8 relative z-10">
                <Link to="/" className="flex items-center gap-4 group">
                    <div className="relative">
                        <div className="absolute -inset-2 bg-gradient-to-r from-highlight-blue to-purple-600 rounded-full opacity-20 group-hover:opacity-50 blur-md transition-opacity" />
                        <div className="w-10 h-10 bg-black border border-white/20 rounded-xl flex items-center justify-center relative">
                            <Triangle className="w-5 h-5 text-highlight-blue fill-highlight-blue" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-white font-bold tracking-wide text-lg">AXIOM</h1>
                        <p className="text-[10px] text-highlight-blue tracking-widest uppercase">Protocol v2.0</p>
                    </div>
                </Link>
            </div>

            {/* Nav */}
            <nav className="flex-1 flex flex-col gap-2 px-4 py-8 relative z-10">
                <p className="px-4 text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2">Primary Modules</p>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`group relative flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 overflow-hidden ${isActive ? 'bg-white/5' : 'hover:bg-white/5'}`}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-highlight-blue to-purple-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
                            )}

                            <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-highlight-blue drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-neutral-500 group-hover:text-white'}`} />

                            <span className={`font-medium tracking-wide transition-colors ${isActive ? 'text-white' : 'text-neutral-400 group-hover:text-white'}`}>
                                {item.name}
                            </span>

                            {isActive && (
                                <div className="absolute right-4 w-2 h-2 bg-highlight-blue rounded-full shadow-[0_0_10px_#3b82f6] animate-pulse" />
                            )}
                        </Link>
                    )
                })}

                <div className="mt-8 px-4 py-6 border-t border-white/5 bg-white/[0.02] rounded-2xl mx-2">
                    <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-4">System Status</p>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 text-neutral-400"><Cpu className="w-3 h-3" /> CPU Load</span>
                            <span className="text-emerald-400">12%</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full w-[12%] bg-emerald-500 rounded-full" />
                        </div>

                        <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 text-neutral-400"><Shield className="w-3 h-3" /> Security</span>
                            <span className="text-highlight-blue">Optimized</span>
                        </div>
                    </div>
                </div>
            </nav>
        </aside>
    )
}
