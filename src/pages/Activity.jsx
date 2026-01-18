import { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { CheckCircle2, Clock, FileText, AlertTriangle, User, Activity as ActivityIcon, Shield, Zap, Server, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STATS = [
    { label: 'Events Today', value: '142', trend: '+18 vs yesterday', icon: ActivityIcon, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Critical Alerts', value: '2', trend: 'Requires attention', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Active Users', value: '24', trend: 'Currently online', icon: User, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
];

const ACTIVITIES = [
    { id: 1, type: 'success', category: 'Approvals', title: 'Procurement Request Approved', time: '10:42 AM', desc: 'Carbon Steel Pipes request #2991 approved by Alex.', user: 'Alex Chen', date: 'Today' },
    { id: 2, type: 'warning', category: 'Alerts', title: 'Low Stock Alert', time: '09:15 AM', desc: 'Inventory for Drill Bits below 15% threshold.', user: 'System', date: 'Today' },
    { id: 3, type: 'info', category: 'System', title: 'New Supplier Added', time: '08:30 AM', desc: 'GlobalSteel Corp added to verified list.', user: 'Sarah Jenks', date: 'Today' },
    { id: 4, type: 'info', category: 'System', title: 'Contract Renewal', time: '4:00 PM', desc: 'Annual maintenance contract generated for review.', user: 'System', date: 'Yesterday' },
    { id: 5, type: 'success', category: 'Approvals', title: 'Audit Completed', time: '11:20 AM', desc: 'Monthly compliance audit passed with 99% score.', user: 'Compliance Bot', date: 'Yesterday' },
    { id: 6, type: 'warning', category: 'Security', title: 'Failed Login Attempt', time: '09:45 AM', desc: 'Multiple failed attempts from IP 192.168.1.105', user: 'Security Bot', date: 'Yesterday' },
];

const SYSTEM_STATUS = [
    { name: 'API Gateway', status: 'Operational', uptime: '99.99%', icon: Zap, color: 'text-emerald-500' },
    { name: 'Database Clusters', status: 'Operational', uptime: '99.95%', icon: Server, color: 'text-emerald-500' },
    { name: 'Auth Services', status: 'Degraded', uptime: '98.50%', icon: Shield, color: 'text-amber-500' },
];

const CATEGORIES = ['All', 'Alerts', 'Approvals', 'System', 'Security'];

export default function Activity() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredActivities = activeCategory === 'All'
        ? ACTIVITIES
        : ACTIVITIES.filter(a => a.category === activeCategory);

    // Group by date
    const groupedActivities = filteredActivities.reduce((acc, curr) => {
        (acc[curr.date] = acc[curr.date] || []).push(curr);
        return acc;
    }, {});

    return (
        <DashboardLayout>
            <div className="space-y-8 pb-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Activity Stream</h1>
                        <p className="text-neutral-500 dark:text-neutral-400">Real-time logs, system alerts, and user actions.</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/10 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors text-sm font-medium shadow-sm dark:shadow-none">
                            <Filter className="w-4 h-4" /> Filter Logs
                        </button>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {STATS.map((stat, i) => (
                        <StatsCard key={i} {...stat} />
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Timeline */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Tabs */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${activeCategory === cat
                                            ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-md'
                                            : 'bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-white/5'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Timeline */}
                        <div className="space-y-8">
                            {Object.entries(groupedActivities).map(([date, items]) => (
                                <div key={date} className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <h3 className="text-sm font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">{date}</h3>
                                        <div className="h-px flex-1 bg-neutral-200 dark:bg-white/5" />
                                    </div>
                                    <div className="relative border-l border-neutral-200 dark:border-white/10 ml-4 space-y-8">
                                        {items.map((item) => (
                                            <div key={item.id} className="relative pl-8 group">
                                                <div className={`absolute -left-2.5 top-0 w-5 h-5 rounded-full border-2 border-white dark:border-[#050505] flex items-center justify-center transition-transform group-hover:scale-110 ${item.type === 'success' ? 'bg-emerald-500' :
                                                        item.type === 'warning' ? 'bg-amber-500' :
                                                            'bg-indigo-500'
                                                    }`}>
                                                    {item.type === 'success' ? <CheckCircle2 className="w-3 h-3 text-white dark:text-black" /> :
                                                        item.type === 'warning' ? <AlertTriangle className="w-3 h-3 text-white dark:text-black" /> :
                                                            <FileText className="w-3 h-3 text-white dark:text-black" />}
                                                </div>

                                                <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl p-5 hover:shadow-lg dark:hover:shadow-white/5 hover:border-neutral-300 dark:hover:border-white/20 transition-all cursor-default">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div>
                                                            <h3 className="text-neutral-900 dark:text-white font-semibold">{item.title}</h3>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                <span className="text-xs px-2 py-0.5 rounded bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-white/5 font-medium">{item.category}</span>
                                                            </div>
                                                        </div>
                                                        <span className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
                                                            <Clock className="w-3.5 h-3.5" /> {item.time}
                                                        </span>
                                                    </div>
                                                    <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4 leading-relaxed">{item.desc}</p>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-white/10 dark:to-white/5 flex items-center justify-center">
                                                            <User className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-400" />
                                                        </div>
                                                        <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">{item.user}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl p-5 shadow-sm dark:shadow-none">
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                                <ActivityIcon className="w-5 h-5 text-emerald-500" />
                                System Health
                            </h3>
                            <div className="space-y-5">
                                {SYSTEM_STATUS.map((sys, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg bg-neutral-100 dark:bg-white/5 ${sys.color}`}>
                                                <sys.icon className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-medium text-neutral-900 dark:text-white">{sys.name}</h4>
                                                <p className="text-xs text-neutral-500">{sys.status}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-mono font-medium text-neutral-900 dark:text-white bg-neutral-100 dark:bg-white/5 px-2 py-1 rounded-lg">
                                            {sys.uptime}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 pt-6 border-t border-neutral-100 dark:border-white/5">
                                <button className="w-full py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-xl text-sm font-medium hover:opacity-90 transition-opacity">
                                    View System Logs
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

function StatsCard({ icon: Icon, label, value, trend, color, bg }) {
    return (
        <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl p-5 flex items-start justify-between shadow-sm dark:shadow-none transition-all hover:shadow-md dark:hover:shadow-white/5">
            <div>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium mb-1">{label}</p>
                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">{value}</h3>
                <p className="text-xs text-neutral-400 mt-2 font-medium">{trend}</p>
            </div>
            <div className={`p-3 rounded-xl ${bg} ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
        </div>
    );
}
