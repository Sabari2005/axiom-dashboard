import { motion } from 'framer-motion';
import { Target, Users, Zap, Award } from 'lucide-react';

const ValueCard = ({ icon: Icon, title, desc }) => (
    <div className="bg-[#1A1A1D] p-8 rounded-2xl border border-white/5">
        <Icon className="w-8 h-8 text-highlight-blue mb-4" />
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-neutral-400 leading-relaxed">{desc}</p>
    </div>
);

export default function About() {
    return (
        <section id="about" className="py-32 bg-[#050505] relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">

                {/* Mission Header */}
                <div className="max-w-3xl mx-auto text-center mb-24">
                    <div className="inline-block px-3 py-1 bg-highlight-blue/10 rounded-full text-highlight-blue text-xs font-mono font-bold mb-6">
                        OUR MISSION
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
                        Bringing mathematical truth <br />
                        to the global supply chain.
                    </h2>
                    <p className="text-xl text-neutral-400 leading-relaxed">
                        We believe that procurement shouldn't be about guesswork or handshake deals.
                        Axiom was built to provide the "Single Source of Truth" for CFOs and
                        Procurement Leaders, bringing order to the chaos of enterprise spend.
                    </p>
                </div>

                {/* Values Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-32">
                    <ValueCard
                        icon={Target}
                        title="Precision First"
                        desc="We don't estimate. We calculate. Our AI engine is calibrated for financial-grade accuracy."
                    />
                    <ValueCard
                        icon={Zap}
                        title="Radical Speed"
                        desc="Time is the enemy of savings. We reduce analysis cycles from months to minutes."
                    />
                    <ValueCard
                        icon={Users}
                        title="Human Centric"
                        desc="Axiom doesn't replace buyers; it gives them superpowers. We build for the human expert."
                    />
                </div>

                {/* Stat Bar */}
                <div className="bg-[#161618] rounded-3xl p-12 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold text-white mb-2">Backing the best</h3>
                        <p className="text-neutral-400">Trusted by Fortune 500 leaders across manufacturing, pharma, and tech.</p>
                    </div>
                    <div className="flex gap-12">
                        <div className="text-center">
                            <div className="text-4xl font-mono font-bold text-highlight-blue mb-1">$50B+</div>
                            <div className="text-xs text-neutral-500 uppercase tracking-widest">Spend Managed</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-mono font-bold text-highlight-yellow mb-1">12k+</div>
                            <div className="text-xs text-neutral-500 uppercase tracking-widest">Active Agents</div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
