import { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import ResultsView from '../components/dashboard/ResultsView';
import { Search } from 'lucide-react';

export default function Dashboard() {
    const [query, setQuery] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            setHasSearched(true);
        }
    };

    return (
        <DashboardLayout showGlobalSearch={false}>
            {!hasSearched ? (
                <div className="flex flex-col items-center justify-center min-h-[80vh] text-center fade-in">
                    <h1 className="text-4xl font-bold text-neutral-900 dark:text-white mb-6">What would you like to procure today?</h1>

                    <div className="relative w-full max-w-2xl group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-6 w-6 text-gray-400 group-focus-within:text-accent transition-colors" />
                        </div>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleSearch}
                            className="block w-full pl-12 pr-4 py-4 bg-white dark:bg-[#151515] border border-neutral-200 dark:border-white/20 rounded-2xl text-lg text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent transition-all shadow-xl hover:bg-neutral-50 dark:hover:bg-[#1A1A1A] focus:bg-white dark:focus:bg-black"
                            placeholder="Describe the item (e.g. 'Carbon Steel Pipe 100mm')"
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                            <span className="text-xs bg-neutral-100 dark:bg-white/10 border border-neutral-200 dark:border-white/20 px-2 py-1 rounded text-neutral-500 dark:text-neutral-300 font-medium shadow-sm">Enter</span>
                        </div>
                    </div>

                    {/* Search Filters */}
                    <div className="mt-4 flex gap-2 justify-center fade-in delay-100">
                        <span className="text-xs text-neutral-400 dark:text-neutral-500 py-1.5">Filters:</span>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 border border-neutral-200 dark:border-white/5 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
                            <span>#</span> PO Number
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 border border-neutral-200 dark:border-white/5 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
                            <span>@</span> Vendor
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 border border-neutral-200 dark:border-white/5 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
                            <span>📅</span> Date Range
                        </button>
                    </div>

                    <div className="mt-8 flex gap-4 text-sm text-gray-500">
                        <span>Trending:</span>
                        <button className="hover:text-accent transition-colors" onClick={() => { setQuery('Valves DN50'); setHasSearched(true); }}>Valves DN50</button>
                        <button className="hover:text-accent transition-colors" onClick={() => { setQuery('Safety Shoes'); setHasSearched(true); }}>Safety Shoes</button>
                        <button className="hover:text-accent transition-colors" onClick={() => { setQuery('Lubricants'); setHasSearched(true); }}>Lubricants</button>
                    </div>
                </div>
            ) : (
                <ResultsView
                    query={query || "Carbon Steel Pipe 100mm"}
                    onClose={() => setHasSearched(false)}
                />
            )}
        </DashboardLayout>
    )
}
