import { Search, Bell, ChevronDown } from 'lucide-react';

export default function FloatingHeader() {
    return (
        <header className="fixed top-6 left-32 right-6 h-20 flex items-center justify-between z-30 pointer-events-none">
            {/* Left: Search (Pointer events enabled for this child) */}
            <div className="pointer-events-auto">
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-highlight-blue/20 to-highlight-purple/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                    <div className="relative flex items-center bg-[#0F0F11]/80 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 shadow-lg w-96 transition-all group-focus-within:w-[32rem] group-focus-within:border-highlight-blue/50">
                        <Search className="w-5 h-5 text-neutral-500 mr-3" />
                        <input
                            type="text"
                            placeholder="Ask Axiom to analyze spend..."
                            className="bg-transparent border-none text-white placeholder-neutral-500 focus:outline-none w-full text-sm font-medium"
                        />
                        <div className="hidden group-focus-within:flex items-center gap-2 text-[10px] text-neutral-500 font-mono border-l border-white/10 pl-3">
                            <span>⌘</span>
                            <span>K</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Profile (Pointer events enabled) */}
            <div className="pointer-events-auto flex items-center gap-4">
                <button className="w-12 h-12 rounded-2xl bg-[#0F0F11]/80 backdrop-blur-xl border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/30 transition-all shadow-lg relative group">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0F0F11]" />
                </button>

                <div className="flex items-center gap-3 pl-2 p-2 pr-4 bg-[#0F0F11]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg hover:border-white/30 transition-all cursor-pointer">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-highlight-blue to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-inner">
                        AD
                    </div>
                    <div className="text-left hidden sm:block">
                        <p className="text-xs font-bold text-white leading-none mb-1">Admin User</p>
                        <p className="text-[10px] text-neutral-500 font-mono leading-none">admin@hp.com</p>
                    </div>
                    <ChevronDown className="w-3 h-3 text-neutral-500" />
                </div>
            </div>
        </header>
    )
}
