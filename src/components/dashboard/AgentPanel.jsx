import { MessageSquare, Send, Sparkles, TrendingDown, AlertCircle, X, Maximize2, Minimize2 } from 'lucide-react';
import { useState } from 'react';
import { createPortal } from 'react-dom';

export default function AgentPanel({ onClose }) {
    const [isExpanded, setIsExpanded] = useState(false);

    // Common Content to render in both states
    const panelContent = (
        <div className={`flex flex-col bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-2xl border border-neutral-200 dark:border-white/10 shadow-2xl transition-all duration-300 ease-in-out ${isExpanded ? 'fixed inset-4 z-[100] rounded-2xl' : 'w-[380px] h-[600px] rounded-2xl'}`}>
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-white/5 rounded-t-2xl">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center border border-indigo-500/20">
                        <MessageSquare className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="text-neutral-900 dark:text-white font-bold text-sm">Axiom Assistant</h3>
                        <span className="text-[10px] text-emerald-500 dark:text-emerald-400 flex items-center gap-1 uppercase tracking-wider font-medium">
                            <span className="w-1 h-1 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                            Online
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-1 z-50">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setIsExpanded(!isExpanded);
                        }}
                        className="p-1.5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors rounded-md hover:bg-neutral-100 dark:hover:bg-white/5"
                    >
                        {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onClose();
                        }}
                        className="p-1.5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors rounded-md hover:bg-neutral-100 dark:hover:bg-white/5"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">

                {/* Agent Message */}
                <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center flex-shrink-0 border border-indigo-500/20">
                        <MessageSquare className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                    </div>
                    <div className="space-y-2 max-w-[85%]">
                        <div className="bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-white/5 rounded-2xl p-3 rounded-tl-none shadow-sm dark:shadow-none">
                            <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed mb-3">
                                I've detected a saving opportunity in <strong>Steel Pipes</strong>.
                            </p>
                            <div className="space-y-2">
                                <div className="flex items-start gap-2 bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
                                    <TrendingDown className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 mt-0.5" />
                                    <span className="text-xs text-emerald-600 dark:text-emerald-200">Price -4% (Global Index).</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Suggestions */}
                <div className="pl-11 flex flex-wrap gap-2">
                    <button className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 border border-neutral-200 dark:border-white/5 transition-colors text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white">
                        Analyze Risk
                    </button>
                    <button className="text-xs px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 flex items-center gap-1 hover:bg-indigo-500/20 transition-colors">
                        <Sparkles className="w-3 h-3" /> Negotiate
                    </button>
                </div>
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-neutral-200 dark:border-white/5 bg-neutral-100 dark:bg-black/40 rounded-b-2xl">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Ask Axiom..."
                        className="w-full bg-white dark:bg-[#111] border border-neutral-200 dark:border-white/10 rounded-xl pl-4 pr-10 py-2.5 text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 placeholder-neutral-400 dark:placeholder-neutral-600 transition-all shadow-sm dark:shadow-none"
                    />
                    <button className="absolute right-2 top-2 p-1 bg-indigo-600 rounded-lg text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20">
                        <Send className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </div>
    );

    if (isExpanded) {
        return createPortal(
            <div className="fixed inset-0 z-[1000] pointer-events-none flex items-center justify-center">
                <div className="pointer-events-auto w-full h-full">
                    {panelContent}
                </div>
            </div>,
            document.body
        );
    }

    return panelContent;
}
