import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, ScatterChart, Scatter, ZAxis, LineChart, Line, PieChart, Pie, Legend } from 'recharts';
import { useLocation } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { TrendingUp, TrendingDown, DollarSign, Activity, BrainCircuit, Network, GitMerge, Search, Cpu, Database, Zap, Shield, Globe, Users, CheckCircle, AlertTriangle, FileText, Package, Calendar, Wallet, Truck, Map, FileCheck, Layers, ClipboardCheck, Anchor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data for Predictive Analytics (Prophet)
const forecastData = [
    { name: 'Mon', actual: 4000, predicted: 4100, lower: 3800, upper: 4400 },
    { name: 'Tue', actual: 3000, predicted: 3200, lower: 2900, upper: 3500 },
    { name: 'Wed', actual: 2000, predicted: 2400, lower: 2100, upper: 2700 },
    { name: 'Thu', actual: 2780, predicted: 2900, lower: 2600, upper: 3200 },
    { name: 'Fri', actual: 1890, predicted: 2100, lower: 1800, upper: 2400 },
    { name: 'Sat', actual: 2390, predicted: 2500, lower: 2200, upper: 2800 },
    { name: 'Sun', actual: null, predicted: 3800, lower: 3500, upper: 4100 }, // Future
];

// Mock Data for Descriptive Analytics (Clustering)
const clusterData = [
    { name: 'Vendor A', x: 10, y: 30, z: 200, fill: '#38bdf8' },
    { name: 'Vendor B', x: 30, y: 200, z: 260, fill: '#818cf8' },
    { name: 'Vendor C', x: 45, y: 100, z: 400, fill: '#38bdf8' },
    { name: 'Vendor D', x: 50, y: 400, z: 280, fill: '#c084fc' },
    { name: 'Vendor E', x: 70, y: 150, z: 100, fill: '#818cf8' },
    { name: 'Vendor F', x: 100, y: 250, z: 500, fill: '#c084fc' },
];

// Mock Data for Semantic Search Log
const semanticLogs = [
    { id: 1, query: "urgent electronics", match: "rush_delivery: laptops", confidence: "98.2%", time: "10s ago" },
    { id: 2, query: "cheap steel piping", match: "bulk_discount: carbon_steel_pipe", confidence: "94.5%", time: "2m ago" },
    { id: 3, query: "safety compliance violation", match: "audit_fail: ppe_standards", confidence: "91.0%", time: "5m ago" },
];

const MODEL_REGISTRY = [
    { name: 'Demand_Forecaster_v4', type: 'Prophet', status: 'Training', uptime: '12m remaining', icon: TrendingUp, color: 'text-blue-500' },
    { name: 'Vendor_Cluster_XGB', type: 'XGBoost', status: 'Active', uptime: 'v2.1.0', icon: Network, color: 'text-purple-500' },
    { name: 'Semantic_Embed_002', type: 'SBERT', status: 'Active', uptime: '24ms latency', icon: BrainCircuit, color: 'text-emerald-500' },
];

// Mock Data for Deep Dive Analysis
const volumeHistoryData = [
    { month: 'Jan', volume: 1200 },
    { month: 'Feb', volume: 1900 },
    { month: 'Mar', volume: 1500 },
    { month: 'Apr', volume: 2100 },
    { month: 'May', volume: 2800 },
    { month: 'Jun', volume: 2400 },
];

const regionData = [
    { name: 'North America', value: 45, color: '#3b82f6' }, // Blue
    { name: 'Europe', value: 30, color: '#8b5cf6' }, // Violet
    { name: 'Asia Pacific', value: 25, color: '#10b981' }, // Emerald
];

const vendorRiskData = {
    legal: 'Clean (0 Litigation)',
    background: 'Verified (Dun & Bradstreet)',
    capability: 'High (Tier 1 Supplier)',
    quality: '99.8% Acceptance Rate',
    financial: 'Stable (A+ Credit)',
    financial: 'Stable (A+ Credit)',
};

const vendorComparisonData = [
    { rank: 1, vendor: 'Apex Industries', price: '$3,420', score: 98, risk: 'Low', leadTime: '3 Days', recommended: true },
    { rank: 2, vendor: 'Global Steel Corp', price: '$3,350', score: 85, risk: 'Medium', leadTime: '7 Days', recommended: false },
    { rank: 3, vendor: 'Pacific Metals', price: '$3,100', score: 72, risk: 'High', leadTime: '14 Days', recommended: false },
    { rank: 4, vendor: 'Industrial Alloys', price: '$4,500', score: 65, risk: 'Low', leadTime: '5 Days', recommended: false },
    { rank: 4, vendor: 'Industrial Alloys', price: '$4,500', score: 65, risk: 'Low', leadTime: '5 Days', recommended: false },
];

const comprehensiveAnalysisData = {
    demand: {
        seasonality: [
            { month: 'Q1', value: 4000 },
            { month: 'Q2', value: 3500 },
            { month: 'Q3', value: 6000 }, // Spike
            { month: 'Q4', value: 4500 },
        ],
        projects: [
            { name: 'Refinery Expansion (TX)', status: 'High Demand', impact: '+25%' },
            { name: 'Pipeline Maint (EU)', status: 'Moderate', impact: '+5%' },
        ]
    },
    inventory: {
        currentStock: 1200,
        safetyStock: 800,
        reorderPoint: 1000,
        status: 'Optimal',
        turnoverRate: '4.2x / yr'
    },
    cost: {
        breakdown: [
            { name: 'Material', value: 65, color: '#6366f1' },
            { name: 'Logistics', value: 15, color: '#8b5cf6' },
            { name: 'Taxes/Duty', value: 12, color: '#ec4899' },
            { name: 'Handling', value: 8, color: '#cbd5e1' },
        ],
        landedCost: '$3,850 / unit',
        budgetUtil: '78%'
    },
    supplyChain: {
        radar: [
            { subject: 'Lead Time', A: 120, B: 110, fullMark: 150 },
            { subject: 'Quality', A: 98, B: 130, fullMark: 150 },
            { subject: 'Compliance', A: 86, B: 130, fullMark: 150 },
            { subject: 'Cost', A: 99, B: 100, fullMark: 150 },
            { subject: 'Responsiveness', A: 85, B: 90, fullMark: 150 },
        ],
        transport: 'Ocean Freight (Apex Lines) - 24 Days Transit'
    },
    risk: {
        geopolitical: 'Medium (Tariff Uncertainty)',
        concentration: 'Low (Multi-sourced)',
        operational: 'Low Risk',
        strategy: 'Long-term Contract Recommended (Lock-in Price)'
    }
};

export default function Analysis() {
    const location = useLocation();
    const selectedItem = location.state?.selectedItem;

    return (
        <DashboardLayout>
            <div className="space-y-8 fade-in pb-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">Axiom Intelligence</h1>
                            {selectedItem ? (
                                <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-xs font-mono font-medium flex items-center gap-1">
                                    <Zap className="w-3 h-3" /> Focused: {selectedItem.name}
                                </span>
                            ) : (
                                <span className="px-3 py-1 rounded-full bg-neutral-500/10 border border-neutral-500/20 text-neutral-500 text-xs font-mono font-medium flex items-center gap-1">
                                    <Network className="w-3 h-3" /> Global Overview
                                </span>
                            )}
                        </div>
                        <p className="text-neutral-500 dark:text-neutral-400">
                            {selectedItem
                                ? `Analyzing item-specific market trends and risk factors for ${selectedItem.vendor}.`
                                : "Aggregated spend forecasting and supplier metrics across all categories."}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-xl text-sm font-bold shadow-lg shadow-neutral-900/20 dark:shadow-white/20 hover:opacity-90 transition-opacity">
                            <Cpu className="w-4 h-4" /> Retrain Models
                        </button>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <KpiCard title="Forecast Accuracy" value="94.2%" change="+1.2%" isPositive={true} icon={TrendingUp} color="text-emerald-500 dark:text-emerald-400" />
                    <KpiCard title="Entities Resolved" value="1,284" change="+142" isPositive={true} icon={GitMerge} color="text-blue-500 dark:text-blue-400" />
                    <KpiCard title="Inference Calls" value="48.2k" change="+8.5%" isPositive={true} icon={Activity} color="text-purple-500 dark:text-purple-400" />
                    <KpiCard title="Vector Index" value="1.2M" change="+45k" isPositive={true} icon={Database} color="text-amber-500 dark:text-amber-400" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Predictive Layer */}
                        <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                                        <TrendingUp className="w-5 h-5 text-blue-500" />
                                        {selectedItem ? `Predictive Demand: ${selectedItem.name}` : 'Total Spend Forecast (Global)'}
                                    </h3>
                                    <p className="text-sm text-neutral-500">
                                        {selectedItem ? 'Prophet / XGBoost Time-Series Forecast (Qty)' : 'Predicted capital expenditure across all procurement categories ($).'}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-medium">
                                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500" /> Actuals</div>
                                    <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-300/50 dashed border border-blue-400" /> Forecast</div>
                                </div>
                            </div>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={forecastData}>
                                        <defs>
                                            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.2} />
                                                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-neutral-200 dark:text-white/10" vertical={false} />
                                        <XAxis dataKey="name" stroke="currentColor" className="text-neutral-400 dark:text-neutral-500" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="currentColor" className="text-neutral-400 dark:text-neutral-500" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: '12px', color: 'var(--tooltip-text)' }}
                                        />
                                        <Area type="monotone" dataKey="predicted" stroke="#38bdf8" strokeDasharray="5 5" strokeWidth={2} fillOpacity={1} fill="url(#colorPredicted)" />
                                        <Area type="monotone" dataKey="actual" stroke="#2563eb" strokeWidth={3} fillOpacity={0} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Cognitive Layer */}
                        <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2 flex items-center gap-2">
                                <BrainCircuit className="w-5 h-5 text-purple-500" />
                                Semantic & Similarity Log
                            </h3>
                            <p className="text-sm text-neutral-500 mb-6">Real-time vector embeddings and intent matching (SBERT).</p>

                            <div className="space-y-3">
                                {semanticLogs.map((log) => (
                                    <div key={log.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5 gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white dark:bg-white/10 rounded-lg shadow-sm">
                                                <Search className="w-4 h-4 text-neutral-500 dark:text-neutral-300" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-neutral-900 dark:text-white flex items-center gap-2">
                                                    "{log.query}"
                                                    <span className="text-neutral-400">→</span>
                                                    <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-1.5 py-0.5 rounded text-xs font-mono">{log.match}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 text-xs">
                                            <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">{log.confidence} Match</span>
                                            <span className="text-neutral-400">{log.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Deep Dive: Advanced Product Metrics */}
                    <AnimatePresence>
                        {selectedItem && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="col-span-1 lg:col-span-2 space-y-8"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {/* Historical Volume */}
                                    <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                                            <Activity className="w-5 h-5 text-indigo-500" />
                                            Historical Volume
                                        </h3>
                                        <div className="h-[250px] w-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <LineChart data={volumeHistoryData}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-neutral-200 dark:text-white/10" vertical={false} />
                                                    <XAxis dataKey="month" stroke="currentColor" className="text-neutral-400 dark:text-neutral-500" fontSize={12} tickLine={false} axisLine={false} />
                                                    <YAxis stroke="currentColor" className="text-neutral-400 dark:text-neutral-500" fontSize={12} tickLine={false} axisLine={false} />
                                                    <Tooltip contentStyle={{ backgroundColor: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: '12px', color: 'var(--tooltip-text)' }} />
                                                    <Line type="monotone" dataKey="volume" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1' }} activeDot={{ r: 6 }} />
                                                </LineChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Regional Distribution */}
                                    <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                                            <Globe className="w-5 h-5 text-violet-500" />
                                            Regional Demand
                                        </h3>
                                        <div className="h-[250px] w-full flex items-center justify-center">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie
                                                        data={regionData}
                                                        cx="50%"
                                                        cy="50%"
                                                        innerRadius={60}
                                                        outerRadius={80}
                                                        paddingAngle={5}
                                                        dataKey="value"
                                                    >
                                                        {regionData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip contentStyle={{ backgroundColor: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: '12px', color: 'var(--tooltip-text)' }} />
                                                    <Legend verticalAlign="bottom" height={36} formatter={(value, entry) => <span className="text-neutral-600 dark:text-neutral-400 text-xs ml-1">{value}</span>} />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>

                                {/* Vendor Intelligence Card */}
                                <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                                        <Shield className="w-5 h-5 text-emerald-500" />
                                        Vendor Intelligence: {selectedItem.vendor}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5">
                                            <div className="flex items-center gap-2 mb-2 text-neutral-500 dark:text-neutral-400 text-xs uppercase tracking-wider font-semibold">
                                                <FileText className="w-3 h-3" /> Legal Risk
                                            </div>
                                            <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{vendorRiskData.legal}</div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5">
                                            <div className="flex items-center gap-2 mb-2 text-neutral-500 dark:text-neutral-400 text-xs uppercase tracking-wider font-semibold">
                                                <Search className="w-3 h-3" /> Background
                                            </div>
                                            <div className="text-sm font-medium text-neutral-900 dark:text-white">{vendorRiskData.background}</div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5">
                                            <div className="flex items-center gap-2 mb-2 text-neutral-500 dark:text-neutral-400 text-xs uppercase tracking-wider font-semibold">
                                                <Zap className="w-3 h-3" /> Capability
                                            </div>
                                            <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{vendorRiskData.capability}</div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-100 dark:border-white/5">
                                            <div className="flex items-center gap-2 mb-2 text-neutral-500 dark:text-neutral-400 text-xs uppercase tracking-wider font-semibold">
                                                <CheckCircle className="w-3 h-3" /> Quality
                                            </div>
                                            <div className="text-sm font-medium text-blue-600 dark:text-blue-400">{vendorRiskData.quality}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Vendor Comparison Matrix */}
                                <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                                            <Users className="w-5 h-5 text-blue-500" />
                                            Vendor Comparison Matrix
                                        </h3>
                                        <div className="text-xs text-neutral-500">
                                            AI Recommendation based on Price, Risk, and Reliability.
                                        </div>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="text-xs text-neutral-500 border-b border-neutral-200 dark:border-white/5">
                                                    <th className="py-3 px-4 font-medium uppercase tracking-wider">Rank</th>
                                                    <th className="py-3 px-4 font-medium uppercase tracking-wider">Vendor</th>
                                                    <th className="py-3 px-4 font-medium uppercase tracking-wider">Price/Unit</th>
                                                    <th className="py-3 px-4 font-medium uppercase tracking-wider">Risk Profile</th>
                                                    <th className="py-3 px-4 font-medium uppercase tracking-wider">Lead Time</th>
                                                    <th className="py-3 px-4 font-medium uppercase tracking-wider text-right">AI Score</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm">
                                                {vendorComparisonData.map((vendor) => (
                                                    <tr
                                                        key={vendor.rank}
                                                        className={`border-b border-neutral-100 dark:border-white/5 last:border-0 transition-colors ${vendor.recommended ? 'bg-indigo-50/50 dark:bg-indigo-500/10' : 'hover:bg-neutral-50 dark:hover:bg-white/5'}`}
                                                    >
                                                        <td className="py-3 px-4">
                                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${vendor.rank === 1 ? 'bg-indigo-500 text-white' : 'bg-neutral-200 dark:bg-white/10 text-neutral-600 dark:text-neutral-400'}`}>
                                                                {vendor.rank}
                                                            </div>
                                                        </td>
                                                        <td className="py-3 px-4 font-medium text-neutral-900 dark:text-white flex items-center gap-2">
                                                            {vendor.vendor}
                                                            {vendor.recommended && (
                                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30">
                                                                    RECOMMENDED
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="py-3 px-4 text-neutral-600 dark:text-neutral-400">{vendor.price}</td>
                                                        <td className="py-3 px-4">
                                                            <span className={`px-2 py-1 rounded text-xs font-medium ${vendor.risk === 'Low' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                                                                vendor.risk === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                                                                    'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
                                                                }`}>
                                                                {vendor.risk}
                                                            </span>
                                                        </td>
                                                        <td className="py-3 px-4 text-neutral-600 dark:text-neutral-400">{vendor.leadTime}</td>
                                                        <td className="py-3 px-4 text-right font-bold text-neutral-900 dark:text-white">
                                                            <div className="flex items-center justify-end gap-2">
                                                                <div className="w-16 h-1.5 rounded-full bg-neutral-200 dark:bg-white/10 overflow-hidden">
                                                                    <div
                                                                        className={`h-full rounded-full ${vendor.score >= 90 ? 'bg-indigo-500' : vendor.score >= 70 ? 'bg-blue-400' : 'bg-neutral-400'}`}
                                                                        style={{ width: `${vendor.score}%` }}
                                                                    />
                                                                </div>
                                                                {vendor.score}/100
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>


                                {/* Comprehensive Analysis Suite (9-Point Framework) */}
                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mt-8 mb-6 flex items-center gap-2">
                                    <Layers className="w-6 h-6 text-indigo-500" />
                                    Comprehensive Analysis Suite
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                    {/* Module A: Demand & Inventory */}
                                    <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="p-2 bg-blue-50 dark:bg-blue-500/10 rounded-lg text-blue-600 dark:text-blue-400">
                                                <Package className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-neutral-900 dark:text-white">Demand & Inventory</h4>
                                                <p className="text-xs text-neutral-500">Forecasting & Stock Optimization</p>
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <div>
                                                <div className="flex justify-between text-sm mb-2">
                                                    <span className="text-neutral-500">Seasonal Spike (Q3)</span>
                                                    <span className="font-mono text-emerald-500">+25% Vol</span>
                                                </div>
                                                <div className="h-[100px] w-full">
                                                    <ResponsiveContainer width="100%" height="100%">
                                                        <BarChart data={comprehensiveAnalysisData.demand.seasonality}>
                                                            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                                            <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: '8px' }} />
                                                        </BarChart>
                                                    </ResponsiveContainer>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="p-3 bg-neutral-50 dark:bg-white/5 rounded-xl border border-neutral-100 dark:border-white/5">
                                                    <div className="text-xs text-neutral-500 mb-1">Current Stock</div>
                                                    <div className="text-lg font-bold text-neutral-900 dark:text-white">{comprehensiveAnalysisData.inventory.currentStock}</div>
                                                    <div className="text-[10px] text-emerald-500 flex items-center gap-1 mt-1">
                                                        <CheckCircle className="w-3 h-3" /> &gt; Safety ({comprehensiveAnalysisData.inventory.safetyStock})
                                                    </div>
                                                </div>
                                                <div className="p-3 bg-neutral-50 dark:bg-white/5 rounded-xl border border-neutral-100 dark:border-white/5">
                                                    <div className="text-xs text-neutral-500 mb-1">Reorder Point</div>
                                                    <div className="text-lg font-bold text-amber-500">{comprehensiveAnalysisData.inventory.reorderPoint}</div>
                                                    <div className="text-[10px] text-neutral-400 mt-1">Auto-trigger enabled</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Module B: Cost & Financials */}
                                    <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="p-2 bg-emerald-50 dark:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400">
                                                <Wallet className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-neutral-900 dark:text-white">Cost & Financials</h4>
                                                <p className="text-xs text-neutral-500">Landed Cost & Budgeting</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-6 items-center">
                                            <div className="h-[140px] w-full relative">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <PieChart>
                                                        <Pie data={comprehensiveAnalysisData.cost.breakdown} innerRadius={40} outerRadius={60} paddingAngle={2} dataKey="value">
                                                            {comprehensiveAnalysisData.cost.breakdown.map((entry, index) => (
                                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                                            ))}
                                                        </Pie>
                                                        <Tooltip contentStyle={{ backgroundColor: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: '8px' }} />
                                                    </PieChart>
                                                </ResponsiveContainer>
                                                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                                                    <span className="text-[10px] text-neutral-400">Landed</span>
                                                    <span className="text-sm font-bold text-neutral-900 dark:text-white">{comprehensiveAnalysisData.cost.landedCost}</span>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                {comprehensiveAnalysisData.cost.breakdown.map((item) => (
                                                    <div key={item.name} className="flex items-center justify-between text-xs">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                                            <span className="text-neutral-500">{item.name}</span>
                                                        </div>
                                                        <span className="font-medium text-neutral-900 dark:text-white">{item.value}%</span>
                                                    </div>
                                                ))}
                                                <div className="pt-2 mt-2 border-t border-neutral-100 dark:border-white/5">
                                                    <div className="flex justify-between text-xs font-medium">
                                                        <span className="text-neutral-500">Budget Util</span>
                                                        <span className="text-neutral-900 dark:text-white">{comprehensiveAnalysisData.cost.budgetUtil}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Module C: Supply Chain Ecosystem */}
                                    <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="p-2 bg-violet-50 dark:bg-violet-500/10 rounded-lg text-violet-600 dark:text-violet-400">
                                                <Truck className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-neutral-900 dark:text-white">Supply Chain</h4>
                                                <p className="text-xs text-neutral-500">Logistics & Performance Radar</p>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-white/5 rounded-xl border border-neutral-100 dark:border-white/5">
                                                <Anchor className="w-4 h-4 text-neutral-400 mt-1" />
                                                <div>
                                                    <div className="text-xs font-semibold text-neutral-900 dark:text-white">Primary Logistics Route</div>
                                                    <div className="text-xs text-neutral-500 mt-1">{comprehensiveAnalysisData.supplyChain.transport}</div>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs items-center">
                                                    <span className="text-neutral-500">Supplier Scorecard</span>
                                                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold">EXCELLENT</span>
                                                </div>
                                                {['Quality Compliance', 'Delivery Timing', 'Doc Accuracy'].map((metric, i) => (
                                                    <div key={metric} className="flex items-center gap-2">
                                                        <div className="w-full h-1.5 bg-neutral-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                            <div className="h-full bg-violet-500" style={{ width: `${90 - (i * 5)}%` }} />
                                                        </div>
                                                        <span className="text-[10px] text-neutral-400 w-20 text-right">{metric}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Module D: Risk & Strategy */}
                                    <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="p-2 bg-rose-50 dark:bg-rose-500/10 rounded-lg text-rose-600 dark:text-rose-400">
                                                <Shield className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-neutral-900 dark:text-white">Risk & Strategy</h4>
                                                <p className="text-xs text-neutral-500">Volatility & Strategic Actions</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                            <div className="p-3 bg-neutral-50 dark:bg-white/5 rounded-xl border border-neutral-100 dark:border-white/5">
                                                <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
                                                    <Globe className="w-3 h-3" /> Geopolitics
                                                </div>
                                                <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 leading-snug">
                                                    {comprehensiveAnalysisData.risk.geopolitical}
                                                </div>
                                            </div>
                                            <div className="p-3 bg-neutral-50 dark:bg-white/5 rounded-xl border border-neutral-100 dark:border-white/5">
                                                <div className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
                                                    <AlertTriangle className="w-3 h-3" /> Operational
                                                </div>
                                                <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 leading-snug">
                                                    {comprehensiveAnalysisData.risk.operational}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20">
                                            <div className="flex items-center gap-2 mb-2 text-indigo-700 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider">
                                                <BrainCircuit className="w-3 h-3" /> AI Strategic Recommendation
                                            </div>
                                            <p className="text-sm text-neutral-700 dark:text-neutral-300 font-medium leading-relaxed">
                                                "{comprehensiveAnalysisData.risk.strategy}"
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Descriptive / Clustering */}
                        <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2 flex items-center gap-2">
                                <Network className="w-5 h-5 text-indigo-500" />
                                {selectedItem ? 'Entity Clusters (Product)' : 'Supplier Ecosystem (Global)'}
                            </h3>
                            <p className="text-sm text-neutral-500 mb-4">
                                {selectedItem ? "Clustering based on similar procurement specs." : "Unsupervised grouping of vendor data across all regions."}
                            </p>
                            <div className="h-[200px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-neutral-200 dark:text-white/10" />
                                        <XAxis type="number" dataKey="x" name="stature" hide />
                                        <YAxis type="number" dataKey="y" name="weight" hide />
                                        <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: '12px', color: 'var(--tooltip-text)' }} />
                                        <Scatter name="Vendors" data={clusterData} fill="#8884d8">
                                            {clusterData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.fill} />
                                            ))}
                                        </Scatter>
                                    </ScatterChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Model Registry */}
                        <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                                    <GitMerge className="w-5 h-5 text-emerald-500" />
                                    Model Registry
                                </h3>
                                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">All Systems Go</span>
                            </div>
                            <div className="space-y-4">
                                {MODEL_REGISTRY.map((model, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-lg bg-neutral-100 dark:bg-white/5 ${model.color}`}>
                                                <model.icon className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">{model.name}</h4>
                                                <p className="text-xs text-neutral-500">{model.type} • {model.status}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-mono text-neutral-400">{model.uptime}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CSS Variables for Recharts Tooltip Theme Adaptation */}
            <style>{`
                :root {
                    --tooltip-bg: #ffffff;
                    --tooltip-border: #e5e5e5;
                    --tooltip-text: #171717;
                }
                .dark {
                    --tooltip-bg: #050505;
                    --tooltip-border: #333333;
                    --tooltip-text: #ffffff;
                }
            `}</style>
        </DashboardLayout >
    )
}

function KpiCard({ title, value, change, isPositive, icon: Icon, color }) {
    return (
        <div className="bg-white dark:bg-[#0F0F11]/50 border border-neutral-200 dark:border-white/5 rounded-2xl p-5 backdrop-blur-sm shadow-sm dark:shadow-none">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-xl bg-neutral-100 dark:bg-white/5 border border-neutral-200 dark:border-white/5 ${color}`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg ${isPositive ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-400/10' : 'text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-400/10'}`}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {change}
                </div>
            </div>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-1 font-medium">{title}</p>
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">{value}</h3>
        </div>
    )
}
