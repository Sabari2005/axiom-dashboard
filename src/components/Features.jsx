import { useState, createElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Search, Zap, Bot, ArrowRight, Terminal, Cpu, ShieldCheck } from 'lucide-react';

const features = [
    {
        id: 'ingestion',
        title: 'Data Ingestion Protocol',
        subtitle: 'Universal Compatibility',
        icon: Database,
        description: "Axiom's neural engine binds to any ERP source (SAP, Oracle, NetSuite). Drag-and-drop PDFs, CSVs, or connect via API for real-time spend synchronization.",
        stats: [
            { label: 'Ingest Speed', value: '1.2GB/s' },
            { label: 'Format Support', value: '100+' }
        ]
    },
    {
        id: 'analysis',
        title: 'Cognitive Analysis',
        subtitle: 'Pattern Recognition',
        icon: Search,
        description: "Our AI constructs a semantic graph of your spend. It identifies price variance, duplicate payments, and supplier risk factors that manual review misses.",
        stats: [
            { label: 'Precision', value: '99.9%' },
            { label: 'Anomalies', value: 'Auto-Flag' }
        ]
    },
    {
        id: 'automation',
        title: 'Autonomous Negotiation',
        subtitle: 'Agentic Workflow',
        icon: Bot,
        description: "Deploy autonomous agents to draft RFPs, generating negotiation scripts and competitive bid comparisons based on historical variance data.",
        stats: [
            { label: 'Time Saved', value: '40hrs/wk' },
            { label: 'ROI', value: '3.5x' }
        ]
    }
];

export default function Features() {
    const [activeFeature, setActiveFeature] = useState(0);

    return (
        <section className="py-32 bg-[#050505] relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header - Terminal Style */}
                <div className="mb-20 flex items-end justify-between border-b border-white/10 pb-6">
                    <div>
                        <div className="font-mono text-highlight-blue text-xs mb-4">/// SYSTEM_CAPABILITIES</div>
                        <h2 className="text-4xl md:text-5xl font-medium text-white tracking-tight">
                            Core Modules
                        </h2>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-neutral-500 font-mono text-xs">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        ALL SYSTEMS OPERATIONAL
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-16">

                    {/* Left Column: Interactive Menu */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                        {features.map((feature, index) => (
                            <button
                                key={feature.id}
                                onClick={() => setActiveFeature(index)}
                                className={`text-left p-6 rounded-xl border transition-all duration-300 group relative overflow-hidden ${activeFeature === index
                                    ? 'bg-white/5 border-highlight-blue/50'
                                    : 'bg-transparent border-white/5 hover:bg-white/5 hover:border-white/10'
                                    }`}
                            >
                                {/* Active Indicator Line */}
                                {activeFeature === index && (
                                    <motion.div
                                        layoutId="activeGlow"
                                        className="absolute left-0 top-0 bottom-0 w-1 bg-highlight-blue"
                                    />
                                )}

                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-lg ${activeFeature === index ? 'bg-highlight-blue text-black' : 'bg-white/5 text-neutral-400'}`}>
                                        {createElement(feature.icon, { className: "w-6 h-6" })}
                                    </div>
                                    <div>
                                        <h3 className={`text-lg font-bold mb-1 ${activeFeature === index ? 'text-white' : 'text-neutral-400 group-hover:text-white'}`}>
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-neutral-500 font-mono">{feature.subtitle}</p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Right Column: Visualization Screen */}
                    <div className="lg:col-span-7">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeFeature}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 h-full relative overflow-hidden"
                            >
                                {/* Decorative BG Elements */}
                                <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
                                    {createElement(features[activeFeature].icon, { className: "w-64 h-64 text-white", strokeWidth: 0.5 })}
                                </div>
                                <div className="absolute inset-0 bg-grid-white/[0.02]" />

                                {/* Content */}
                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-8">
                                            <Terminal className="w-5 h-5 text-neutral-500" />
                                            <span className="font-mono text-sm text-neutral-500">
                                                EXECUTING_MODULE_{features[activeFeature].id.toUpperCase()}.EXE
                                            </span>
                                        </div>

                                        <p className="text-xl text-neutral-300 leading-relaxed max-w-lg">
                                            {features[activeFeature].description}
                                        </p>
                                    </div>

                                    <div className="mt-12">
                                        <div className="grid grid-cols-2 gap-4">
                                            {features[activeFeature].stats.map((stat, i) => (
                                                <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-lg">
                                                    <div className="text-xs text-neutral-500 font-mono uppercase mb-1">{stat.label}</div>
                                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-4">
                                            <button className="text-highlight-blue hover:text-white transition-colors font-medium flex items-center gap-2">
                                                View Documentation <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </section>
    )
}
