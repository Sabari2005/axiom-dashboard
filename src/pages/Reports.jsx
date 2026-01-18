import { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { FileText, Download, MoreVertical, FileBarChart, Calendar, HardDrive, Clock, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STATS = [
    { label: 'Reports Generated', value: '1,284', trend: '+12% this month', icon: FileBarChart, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { label: 'Storage Used', value: '45.2 GB', trend: '65% of quota', icon: HardDrive, color: 'text-rose-500', bg: 'bg-rose-500/10' },
    { label: 'Scheduled', value: '8', trend: 'Next run: 2h', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
];

const REPORTS = [
    { title: 'Q4 2024 Financial Overview', type: 'PDF', size: '2.4 MB', date: 'Jan 12, 2025', category: 'Financial' },
    { title: 'Supplier Compliance Matrix', type: 'XLSX', size: '1.1 MB', date: 'Jan 10, 2025', category: 'Operational' },
    { title: 'Inventory Forecast 2025', type: 'CSV', size: '850 KB', date: 'Jan 08, 2025', category: 'Inventory' },
    { title: 'Audit Log Export', type: 'CSV', size: '4.2 MB', date: 'Jan 05, 2025', category: 'Audit' },
    { title: 'Risk Assessment Report', type: 'PDF', size: '1.8 MB', date: 'Dec 28, 2024', category: 'Internal' },
    { title: 'Procurement Strategy Memo', type: 'PDF', size: '500 KB', date: 'Dec 20, 2024', category: 'Internal' },
];

const SCHEDULED = [
    { title: 'Weekly Inventory Sync', frequency: 'Every Monday', next: 'Mon, 9:00 AM' },
    { title: 'Monthly Financial Rollup', frequency: 'First of month', next: 'Feb 1, 12:00 AM' },
    { title: 'Supplier Performance', frequency: 'Bi-weekly', next: 'Jan 24, 2:00 PM' },
];

const CATEGORIES = ['All', 'Financial', 'Operational', 'Inventory', 'Audit'];

export default function Reports() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredReports = activeCategory === 'All'
        ? REPORTS
        : REPORTS.filter(r => r.category === activeCategory);

    return (
        <DashboardLayout>
            <div className="space-y-8 pb-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Documents & Reports</h1>
                        <p className="text-neutral-500 dark:text-neutral-400">Access generated intelligence reports and automated exports.</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20 font-medium">
                        <FileBarChart className="w-4 h-4" />
                        Generate New Report
                    </button>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {STATS.map((stat, i) => (
                        <StatsCard key={i} {...stat} />
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Categories */}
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

                        {/* Reports Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <AnimatePresence mode='popLayout'>
                                {filteredReports.map((doc, i) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        key={doc.title} // Use unique key for layout animation
                                        className="group bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl p-4 hover:shadow-lg dark:hover:shadow-white/5 transition-all cursor-pointer flex flex-col justify-between min-h-[180px]"
                                    >
                                        <div>
                                            <div className="flex justify-between items-start mb-4">
                                                <div className={`p-3 rounded-xl ${doc.type === 'PDF' ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400' : doc.type === 'XLSX' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'}`}>
                                                    <FileText className="w-6 h-6" />
                                                </div>
                                                <button className="text-neutral-400 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-white p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors">
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <h3 className="text-neutral-900 dark:text-white font-semibold mb-1 line-clamp-2 leading-tight">{doc.title}</h3>
                                            <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-500">
                                                <span className="bg-neutral-100 dark:bg-white/5 px-2 py-0.5 rounded text-neutral-600 dark:text-neutral-400">{doc.category}</span>
                                                <span>•</span>
                                                <span className="font-mono">{doc.size}</span>
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t border-neutral-100 dark:border-white/5 flex items-center justify-between mt-4">
                                            <span className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
                                                <Calendar className="w-3.5 h-3.5" /> {doc.date}
                                            </span>
                                            <button className="p-2 text-neutral-400 hover:text-indigo-600 dark:hover:text-white hover:bg-indigo-50 dark:hover:bg-white/5 rounded-lg transition-colors">
                                                <Download className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl p-5 shadow-sm dark:shadow-none">
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-indigo-500" />
                                Scheduled Reports
                            </h3>
                            <div className="space-y-4">
                                {SCHEDULED.map((item, i) => (
                                    <div key={i} className="group flex items-start gap-3 pb-4 border-b border-neutral-100 dark:border-white/5 last:border-0 last:pb-0">
                                        <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                                        <div className="flex-1">
                                            <h4 className="text-sm font-medium text-neutral-900 dark:text-white group-hover:text-indigo-500 transition-colors">{item.title}</h4>
                                            <p className="text-xs text-neutral-500 mt-0.5">{item.frequency}</p>
                                        </div>
                                        <span className="text-[10px] font-medium bg-neutral-100 dark:bg-white/5 px-2 py-1 rounded-lg text-neutral-500">
                                            {item.next.split(',')[0]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-4 py-2 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white border border-dashed border-neutral-200 dark:border-white/10 rounded-xl hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors">
                                + Schedule New Report
                            </button>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg mb-2">Need Custom Data?</h3>
                                <p className="text-sm text-white/80 mb-4 leading-relaxed">Ask Axiom AI to generate a specific report analysis for you instantly.</p>
                                <button className="w-full py-2.5 bg-white text-indigo-600 font-semibold rounded-xl text-sm shadow-lg hover:bg-indigo-50 transition-colors">
                                    Open Agent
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
