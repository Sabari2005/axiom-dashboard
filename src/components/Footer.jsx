import { Triangle, Linkedin, Github, Mail } from 'lucide-react';

const XIcon = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zl-1.161 0.364H22.44zM17.722 19.8h1.838L6.29 4.14H4.35z" />
    </svg>
);

export default function Footer() {
    return (
        <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-6">

                <div className="grid md:grid-cols-4 gap-12 mb-20">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <Triangle className="w-5 h-5 text-highlight-blue fill-highlight-blue" />
                            <span className="text-xl font-bold text-white tracking-tight">Axiom</span>
                        </div>
                        <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                            The single source of truth for enterprise procurement. Calibrating financial data for the AI age.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors">
                                <XIcon className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors">
                                <Github className="w-4 h-4" />
                            </a>
                        </div>
                        <div className="mt-6 flex items-center gap-2 text-sm text-neutral-500">
                            <Mail className="w-4 h-4" />
                            <a href="mailto:hello@axiom.ai" className="hover:text-highlight-blue transition-colors">hello@axiom.ai</a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="font-bold text-white mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-neutral-500">
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Intelligence Engine</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Integrations</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Agents</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Security</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-neutral-500">
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Careers</a> <span className="text-xs bg-highlight-blue/10 text-highlight-blue px-2 py-0.5 rounded ml-2">Hiring</span></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-neutral-500">
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">Cookie Settings</a></li>
                            <li><a href="#" className="hover:text-highlight-blue transition-colors">SLA</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-neutral-600 text-xs font-mono">
                        © 2026 AXIOM INTELLIGENCE INC. ALL SYSTEMS OPERATIONAL.
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-neutral-500 text-xs font-mono">SYSTEM_STATUS: ONLINE</span>
                    </div>
                </div>

            </div>
        </footer>
    )
}
