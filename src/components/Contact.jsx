import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-primary relative">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-secondary/50 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm overflow-hidden relative">

                    {/* Background Decor */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none" />

                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-6">Get in Touch</h2>
                            <p className="text-gray-400 mb-8">Ready to transform your procurement process? Contact our team for a personalized demo.</p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 text-gray-300">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-accent">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <span>enterprise@axiom.ai</span>
                                </div>
                                <div className="flex items-center gap-4 text-gray-300">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-accent">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <span>+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center gap-4 text-gray-300">
                                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-accent">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <span>Silicon Valley, CA API</span>
                                </div>
                            </div>
                        </div>

                        <form className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Name</label>
                                <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Email</label>
                                <input type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors" placeholder="john@company.com" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Message</label>
                                <textarea className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/50 transition-colors h-32 resize-none" placeholder="We are interested in..." />
                            </div>
                            <button type="button" className="w-full py-4 bg-accent text-primary font-bold rounded-xl hover:bg-accent-glow transition-colors flex items-center justify-center gap-2">
                                Send Message <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
