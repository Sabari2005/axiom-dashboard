import { LayoutDashboard, Search, BarChart2, Settings, History, Bell, Triangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 h-screen w-20 bg-[#0F0F11] border-r border-white/10 flex flex-col items-center py-6 z-40">
            <Link to="/" className="mb-8 group">
                <div className="w-10 h-10 flex items-center justify-center bg-white border border-white rounded-sm group-hover:border-highlight-blue transition-colors relative overflow-hidden">
                    <Triangle className="w-6 h-6 text-black fill-black relative z-10" />
                    <div className="absolute inset-0 bg-highlight-blue opacity-0 group-hover:opacity-20 transition-opacity" />
                </div>
            </Link>

            <nav className="flex-1 flex flex-col gap-6 w-full px-2">
                <NavItem icon={<Search />} active />
                <NavItem icon={<BarChart2 />} />
                <NavItem icon={<History />} />
                <div className="flex-1" />
                <NavItem icon={<Bell />} />
                <NavItem icon={<Settings />} />
            </nav>
        </aside>
    )
}

function NavItem({ icon, active }) {
    return (
        <button className={`p-3 rounded-xl w-full flex justify-center transition-all group relative ${active ? 'bg-white/5 text-highlight-blue' : 'text-neutral-500 hover:text-white hover:bg-white/5'}`}>
            <div className="w-6 h-6 [&>svg]:w-full [&>svg]:h-full">
                {icon}
            </div>
            {active && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-highlight-blue rounded-r-full" />
            )}
        </button>
    )
}
