import { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Filter, X, ChevronDown, Calendar, Tag, MapPin, Building2, CircleDollarSign, Download, Columns, ArrowUp, ArrowDown, CheckSquare, Square, MinusSquare } from 'lucide-react';
import AgentPanel from './AgentPanel';

// Extended Mock Data for Scattering/Scrolling
const MOCK_ITEMS = [
    { po: 'PO-8821', name: 'CS Seamless Pipe', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 50, price: 68.40, total: 3420, date: 'Oct 24, 2024' },
    { po: 'PO-8822', name: 'Carbon Steel Pipe Sch40', spec: '150mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 30, price: 136.66, total: 4100, date: 'Oct 22, 2024' },
    { po: 'PO-8823', name: 'Pipe CS ASTM A106', spec: '200mm', vendor: 'Pacific Metals', region: 'Asia', qty: 25, price: 210.00, total: 5250, date: 'Oct 20, 2024' },
    { po: 'PO-8819', name: 'CS Pipe Heavy Wall', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 20, price: 70.00, total: 1400, date: 'Oct 15, 2024' },
    { po: 'PO-8815', name: 'SS 304 Pipe', spec: '50mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 100, price: 45.50, total: 4550, date: 'Oct 10, 2024' },
    { po: 'PO-8812', name: 'Carbon Steel Pipe', spec: '100mm', vendor: 'Pacific Metals', region: 'Asia', qty: 60, price: 65.00, total: 3900, date: 'Oct 05, 2024' },
    { po: 'PO-8809', name: 'CS Seamless Pipe', spec: '150mm', vendor: 'Apex Industries', region: 'North America', qty: 40, price: 138.00, total: 5520, date: 'Oct 01, 2024' },
    { po: 'PO-8805', name: 'Alloy Steel Pipe', spec: '75mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 15, price: 250.00, total: 3750, date: 'Sep 28, 2024' },
    { po: 'PO-8801', name: 'CS Pipe ASTM A53', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 80, price: 67.50, total: 5400, date: 'Sep 25, 2024' },
    { po: 'PO-8798', name: 'Seamless Tube', spec: '25mm', vendor: 'Pacific Metals', region: 'Asia', qty: 200, price: 15.00, total: 3000, date: 'Sep 20, 2024' },
    { po: 'PO-8795', name: 'CS Seamless Pipe', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 50, price: 68.40, total: 3420, date: 'Sep 18, 2024' },
    { po: 'PO-8792', name: 'Carbon Steel Pipe Sch40', spec: '150mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 30, price: 136.66, total: 4100, date: 'Sep 15, 2024' },
    { po: 'PO-8788', name: 'Pipe CS ASTM A106', spec: '200mm', vendor: 'Pacific Metals', region: 'Asia', qty: 25, price: 210.00, total: 5250, date: 'Sep 12, 2024' },
    { po: 'PO-8785', name: 'CS Pipe Heavy Wall', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 20, price: 70.00, total: 1400, date: 'Sep 10, 2024' },
    { po: 'PO-8782', name: 'SS 304 Pipe', spec: '50mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 100, price: 45.50, total: 4550, date: 'Sep 08, 2024' },
    // Duplicates for Scroll Testing
    { po: 'PO-8821-C', name: 'CS Seamless Pipe', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 50, price: 68.40, total: 3420, date: 'Oct 24, 2024' },
    { po: 'PO-8822-C', name: 'Carbon Steel Pipe Sch40', spec: '150mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 30, price: 136.66, total: 4100, date: 'Oct 22, 2024' },
    { po: 'PO-8823-C', name: 'Pipe CS ASTM A106', spec: '200mm', vendor: 'Pacific Metals', region: 'Asia', qty: 25, price: 210.00, total: 5250, date: 'Oct 20, 2024' },
    { po: 'PO-8819-C', name: 'CS Pipe Heavy Wall', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 20, price: 70.00, total: 1400, date: 'Oct 15, 2024' },
    { po: 'PO-8815-C', name: 'SS 304 Pipe', spec: '50mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 100, price: 45.50, total: 4550, date: 'Oct 10, 2024' },
    { po: 'PO-8812-C', name: 'Carbon Steel Pipe', spec: '100mm', vendor: 'Pacific Metals', region: 'Asia', qty: 60, price: 65.00, total: 3900, date: 'Oct 05, 2024' },
    { po: 'PO-8809-C', name: 'CS Seamless Pipe', spec: '150mm', vendor: 'Apex Industries', region: 'North America', qty: 40, price: 138.00, total: 5520, date: 'Oct 01, 2024' },
    { po: 'PO-8805-C', name: 'Alloy Steel Pipe', spec: '75mm', vendor: 'Global Steel Corp', region: 'Europe', qty: 15, price: 250.00, total: 3750, date: 'Sep 28, 2024' },
    { po: 'PO-8801-C', name: 'CS Pipe ASTM A53', spec: '100mm', vendor: 'Apex Industries', region: 'North America', qty: 80, price: 67.50, total: 5400, date: 'Sep 25, 2024' },
    { po: 'PO-8798-C', name: 'Seamless Tube', spec: '25mm', vendor: 'Pacific Metals', region: 'Asia', qty: 200, price: 15.00, total: 3000, date: 'Sep 20, 2024' },
];

const VENDORS = ['All', 'Apex Industries', 'Global Steel Corp', 'Pacific Metals'];
const REGIONS = ['All', 'North America', 'Europe', 'Asia'];

export default function ResultsView({ query, onClose }) {
    const [activeVendor, setActiveVendor] = useState('All');
    const [activeRegion, setActiveRegion] = useState('All');
    const [isAgentOpen, setIsAgentOpen] = useState(true);

    // Excel-like State
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [hiddenColumns, setHiddenColumns] = useState(new Set());
    const [showColumnMenu, setShowColumnMenu] = useState(false);

    // Initial Filter
    const filteredItems = useMemo(() => {
        return MOCK_ITEMS.filter(item => {
            const vendorMatch = activeVendor === 'All' || item.vendor === activeVendor;
            const regionMatch = activeRegion === 'All' || item.region === activeRegion;
            return vendorMatch && regionMatch;
        });
    }, [activeVendor, activeRegion]);

    // Sorting Logic
    const sortedItems = useMemo(() => {
        let sortableItems = [...filteredItems];
        if (sortConfig.key) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredItems, sortConfig]);

    // Selection Logic
    const handleSelectAll = () => {
        if (selectedIds.size === sortedItems.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(sortedItems.map(item => item.po)));
        }
    };

    const handleSelectRow = (id) => {
        const newSelected = new Set(selectedIds);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedIds(newSelected);
    };

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const toggleColumn = (key) => {
        const newHidden = new Set(hiddenColumns);
        if (newHidden.has(key)) {
            newHidden.delete(key);
        } else {
            newHidden.add(key);
        }
        setHiddenColumns(newHidden);
    };

    // Export Logic
    const handleExport = () => {
        const itemsToExport = selectedIds.size > 0
            ? sortedItems.filter(item => selectedIds.has(item.po))
            : sortedItems;

        const headers = Object.keys(sortedItems[0]).join(',');
        const csv = [
            headers,
            ...itemsToExport.map(row => Object.values(row).join(','))
        ].join('\n');

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `axiom_export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    };

    // Summary Totals
    const totals = useMemo(() => {
        return sortedItems.reduce((acc, item) => ({
            qty: acc.qty + item.qty,
            total: acc.total + item.total
        }), { qty: 0, total: 0 });
    }, [sortedItems]);

    // Render Logic Helpers
    const getSortIcon = (key) => {
        if (sortConfig.key !== key) return <ChevronDown className="w-3 h-3 opacity-20" />;
        return sortConfig.direction === 'asc' ? <ArrowUp className="w-3 h-3 text-indigo-500" /> : <ArrowDown className="w-3 h-3 text-indigo-500" />;
    };

    const isColumnVisible = (key) => !hiddenColumns.has(key);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Main Content Area - Fixed Flex Column */}
            <div className={`${isAgentOpen ? 'lg:col-span-2' : 'lg:col-span-3'} flex flex-col gap-4 relative`}>

                {/* Header Card (Fixed Height) */}
                <div className="bg-white dark:bg-secondary rounded-2xl p-6 border border-neutral-200 dark:border-white/10 relative group shrink-0 shadow-sm dark:shadow-none">
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors border border-transparent hover:border-neutral-300 dark:hover:border-white/10"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white capitalize">{query}</h2>
                                <span className="bg-accent/10 text-accent px-2 py-0.5 rounded text-xs font-mono border border-accent/20">GRP-8821-X</span>
                            </div>
                            <p className="text-neutral-500 dark:text-gray-400 text-sm">Unified from 14 disparate descriptions across 3 ERP instances.</p>
                        </div>
                    </div>

                    {/* Filters Bar (Interactive & No Scrollbar) */}
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                        <div className="flex items-center gap-2 overflow-x-auto flex-1 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                            <FilterDropdown
                                icon={Building2}
                                label="Vendor"
                                value={activeVendor}
                                options={VENDORS}
                                onChange={setActiveVendor}
                            />
                            <FilterDropdown
                                icon={MapPin}
                                label="Region"
                                value={activeRegion}
                                options={REGIONS}
                                onChange={setActiveRegion}
                            />
                            <FilterDropdown icon={CircleDollarSign} label="Price" value="Any" options={['Any', '< $100', '$100 - $500', '> $500']} />
                            <FilterDropdown icon={Calendar} label="Date" value="Last 30 Days" options={['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Year to Date']} />
                        </div>

                        <div className="flex items-center gap-2 pl-4 border-l border-neutral-200 dark:border-white/10 shrink-0">
                            {/* Column Toggle */}
                            <div className="relative">
                                <button
                                    onClick={() => setShowColumnMenu(!showColumnMenu)}
                                    className="p-2 hover:bg-neutral-100 dark:hover:bg-white/5 rounded-lg text-neutral-500 transition-colors tooltip-trigger"
                                    title="Manage Columns"
                                >
                                    <Columns className="w-4 h-4" />
                                </button>
                                {showColumnMenu && (
                                    <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#151515] border border-neutral-200 dark:border-white/10 rounded-xl shadow-xl z-50 p-2 space-y-1">
                                        <div className="text-xs font-bold text-neutral-500 px-2 py-1 uppercase tracking-wider">Visible Columns</div>
                                        {['po', 'name', 'spec', 'vendor', 'qty', 'price', 'total', 'date'].map(col => (
                                            <button
                                                key={col}
                                                onClick={() => toggleColumn(col)}
                                                className="flex items-center gap-2 w-full px-2 py-1.5 text-xs rounded-lg hover:bg-neutral-50 dark:hover:bg-white/5 text-neutral-700 dark:text-neutral-300"
                                            >
                                                <div className={`w-3 h-3 rounded border flex items-center justify-center ${!hiddenColumns.has(col) ? 'bg-indigo-500 border-indigo-500' : 'border-neutral-400'}`}>
                                                    {!hiddenColumns.has(col) && <ArrowUp className="w-2.5 h-2.5 text-white" />}
                                                </div>
                                                <span className="capitalize">{col}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Export */}
                            <button
                                onClick={handleExport}
                                className="flex items-center gap-2 px-3 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg text-xs font-bold shadow-md hover:shadow-lg transition-all"
                            >
                                <Download className="w-3.5 h-3.5" />
                                {selectedIds.size > 0 ? `Export (${selectedIds.size})` : 'Export CSV'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Detailed Items Table - Fixed Height Container */}
                <div className="bg-white dark:bg-secondary rounded-2xl border border-neutral-200 dark:border-white/10 overflow-hidden shadow-sm dark:shadow-none flex flex-col h-[65vh]">
                    <div className="p-4 border-b border-neutral-200 dark:border-white/10 flex justify-between items-center bg-neutral-50/50 dark:bg-white/[0.02] shrink-0">
                        <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Matched Items (Cluster)</h3>
                            <span className="text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-400/10 px-2 py-1 rounded border border-emerald-200 dark:border-emerald-400/20 shadow-sm dark:shadow-[0_0_10px_rgba(52,211,153,0.1)]">
                                {sortedItems.length} Matched
                            </span>
                        </div>
                        {selectedIds.size > 0 && (
                            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-300">
                                <span className="text-xs text-neutral-500">{selectedIds.size} selected</span>
                                <button className="text-xs text-rose-500 hover:text-rose-600 font-medium" onClick={() => setSelectedIds(new Set())}>Clear</button>
                            </div>
                        )}
                    </div>

                    {/* Scrollable Table Area */}
                    <div className="overflow-y-auto overflow-x-auto flex-1 scrollbar-hide pb-20">
                        <table className="w-full text-left text-sm relative border-collapse min-w-[800px]">
                            <thead className="bg-neutral-50 dark:bg-[#151515] text-neutral-500 dark:text-neutral-300 border-b border-neutral-200 dark:border-white/10 sticky top-0 z-20">
                                <tr>
                                    <th className="px-4 py-4 w-10 bg-neutral-50 dark:bg-[#151515]">
                                        <button onClick={handleSelectAll} className="flex items-center justify-center text-neutral-400 hover:text-neutral-600 dark:hover:text-white transition-colors">
                                            {selectedIds.size === sortedItems.length && sortedItems.length > 0 ? (
                                                <CheckSquare className="w-4 h-4 text-indigo-500" />
                                            ) : selectedIds.size > 0 ? (
                                                <MinusSquare className="w-4 h-4 text-indigo-500" />
                                            ) : (
                                                <Square className="w-4 h-4" />
                                            )}
                                        </button>
                                    </th>
                                    {['po', 'name', 'spec', 'vendor', 'qty', 'price', 'total', 'date'].map(col => (
                                        isColumnVisible(col) && (
                                            <th
                                                key={col}
                                                className={`px-6 py-4 font-bold text-xs uppercase tracking-wider text-neutral-600 dark:text-white/80 whitespace-nowrap cursor-pointer hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors select-none bg-neutral-50 dark:bg-[#151515] ${['qty', 'price', 'total'].includes(col) ? 'text-right' : ''}`}
                                                onClick={() => requestSort(col)}
                                            >
                                                <div className={`flex items-center gap-1 ${['qty', 'price', 'total'].includes(col) ? 'justify-end' : ''}`}>
                                                    {col === 'name' ? 'Raw Name' : col === 'price' ? 'Unit Price' : col}
                                                    {getSortIcon(col)}
                                                </div>
                                            </th>
                                        )
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-white/5">
                                {sortedItems.map((item, idx) => (
                                    <tr
                                        key={idx}
                                        className={`hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors group ${selectedIds.has(item.po) ? 'bg-indigo-50/50 dark:bg-indigo-500/10' : ''}`}
                                        onClick={() => handleSelectRow(item.po)}
                                    >
                                        <td className="px-4 py-4 w-10 text-center">
                                            <button className="text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-white transition-colors">
                                                {selectedIds.has(item.po) ? <CheckSquare className="w-4 h-4 text-indigo-500" /> : <Square className="w-4 h-4" />}
                                            </button>
                                        </td>
                                        {isColumnVisible('po') && <td className="px-6 py-4 text-indigo-600 dark:text-indigo-400 font-mono text-xs whitespace-nowrap">{item.po}</td>}
                                        {isColumnVisible('name') && <td className="px-6 py-4 text-neutral-900 dark:text-white font-medium whitespace-nowrap">{item.name}</td>}
                                        {isColumnVisible('spec') && <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300 whitespace-nowrap">{item.spec}</td>}
                                        {isColumnVisible('vendor') && <td className="px-6 py-4 text-neutral-600 dark:text-neutral-300 whitespace-nowrap">{item.vendor}</td>}
                                        {isColumnVisible('qty') && <td className="px-6 py-4 text-right text-neutral-600 dark:text-neutral-300 whitespace-nowrap">{item.qty}</td>}
                                        {isColumnVisible('price') && <td className="px-6 py-4 text-right font-mono text-emerald-600 dark:text-emerald-400 font-medium whitespace-nowrap">${item.price.toFixed(2)}</td>}
                                        {isColumnVisible('total') && <td className="px-6 py-4 text-right font-mono text-neutral-900 dark:text-white whitespace-nowrap">${item.total.toLocaleString()}</td>}
                                        {isColumnVisible('date') && <td className="px-6 py-4 text-neutral-500 dark:text-neutral-400 whitespace-nowrap">{item.date}</td>}
                                    </tr>
                                ))}
                            </tbody>
                            {/* Summary Footer */}
                            <tfoot className="bg-neutral-50/95 dark:bg-[#1A1A1A]/95 border-t-2 border-neutral-200 dark:border-white/10 font-bold z-20">
                                <tr>
                                    <td className="px-4 py-3"></td>
                                    {isColumnVisible('po') && <td></td>}
                                    {isColumnVisible('name') && <td className="px-6 py-3 text-xs uppercase tracking-wider text-neutral-500">Totals</td>}
                                    {isColumnVisible('spec') && <td></td>}
                                    {isColumnVisible('vendor') && <td></td>}
                                    {isColumnVisible('qty') && <td className="px-6 py-3 text-right text-neutral-900 dark:text-white">{totals.qty}</td>}
                                    {isColumnVisible('price') && <td className="px-6 py-3 text-right text-neutral-500 text-xs">Avg: ${(totals.total / totals.qty).toFixed(2)}</td>}
                                    {isColumnVisible('total') && <td className="px-6 py-3 text-right text-emerald-600 dark:text-emerald-400 font-mono">${totals.total.toLocaleString()}</td>}
                                    {isColumnVisible('date') && <td></td>}
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>

            {/* Sidebar: Agent Panel */}
            {isAgentOpen && (
                <div className="lg:col-span-1 h-full overflow-hidden">
                    <AgentPanel onClose={() => setIsAgentOpen(false)} />
                </div>
            )}

        </div>
    )
}

function FilterDropdown({ icon: Icon, label, value, options = [], onChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close on click outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Active state logic
    const isActive = value !== 'All' && value !== 'Any' && value !== 'Last 30 Days';

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-xs font-medium transition-colors whitespace-nowrap group ${isActive || isOpen
                    ? 'bg-indigo-500/10 dark:bg-indigo-500/20 border-indigo-500/50 text-indigo-600 dark:text-white'
                    : 'bg-white dark:bg-[#151515] hover:bg-neutral-50 dark:hover:bg-white/5 border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300'
                    }`}
            >
                <Icon className={`w-3.5 h-3.5 transition-colors ${isActive || isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-neutral-500 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                {label} {value !== 'All' && value !== 'Any' && value !== 'Last 30 Days' && `: ${value}`}
                <ChevronDown className={`w-3 h-3 ml-1 transition-transform ${isOpen ? 'rotate-180' : ''} ${isActive || isOpen ? 'text-indigo-600 dark:text-indigo-400' : 'text-neutral-400 dark:text-neutral-600'}`} />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-[#151515] border border-neutral-200 dark:border-white/10 rounded-xl shadow-xl z-50 py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                    {options.map((option) => (
                        <button
                            key={option}
                            onClick={() => {
                                onChange && onChange(option);
                                setIsOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-xs hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors ${value === option ? 'text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50/50 dark:bg-indigo-500/10' : 'text-neutral-700 dark:text-neutral-300'
                                }`}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
