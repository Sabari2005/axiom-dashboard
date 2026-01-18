import DashboardLayout from '../layouts/DashboardLayout';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ExternalLink, Download, Archive, CreditCard, RefreshCw, FileText, ChevronDown } from 'lucide-react';

const orders = [
    { id: '#REQ-9921', item: 'Industrial Valves', vendor: 'GlobalFlow Systems', status: 'Completed', amount: '$12,400', date: 'Jan 12', type: 'Hardware' },
    { id: '#REQ-9920', item: 'Safety Equipment', vendor: 'SecureGear Inc', status: 'Processing', amount: '$3,250', date: 'Jan 11', type: 'Safety' },
    { id: '#REQ-9919', item: 'Hydraulic Fluid', vendor: 'ChemTech', status: 'Pending', amount: '$8,900', date: 'Jan 10', type: 'Consumable' },
    { id: '#REQ-9918', item: 'Sensor Modules', vendor: 'ElectroCore', status: 'Completed', amount: '$45,000', date: 'Jan 08', type: 'Electronics' },
    { id: '#REQ-9917', item: 'Steel Beams', vendor: 'MetalWorks', status: 'Cancelled', amount: '$112,000', date: 'Jan 05', type: 'Raw Material' },
    { id: '#REQ-9916', item: 'Office Supplies', vendor: 'OfficeDepot', status: 'Completed', amount: '$850', date: 'Jan 02', type: 'Office' },
];

export default function History() {
    return (
        <DashboardLayout>
            <div className="space-y-8 pb-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Order Archives</h1>
                        <p className="text-neutral-500 dark:text-neutral-400">Full history of procurement requests and transactions.</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/10 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors text-sm font-medium shadow-sm dark:shadow-none">
                            <Download className="w-4 h-4" /> Export Report
                        </button>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <StatsCard
                        icon={CreditCard}
                        label="Total Spend (YTD)"
                        value="$182,400"
                        trend="+12% vs last month"
                        color="text-emerald-500"
                        iconBg="bg-emerald-500/10"
                    />
                    <StatsCard
                        icon={FileText}
                        label="Total Requests"
                        value="1,248"
                        trend="+5 new today"
                        color="text-blue-500"
                        iconBg="bg-blue-500/10"
                    />
                    <StatsCard
                        icon={Archive}
                        label="Archived Items"
                        value="856"
                        trend="98% retention rate"
                        color="text-amber-500"
                        iconBg="bg-amber-500/10"
                    />
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row justify-between gap-4 bg-white dark:bg-[#0A0A0A] p-4 rounded-2xl border border-neutral-200 dark:border-white/5 shadow-sm dark:shadow-none">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <input
                            type="text"
                            placeholder="Search by ID, Item, or Vendor..."
                            className="w-full bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-neutral-900 dark:text-white placeholder-neutral-500 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                        />
                    </div>
                    <div className="flex gap-3 relative z-10">
                        <FilterDropdown options={['All Statuses', 'Completed', 'Pending', 'Cancelled']} />
                        <FilterDropdown options={['This Month', 'Last Quarter', '2024']} />
                    </div>
                </div>

                {/* Main Table */}
                <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm dark:shadow-none">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-neutral-50 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 font-medium border-b border-neutral-200 dark:border-white/5">
                                <tr>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Request ID</th>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Item Details</th>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Vendor</th>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100 dark:divide-white/5">
                                {orders.map((order) => (
                                    <tr key={order.id} className="hover:bg-neutral-50 dark:hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-4 font-mono text-neutral-500 group-hover:text-indigo-600 dark:group-hover:text-highlight-blue transition-colors">
                                            {order.id}
                                        </td>
                                        <td className="px-6 py-4 text-neutral-900 dark:text-white font-medium">
                                            {order.item}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-100 dark:bg-white/10 text-neutral-500 dark:text-neutral-400 border border-neutral-200 dark:border-white/5 font-medium uppercase tracking-wide">
                                                {order.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-neutral-600 dark:text-neutral-400">
                                            {order.vendor}
                                        </td>
                                        <td className="px-6 py-4 text-neutral-500">
                                            {order.date}
                                        </td>
                                        <td className="px-6 py-4 text-neutral-900 dark:text-white font-medium font-mono">
                                            {order.amount}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${order.status === 'Completed' ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20' :
                                                order.status === 'Processing' ? 'bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/20' :
                                                    order.status === 'Pending' ? 'bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20' :
                                                        'bg-neutral-100 dark:bg-neutral-500/10 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-500/20'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 text-neutral-400 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-white transition-colors hover:bg-neutral-100 dark:hover:bg-white/10 rounded-lg">
                                                <ExternalLink className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

function StatsCard({ icon: Icon, label, value, trend, color, iconBg }) {
    return (
        <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl p-5 flex items-start justify-between shadow-sm dark:shadow-none transition-all hover:shadow-md dark:hover:shadow-white/5">
            <div>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium mb-1">{label}</p>
                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white tracking-tight">{value}</h3>
                <p className="text-xs text-neutral-400 mt-2 font-medium">{trend}</p>
            </div>
            <div className={`p-3 rounded-xl ${iconBg || 'bg-neutral-100 dark:bg-white/5'} ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
        </div>
    );
}

function FilterDropdown({ options }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(options[0]);

    return (
        <div className="relative min-w-[140px]">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between gap-2 px-4 py-2.5 bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl text-sm text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors focus:outline-none"
            >
                <span className="truncate">{selected}</span>
                <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.95 }}
                            transition={{ duration: 0.15, ease: "easeOut" }}
                            className="absolute right-0 top-full mt-2 w-full min-w-[160px] bg-white dark:bg-[#151515] border border-neutral-200 dark:border-white/10 rounded-xl shadow-xl shadow-neutral-900/5 dark:shadow-black/50 z-20 overflow-hidden py-1"
                        >
                            {options.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => { setSelected(option); setIsOpen(false); }}
                                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${selected === option
                                            ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium'
                                            : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-white/5'
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
