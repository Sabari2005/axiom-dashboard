import { Search, Bell, Monitor } from 'lucide-react';

export default function ConsoleHeader() {
    return (
        <header className="fixed top-0 left-64 right-0 h-16 bg-[#050505] border-b border-white/10 z-30 flex items-center justify-between px-8">
            {/* Left: Breadcrumbs / Status */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-neutral-500 font-mono text-xs">
                    <span>SYS</span>
                    <span>/</span>
                    <span className="text-white">DASHBOARD</span>
                    <span>/</span>
                    <span className="text-highlight-blue typing-cursor">OVERVIEW</span>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-6">
                {/* Search Input */}
                <div className="flex items-center bg-[#0F0F11] border border-white/10 px-3 py-1.5 w-64 focus-within:border-white/30 transition-colors">
                    <span className="text-neutral-500 mr-2 font-mono text-xs">{'>'}</span>
                    <input
                        type="text"
                        placeholder="EXECUTE SEARCH..."
                        className="bg-transparent border-none text-white placeholder-neutral-700 focus:outline-none w-full text-xs font-mono"
                    />
                </div>

                <div className="h-8 w-px bg-white/10" />

                <div className="flex items-center gap-4">
                    <button className="text-neutral-500 hover:text-white transition-colors relative">
                        <Bell className="w-4 h-4" />
                        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-highlight-blue rounded-none" />
                    </button>

                    <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                        <div className="text-right">
                            <p className="text-xs text-white font-mono uppercase">ADMIN_01</p>
                        </div>
                        <div className="w-8 h-8 bg-white/5 border border-white/10 flex items-center justify-center">
                            <Monitor className="w-4 h-4 text-neutral-400" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
