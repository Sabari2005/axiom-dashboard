import { Terminal, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Developers() {
    const [copied, setCopied] = useState(false);
    const codeSnippet = `curl -X POST https://api.axiom.ai/v1/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "source": "sap_ariba",
    "period": "Q3_2024",
    "metrics": ["variance", "risk"]
  }'`;

    const handleCopy = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="developers" className="py-24 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">

                {/* Text Content */}
                <div>
                    <div className="flex items-center gap-2 mb-6">
                        <Terminal className="w-5 h-5 text-highlight-blue" />
                        <span className="font-mono text-xs text-highlight-blue uppercase tracking-widest">Axiom API Engine</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Built for developers,<br />
                        <span className="text-neutral-500">by developers.</span>
                    </h2>
                    <p className="text-neutral-400 leading-relaxed mb-8">
                        Integrate procurement intelligence directly into your workflow. Our REST API allows you to programmatically ingest invoices, trigger analysis jobs, and retrieve risk alerts without leaving your CLI.
                    </p>

                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-white text-black font-bold rounded hover:bg-neutral-200 transition-colors">
                            Read the Docs
                        </button>
                        <button className="px-6 py-3 bg-transparent border border-white/20 text-white font-medium rounded hover:bg-white/5 transition-colors">
                            Get API Key
                        </button>
                    </div>
                </div>

                {/* Code Block */}
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-highlight-blue/20 to-highlight-purple/20 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
                    <div className="relative bg-[#161618] rounded-xl border border-white/10 overflow-hidden font-mono text-sm">

                        {/* Window Controls */}
                        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                <div className="w-3 h-3 rounded-full bg-green-500/20" />
                            </div>
                            <div className="text-xs text-neutral-500">bash</div>
                        </div>

                        {/* Code */}
                        <div className="p-6 text-neutral-300">
                            <pre className="overflow-x-auto">
                                <code>
                                    <span className="text-purple-400">curl</span> <span className="text-yellow-400">-X</span> POST https://api.axiom.ai/v1/analyze \<br />
                                    &nbsp;&nbsp;<span className="text-yellow-400">-H</span> <span className="text-green-400">"Authorization: Bearer YOUR_API_KEY"</span> \<br />
                                    &nbsp;&nbsp;<span className="text-yellow-400">-d</span> '{`{`}<br />
                                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"source"</span>: <span className="text-green-400">"sap_ariba"</span>,<br />
                                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"period"</span>: <span className="text-green-400">"Q3_2024"</span>,<br />
                                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">"metrics"</span>: [<span className="text-green-400">"variance"</span>, <span className="text-green-400">"risk"</span>]<br />
                                    &nbsp;&nbsp;{`}'`}
                                </code>
                            </pre>
                        </div>

                        {/* Copy Button */}
                        <button
                            onClick={handleCopy}
                            className="absolute top-14 right-4 p-2 bg-white/5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100"
                        >
                            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

            </div>
        </section>
    )
}
