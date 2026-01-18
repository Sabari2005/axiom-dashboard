import { Search, Command, ArrowRight, Zap, FileText, TrendingUp, X, User, BarChart2, PieChart, Clock, Settings, MessageSquare, ChevronLeft, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PO_RESULTS = [
    { name: 'Carbon Steel Pipe - 100mm', vendor: 'Apex Industries', price: '$3,420', region: 'North America', date: 'Oct 24, 2024', time: '14:30' },
    { name: 'Carbon Steel Pipe - 150mm', vendor: 'Global Steel Corp', price: '$4,100', region: 'Europe (EU)', date: 'Oct 22, 2024', time: '09:15' },
    { name: 'SCS Pipe - Heavy Duty', vendor: 'Titanium Tubs', price: '$6,200', region: 'Asia Pacific', date: 'Oct 26, 2024', time: '10:00' },
    { name: 'Carbon Steel Pipe - 200mm', vendor: 'Pacific Metals', price: '$5,250', region: 'Asia Pacific', date: 'Oct 20, 2024', time: '11:45' },
    // Extra default items
    { name: 'Logistics - Freight A', vendor: 'Maersk Line', price: '$1,200', region: 'Global', date: 'Oct 19, 2024', time: '08:00', isDefault: true },
    { name: 'Industrial Valves', vendor: 'FlowServe', price: '$850', region: 'Europe (EU)', date: 'Oct 18, 2024', time: '16:20', isDefault: true },
];

const TEAM_RESULTS = [
    { name: 'Sabari Vadivelan S', role: 'Admin', email: 'sabari.v@axiom.com', status: 'Online' },
    { name: 'Uvarajan D', role: 'Editor', email: 'uvarajan.d@axiom.com', status: 'Online' },
    { name: 'Kamal M', role: 'Viewer', email: 'kamal.m@axiom.com', status: 'Offline' },
    { name: 'Kaviarasu K', role: 'Viewer', email: 'kaviarasu.k@axiom.com', status: 'Busy' },
];

const ANALYSIS_RESULTS = [
    { name: 'Q4 Revenue Forecast', type: 'Projection', owner: 'Finance Team', date: 'Oct 25, 2024' },
    { name: 'User Growth Rates', type: 'Trend', owner: 'Growth', date: 'Oct 24, 2024' },
    { name: 'Server Cost Analysis', type: 'Report', owner: 'DevOps', date: 'Oct 20, 2024' },
];

const REPORTS_RESULTS = [
    { name: 'Weekly Executive Summary', type: 'PDF', size: '2.4 MB', date: 'Oct 24, 2024' },
    { name: 'Monthly Audit Log', type: 'CSV', size: '14 KB', date: 'Oct 01, 2024' },
    { name: 'Security Compliance Check', type: 'PDF', size: '1.1 MB', date: 'Sep 28, 2024' },
];

const HISTORY_RESULTS = [
    { name: 'Q3 Financial Report', type: 'Archive', size: '45 MB', date: 'Archived on Oct 10' },
    { name: 'Old Client List 2023', type: 'CSV', size: '2.1 MB', date: 'Archived on Sep 15' },
    { name: 'V2 UI Assets', type: 'Zip', size: '142 MB', date: 'Archived on Aug 01' },
];

const ACTIVITY_RESULTS = [
    { action: 'System Update v3.2', user: 'System', date: 'Just now' },
    { action: 'Sabari V updated profile', user: 'Sabari V', date: '2 mins ago' },
    { action: 'New login detected', user: 'Security', date: '1 hour ago' },
    { action: 'Weekly backup completed', user: 'System', date: 'Updated 4 hours ago' },
];

const SETTINGS_RESULTS = [
    { name: 'Dark Mode', path: 'Display > Theme', description: 'Toggle application theme' },
    { name: 'Two-Factor Auth', path: 'Security > 2FA', description: 'Manage security keys' },
    { name: 'Email Notifications', path: 'Notifications', description: 'Configure alerts' },
];

export default function AgentCommandCenter({ isOpen, onClose }) {
    const inputRef = useRef(null);
    const chatInputRef = useRef(null);
    const [query, setQuery] = useState('');
    const [expandedRow, setExpandedRow] = useState(null);
    const [scope, setScope] = useState('local'); // 'local' | 'global'
    const [viewMode, setViewMode] = useState('search'); // 'search' | 'chat'
    const [chatHistory, setChatHistory] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    // Determine Context & Data
    const getContextData = () => {
        if (scope === 'global') {
            return { type: 'default', data: PO_RESULTS, placeholder: 'Ask Axiom Core (Global Procurement DB)...', label: 'Axiom Core' };
        }

        const path = location.pathname;
        if (path.includes('/team')) return { type: 'team', data: TEAM_RESULTS, placeholder: 'Search team members...', label: 'Team Directory' };
        if (path.includes('/analysis')) return { type: 'analysis', data: ANALYSIS_RESULTS, placeholder: 'Search charts & metrics...', label: 'Analytics Library' };
        if (path.includes('/reports')) return { type: 'reports', data: REPORTS_RESULTS, placeholder: 'Search report files...', label: 'Report Archives' };
        if (path.includes('/history')) return { type: 'history', data: HISTORY_RESULTS, placeholder: 'Search archived items...', label: 'Archives' };
        if (path.includes('/activity')) return { type: 'activity', data: ACTIVITY_RESULTS, placeholder: 'Search timeline events...', label: 'Activity Feed' };
        if (path.includes('/settings')) return { type: 'settings', data: SETTINGS_RESULTS, placeholder: 'Search settings...', label: 'Configuration' };

        // Default to global if no specific page context
        return { type: 'default', data: PO_RESULTS, placeholder: 'Ask Axiom AI to analyze, search, or generate...', label: 'Live Data' };
    };

    const context = getContextData();

    // Filter Data
    const displayData = context.data.filter(item => {
        if (!query) return context.type === 'default' ? (item.isDefault || !item.isDefault) : true;
        const q = query.toLowerCase();

        if (context.type === 'team') return item.name.toLowerCase().includes(q) || item.email.toLowerCase().includes(q);
        if (context.type === 'analysis') return item.name.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
        if (context.type === 'reports') return item.name.toLowerCase().includes(q);
        if (context.type === 'history') return item.name.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
        if (context.type === 'activity') return item.action.toLowerCase().includes(q) || item.user.toLowerCase().includes(q);
        if (context.type === 'settings') return item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);

        return item.name.toLowerCase().includes(q) || item.vendor.toLowerCase().includes(q);
    });

    useEffect(() => {
        if (isOpen) {
            if (viewMode === 'search' && inputRef.current) setTimeout(() => inputRef.current.focus(), 10);
            if (viewMode === 'chat' && chatInputRef.current) setTimeout(() => chatInputRef.current.focus(), 10);
        }
    }, [isOpen, viewMode]);

    // Reset scope when location changes, or keep it sticky? 
    // Let's reset to local on open/close or location change for predictability, 
    // unless user specifically wants sticky. For now, reset on location change.
    useEffect(() => {
        if (viewMode === 'search') setScope('local');
    }, [location.pathname, isOpen]);

    const handleItemClick = (item) => {
        if (context.type === 'default') {
            // Deep Dive Logic
            navigate('/analysis', { state: { selectedItem: item } });
            setViewMode('chat');
            setChatHistory([
                { role: 'system', content: `I've opened the deep dive analysis for **${item.name}**. Accessing real-time market data...` },
                { role: 'assistant', content: `Here is the executive summary for **${item.name}**:\n\n- **Trend**: Prices are trending **down** (Wait 3-5 days).\n- **Vendor**: **${item.vendor}** shows 98% reliability score.\n- **Action**: Recommended to **hold** procurement for optimal pricing.\n\nWould you like me to simulate a bulk order scenario?` }
            ]);
        } else {
            // Standard expansion for other types (if any) or existing behavior
            setExpandedRow(expandedRow === item ? null : item);
        }
    };

    const handleChatSubmit = (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        const newHistory = [...chatHistory, { role: 'user', content: chatInput }];
        setChatHistory(newHistory);
        setChatInput('');

        // Mock response
        setTimeout(() => {
            setChatHistory(prev => [...prev, { role: 'assistant', content: "That's a good question. The reliability score reflects 2 late deliveries in the last quarter, but their quality acceptance rate remains at 99.8%. The market volatility index suggests this is a stable time to negotiate." }]);
        }, 1000);
    };

    if (!isOpen) return null;

    // Search Mode Layout (Centered Modal)
    if (viewMode === 'search') {
        return (
            <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Command Window */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="relative w-full max-w-2xl bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-3xl border border-neutral-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[60vh] min-h-[500px]"
                >
                    {/* Search Mode UI */}
                    <div className="flex items-center justify-between px-4 py-2 bg-neutral-50/50 dark:bg-white/5 border-b border-neutral-200 dark:border-white/5">
                        <div className="flex gap-1">
                            <button
                                onClick={() => setScope('local')}
                                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${scope === 'local'
                                    ? 'bg-white dark:bg-white/10 text-neutral-900 dark:text-white shadow-sm'
                                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-300'
                                    }`}
                            >
                                Page Context
                            </button>
                            <button
                                onClick={() => setScope('global')}
                                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${scope === 'global'
                                    ? 'bg-white dark:bg-white/10 text-indigo-600 dark:text-indigo-400 shadow-sm'
                                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-300'
                                    }`}
                            >
                                Axiom Core
                            </button>
                        </div>
                        {scope === 'global' && (
                            <span className="text-[10px] text-indigo-500 font-medium flex items-center gap-1">
                                <Zap className="w-3 h-3" /> AI Procurement Active
                            </span>
                        )}
                    </div>

                    <div className="flex items-center px-4 py-4 border-b border-neutral-200 dark:border-white/5 gap-3">
                        <Command className="w-5 h-5 text-neutral-400 dark:text-neutral-500" />
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={context.placeholder}
                            className="flex-1 bg-transparent border-none outline-none text-lg text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 font-medium"
                        />
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-neutral-100 dark:bg-white/10 px-1.5 py-0.5 rounded text-neutral-500 dark:text-neutral-400 font-mono border border-neutral-200 dark:border-white/5">ESC</span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
                        <div className="p-4">
                            <h4 className="text-xs font-semibold text-neutral-500 mb-3 px-2 uppercase tracking-wider flex items-center justify-between">
                                <span>{query ? `Results: ${query}` : (context.label)}</span>
                                <span className="text-indigo-400">{query ? `Found ${displayData.length} matches` : 'Context Active'}</span>
                            </h4>

                            <div className="border border-neutral-200 dark:border-white/10 rounded-xl overflow-hidden bg-neutral-50/50 dark:bg-white/[0.02]">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-neutral-100/50 dark:bg-white/5 border-b border-neutral-200 dark:border-white/5 text-neutral-500 dark:text-neutral-400">
                                        <tr>
                                            {context.type === 'team' && (
                                                <>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Name</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Role</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Email</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">Status</th>
                                                </>
                                            )}
                                            {context.type === 'analysis' && (
                                                <>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Chart Name</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Type</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Owner</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">Date</th>
                                                </>
                                            )}
                                            {context.type === 'reports' && (
                                                <>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Report Name</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Format</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Size</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">Created</th>
                                                </>
                                            )}
                                            {context.type === 'history' && (
                                                <>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Item Name</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Type</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Size</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">Archived</th>
                                                </>
                                            )}
                                            {context.type === 'activity' && (
                                                <>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Event</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">User</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">Time</th>
                                                </>
                                            )}
                                            {context.type === 'settings' && (
                                                <>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Setting</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Location</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Description</th>
                                                </>
                                            )}
                                            {context.type === 'default' && (
                                                <>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Name</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Vendor</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider text-right">Price</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Region</th>
                                                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Date</th>
                                                </>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-100 dark:divide-white/5">
                                        {displayData.map((item, i) => (
                                            <>
                                                <tr
                                                    key={i}
                                                    onClick={() => handleItemClick(item)}
                                                    className={`group transition-colors cursor-pointer ${expandedRow === i ? 'bg-neutral-50 dark:bg-white/5' : 'hover:bg-neutral-50 dark:hover:bg-white/5'
                                                        }`}
                                                >
                                                    {context.type === 'team' && (
                                                        <>
                                                            <td className="px-4 py-3 text-neutral-900 dark:text-white font-medium flex items-center gap-3">
                                                                <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-500 flex items-center justify-center text-xs">
                                                                    <User className="w-3 h-3" />
                                                                </div>
                                                                {item.name}
                                                            </td>
                                                            <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300">{item.role}</td>
                                                            <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400 font-mono text-xs">{item.email}</td>
                                                            <td className="px-4 py-3 text-right">
                                                                <span className={`text-xs px-2 py-0.5 rounded-full ${item.status === 'Online' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-neutral-500/10 text-neutral-500'}`}>
                                                                    {item.status}
                                                                </span>
                                                            </td>
                                                        </>
                                                    )}
                                                    {context.type === 'analysis' && (
                                                        <>
                                                            <td className="px-4 py-3 text-neutral-900 dark:text-white font-medium flex items-center gap-3">
                                                                <div className="w-6 h-6 rounded-full bg-violet-500/20 text-violet-500 flex items-center justify-center text-xs">
                                                                    <TrendingUp className="w-3 h-3" />
                                                                </div>
                                                                {item.name}
                                                            </td>
                                                            <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300">{item.type}</td>
                                                            <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">{item.owner}</td>
                                                            <td className="px-4 py-3 text-right text-neutral-500 font-mono text-xs">{item.date}</td>
                                                        </>
                                                    )}
                                                    {context.type === 'reports' && (
                                                        <>
                                                            <td className="px-4 py-3 text-neutral-900 dark:text-white font-medium flex items-center gap-3">
                                                                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-xs">
                                                                    <FileText className="w-3 h-3" />
                                                                </div>
                                                                {item.name}
                                                            </td>
                                                            <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300">{item.type}</td>
                                                            <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400 font-mono text-xs">{item.size}</td>
                                                            <td className="px-4 py-3 text-right text-neutral-500 font-mono text-xs">{item.date}</td>
                                                        </>
                                                    )}
                                                    {context.type === 'history' && (
                                                        <>
                                                            <td className="px-4 py-3 text-neutral-900 dark:text-white font-medium flex items-center gap-3">
                                                                <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center text-xs">
                                                                    <Clock className="w-3 h-3" />
                                                                </div>
                                                                {item.name}
                                                            </td>
                                                            <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300">{item.type}</td>
                                                            <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400 font-mono text-xs">{item.size}</td>
                                                            <td className="px-4 py-3 text-right text-neutral-500 font-mono text-xs">{item.date}</td>
                                                        </>
                                                    )}
                                                    {context.type === 'activity' && (
                                                        <>
                                                            <td className="px-4 py-3 text-neutral-900 dark:text-white font-medium flex items-center gap-3">
                                                                <div className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center text-xs">
                                                                    <Zap className="w-3 h-3" />
                                                                </div>
                                                                {item.action}
                                                            </td>
                                                            <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300">{item.user}</td>
                                                            <td className="px-4 py-3 text-right text-neutral-500 font-mono text-xs">{item.date}</td>
                                                        </>
                                                    )}
                                                    {context.type === 'settings' && (
                                                        <>
                                                            <td className="px-4 py-3 text-neutral-900 dark:text-white font-medium flex items-center gap-3">
                                                                <div className="w-6 h-6 rounded-full bg-neutral-500/20 text-neutral-500 flex items-center justify-center text-xs">
                                                                    <Settings className="w-3 h-3" />
                                                                </div>
                                                                {item.name}
                                                            </td>
                                                            <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300 font-mono text-xs">{item.path}</td>
                                                            <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">{item.description}</td>
                                                        </>
                                                    )}
                                                    {context.type === 'default' && (
                                                        <>
                                                            <td className="px-4 py-3 text-neutral-900 dark:text-white font-medium flex items-center gap-2">
                                                                {item.name}
                                                                {item.name.includes('SCS') && <Zap className="w-3 h-3 text-indigo-500" fill="currentColor" />}
                                                            </td>
                                                            <td className="px-4 py-3 text-neutral-600 dark:text-neutral-300">{item.vendor}</td>
                                                            <td className="px-4 py-3 text-right font-mono text-emerald-600 dark:text-emerald-400">{item.price}</td>
                                                            <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">{item.region}</td>
                                                            <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">{item.date}</td>
                                                        </>
                                                    )}
                                                </tr>
                                            </>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Footer - Only show in Search Mode */}
                    <div className="p-2 border-t border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-white/[0.02] flex justify-between items-center text-[10px] text-neutral-400 dark:text-neutral-500 px-4">
                        <span>Axiom Core v3.1</span>
                        <div className="flex gap-3">
                            <span className="flex items-center gap-1"><ArrowRight className="w-3 h-3" /> Execute</span>
                            <span className="flex items-center gap-1"><X className="w-3 h-3" /> Cancel</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    // Chat Mode Layout (Side Docked Panel)
    return (
        <AnimatePresence>
            <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed right-4 top-4 bottom-4 w-[400px] z-[60] bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-3xl border border-neutral-200 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
                {/* Chat Mode UI */}
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-white/5 drag-handle">
                        <button
                            onClick={() => setViewMode('search')}
                            className="flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" /> Back to Search
                        </button>
                        <div className="flex items-center gap-2">
                            <button onClick={onClose} className="p-1 hover:bg-neutral-100 dark:hover:bg-white/10 rounded-md transition-colors text-neutral-400 hover:text-neutral-500">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-indigo-50/50 dark:bg-indigo-500/5 py-1.5 px-4 flex items-center gap-2 justify-center border-b border-indigo-100 dark:border-indigo-500/10">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Axiom Assistant On-Call</span>
                    </div>

                    {/* Chat History */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
                        {chatHistory.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                    ? 'bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-500/10'
                                    : 'bg-neutral-100 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 rounded-bl-none'
                                    }`}>
                                    <SimpleMarkdown content={msg.content} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-neutral-200 dark:border-white/5 bg-white dark:bg-[#0A0A0A]">
                        <form onSubmit={handleChatSubmit} className="relative">
                            <input
                                ref={chatInputRef}
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                placeholder="Ask follow-up questions..."
                                className="w-full pl-4 pr-10 py-3 bg-neutral-100 dark:bg-white/5 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-sm text-neutral-900 dark:text-white transition-all shadow-inner"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors shadow-sm"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    )
}

function ActionItem({ icon: Icon, label, shortcut }) {
    return (
        <button className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-white/5 group transition-colors text-left">
            <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                <span className="text-neutral-300 group-hover:text-white text-sm transition-colors">{label}</span>
            </div>
            {shortcut && (
                <span className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded text-neutral-500 group-hover:bg-white/10 group-hover:text-neutral-300 transition-all font-mono border border-white/5 opacity-0 group-hover:opacity-100">
                    {shortcut}
                </span>
            )}
        </button>
    )
}

function SimpleMarkdown({ content }) {
    if (!content) return null;

    // Split by newlines to handle paragraphs/lists
    const lines = content.split('\n');

    return (
        <div className="space-y-1">
            {lines.map((line, i) => {
                // List item
                if (line.trim().startsWith('- ')) {
                    return (
                        <div key={i} className="flex gap-2 ml-1">
                            <span className="text-current opacity-70 mt-1.5">•</span>
                            <span className="flex-1">{parseBold(line.trim().substring(2))}</span>
                        </div>
                    );
                }

                // Regular paragraph
                if (line.trim() === '') return <div key={i} className="h-2" />;

                return <p key={i}>{parseBold(line)}</p>;
            })}
        </div>
    );
}

// Helper to parse **bold** text
function parseBold(text) {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={index} className="font-bold">{part.slice(2, -2)}</strong>;
        }
        return part;
    });
}
