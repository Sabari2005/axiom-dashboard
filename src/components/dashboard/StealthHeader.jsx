import { Search, Bell, ChevronRight, Slash } from 'lucide-react';

export default function StealthHeader() {
    return (
        <header className="fixed top-0 left-64 right-0 h-16 flex items-center justify-between px-10 z-30 pointer-events-none">
            {/* Minimal Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm pointer-events-auto">
                <span className="text-neutral-500">axiom</span>
                <Slash className="w-3 h-3 text-neutral-700 -rotate-12" />
                <span className="text-neutral-500">dashboard</span>
                <Slash className="w-3 h-3 text-neutral-700 -rotate-12" />
                <span className="text-white font-medium">overview</span>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6 pointer-events-auto">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0F0F11] border border-white/5 rounded-full shadow-sm hover:border-white/10 transition-colors cursor-text group w-64">
                    <Search className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400" />
                    <span className="text-xs text-neutral-600 group-hover:text-neutral-500">Search for anything...</span>
                </div>

                <button className="text-neutral-500 hover:text-white transition-colors">
                    <Bell className="w-4 h-4" />
                </button>
            </div>
        </header>
    )
}
