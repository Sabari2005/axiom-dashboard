import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart2, History, Settings, Triangle, ChevronRight, Zap, Folder, Users, PieChart } from 'lucide-react';

export default function ModernSidebar() {
    const location = useLocation();

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white/80 dark:bg-[#0A0A0A]/60 backdrop-blur-2xl border-r border-neutral-200 dark:border-white/5 flex flex-col z-40 transition-colors duration-300">
            {/* Window Controls / Logo */}
            <div className="h-20 flex items-center px-6">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neutral-800 to-black dark:from-white dark:to-neutral-400 flex items-center justify-center shadow-lg shadow-black/5 dark:shadow-white/5">
                        <Triangle className="w-4 h-4 text-white dark:text-black fill-white dark:fill-black" />
                    </div>
                    <span className="text-neutral-900 dark:text-white font-bold text-lg tracking-tight">Axiom</span>
                </Link>
            </div>

            {/* Navigation Groups */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-8">

                {/* Group 1: Main */}
                <div>
                    <div className="px-3 mb-2 text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                        Workspace
                    </div>
                    <div className="space-y-1">
                        <ModernNavItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" active={location.pathname === '/dashboard'} color="text-sky-500 dark:text-sky-400" />
                        <ModernNavItem icon={BarChart2} label="Analytics" path="/analysis" color="text-violet-500 dark:text-violet-400" />
                        <ModernNavItem icon={Zap} label="Activity" path="/activity" color="text-amber-500 dark:text-amber-400" />
                    </div>
                </div>

                {/* Group 2: Data */}
                <div>
                    <div className="px-3 mb-2 text-[11px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                        Intelligence
                    </div>
                    <div className="space-y-1">
                        <ModernNavItem icon={PieChart} label="Reports" path="/reports" color="text-emerald-500 dark:text-emerald-400" />
                        <ModernNavItem icon={Folder} label="Archives" path="/history" color="text-rose-500 dark:text-rose-400" />
                        <ModernNavItem icon={Users} label="Team" path="/team" color="text-indigo-500 dark:text-indigo-400" />
                    </div>
                </div>
            </div>

            {/* Bottom Panel */}
            <div className="p-4 border-t border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-black/20">
                <Link to="/settings" className="flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-200/50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-white dark:ring-black">
                        SV
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-neutral-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">Sabari Vadivelan S</p>
                        <p className="text-xs text-neutral-500">Pro Plan</p>
                    </div>
                    <Settings className="w-4 h-4 text-neutral-400 dark:text-neutral-600 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                </Link>
            </div>
        </aside>
    )
}

function ModernNavItem({ icon: Icon, label, path, active, color }) {
    return (
        <Link
            to={path}
            className={`group flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 ${active ? 'bg-neutral-100 dark:bg-white/10' : 'hover:bg-neutral-100 dark:hover:bg-white/5'}`}
        >
            <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${active ? color : 'text-neutral-500 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-300'}`} />
                <span className={`text-sm font-medium ${active ? 'text-neutral-900 dark:text-white' : 'text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`}>
                    {label}
                </span>
            </div>
            {active && <div className={`w-1.5 h-1.5 rounded-full ${color.replace('text-', 'bg-')}`} />}
        </Link>
    )
}
