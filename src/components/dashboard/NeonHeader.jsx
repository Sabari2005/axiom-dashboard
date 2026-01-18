import { Search, Bell, Grid } from 'lucide-react';

export default function NeonHeader() {
    return (
        <header className="fixed top-0 left-72 right-0 h-20 bg-[#030305]/80 backdrop-blur-md border-b border-white/10 z-30 flex items-center justify-between px-8">
            {/* Search - Glowing Field */}
            <div className="w-96 relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-highlight-blue to-purple-600 rounded-lg opacity-20 group-focus-within:opacity-100 transition-opacity blur duration-500" />
                <div className="relative flex items-center bg-[#0a0a0c] border border-white/10 rounded-lg px-4 py-2.5">
                    <Search className="w-4 h-4 text-neutral-500 group-focus-within:text-highlight-blue transition-colors mr-3" />
                    <input
                        type="text"
                        placeholder="Search Intelligence Database..."
                        className="bg-transparent border-none text-white placeholder-neutral-600 focus:outline-none w-full text-sm font-medium"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-highlight-blue/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all">
                    <Grid className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-highlight-blue/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all relative">
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-2 right-3 w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                    <span className="absolute top-2 right-3 w-1.5 h-1.5 bg-red-500 rounded-full" />
                </button>

                <div className="h-8 w-px bg-white/10 mx-2" />

                <div className="flex items-center gap-3 pl-2 py-1 pr-4 bg-white/5 border border-white/10 rounded-lg cursor-pointer hover:bg-white/10 transition-colors">
                    <div className="w-8 h-8 rounded bg-gradient-to-r from-blue-600 to-purple-600 p-[1px]">
                        <div className="w-full h-full bg-black rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">AC</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-white leading-none mb-1">Alex Chen</p>
                        <p className="text-[10px] text-highlight-blue leading-none">Level 4 Admin</p>
                    </div>
                </div>
            </div>
        </header>
    )
}
