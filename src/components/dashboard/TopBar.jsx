import { Search, User, Terminal } from 'lucide-react';

export default function TopBar() {
    return (
        <header className="fixed top-0 left-20 right-0 h-16 bg-[#050505]/80 backdrop-blur-md border-b border-white/10 z-30 flex items-center justify-between px-8">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-white/50">
                    <Terminal className="w-4 h-4" />
                    <span className="text-sm font-mono">/console/dashboard</span>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-neutral-400 font-mono tracking-wide uppercase">System Online</span>
                </div>

                <div className="flex items-center gap-4 pl-6 border-l border-white/10">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm text-white font-medium">Administrator</p>
                        <p className="text-xs text-neutral-500 font-mono">admin@hp.com</p>
                    </div>
                    <div className="w-9 h-9 rounded bg-[#161618] border border-white/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-neutral-400" />
                    </div>
                </div>
            </div>
        </header>
    )
}
