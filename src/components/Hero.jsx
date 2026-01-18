import { motion } from 'framer-motion';
import { ArrowRight, Network, Share2, Cpu, Activity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Node = ({ x, y, delay, icon: Icon }) => (
    <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, delay: delay, repeat: Infinity }}
        className="absolute w-12 h-12 bg-[#161618] border border-neutral-700 rounded-full flex items-center justify-center z-10 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        style={{ top: y, left: x }}
    >
        <Icon className="w-5 h-5 text-neutral-400" />
    </motion.div>
);

const Connection = ({ startX, startY, endX, endY, delay }) => {
    // Basic SVG line calculation
    return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <motion.line
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: [0, 1, 0] }}
                transition={{ duration: 3, delay: delay, repeat: Infinity, ease: "linear" }}
            />
        </svg>
    );
};

export default function Hero() {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-[#050505] pt-16 overflow-hidden">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/20 to-[#050505]" />

            {/* Neural Network Visualization */}
            <div className="absolute inset-0 w-full h-full opacity-40 pointer-events-none">
                {/* Nodes position are percentage based approx */}
                <Node x="20%" y="30%" delay={0} icon={Share2} />
                <Node x="80%" y="30%" delay={1} icon={Network} />
                <Node x="30%" y="70%" delay={2} icon={Cpu} />
                <Node x="70%" y="70%" delay={1.5} icon={Activity} />
                <Node x="50%" y="20%" delay={0.5} icon={Zap} />

                {/* Connecting Lines (Simulated via SVG overlay for specific pairs) */}
                <Connection startX="20%" startY="30%" endX="50%" endY="20%" delay={0} />
                <Connection startX="50%" startY="20%" endX="80%" endY="30%" delay={1} />
                <Connection startX="20%" startY="30%" endX="30%" endY="70%" delay={2} />
                <Connection startX="80%" startY="30%" endX="70%" endY="70%" delay={1.5} />
                <Connection startX="30%" startY="70%" endX="70%" endY="70%" delay={2.5} />
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 z-20 relative text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Eyebrow */}


                    <h1 className="text-6xl md:text-8xl font-medium tracking-tight text-white mb-8">
                        Connect the <br />
                        <span className="text-neutral-500">dots in your data.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto mb-12 font-light">
                        Axiom creates a living graph of your organization's spend, identifying hidden savings through semantic connection.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link to="/login">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-4 bg-white text-black text-lg font-medium rounded-2xl hover:bg-neutral-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center gap-2"
                            >
                                Visualize Spend <ArrowRight className="w-5 h-5" />
                            </motion.button>
                        </Link>

                        <a href="#platform">
                            <motion.button
                                whileHover={{ scale: 1.05, opacity: 0.8 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-4 text-white text-lg font-medium hover:text-neutral-300 transition-colors"
                            >
                                Read the Research
                            </motion.button>
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
