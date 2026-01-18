import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart2, History, Settings, Triangle, ChevronRight, Terminal } from 'lucide-react';

export default function ConsoleSidebar() {
    const location = useLocation();

    const navItems = [
        { name: 'OVERVIEW', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'INTELLIGENCE', icon: BarChart2, path: '/analysis' },
        { name: 'ARCHIVE', icon: History, path: '/history' },
        { name: 'SYSTEM', icon: Settings, path: '/settings' },
    ];

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#050505] border-r border-white/10 flex flex-col z-40">
            {/* Header / Logo Area */}
            <div className="h-16 border-b border-white/10 flex items-center px-6 gap-3">
                <div className="w-6 h-6 bg-white flex items-center justify-center rounded-none">
                    <Triangle className="w-3 h-3 text-black fill-black" />
                </div>
                <span className="text-white font-mono font-bold tracking-wider">AXIOM_OS</span>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 py-8 px-4 flex flex-col gap-1">
                <div className="px-4 mb-4 text-[10px] text-neutral-600 font-mono uppercase tracking-widest">
                    Main Module
                </div>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`group flex items-center justify-between px-4 py-3 rounded-none border border-transparent transition-all hover:bg-white/5 ${isActive ? 'bg-white/5 border-l-highlight-blue border-l-2' : ''}`}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className={`w-4 h-4 ${isActive ? 'text-highlight-blue' : 'text-neutral-500 group-hover:text-white'}`} />
                                <span className={`font-mono text-sm ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-white'}`}>
                                    {item.name}
                                </span>
                            </div>
                            {isActive && <ChevronRight className="w-3 h-3 text-highlight-blue animate-pulse" />}
                        </Link>
                    )
                })}

                <div className="mt-8 px-4 mb-4 text-[10px] text-neutral-600 font-mono uppercase tracking-widest">
                    External Links
                </div>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-neutral-500 hover:text-white hover:bg-white/5 transition-colors group">
                    <Terminal className="w-4 h-4" />
                    <span className="font-mono text-sm">API_DOCS</span>
                </a>
            </nav>

            {/* Footer Area */}
            <div className="p-4 border-t border-white/10">
                <div className="bg-[#0F0F11] border border-white/10 p-3">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] text-neutral-500 font-mono">CPU_USAGE</span>
                        <span className="text-[10px] text-highlight-blue font-mono">12%</span>
                    </div>
                    <div className="h-1 bg-white/10 w-full overflow-hidden">
                        <div className="h-full w-[12%] bg-highlight-blue" />
                    </div>
                </div>
            </div>
        </aside>
    )
}
