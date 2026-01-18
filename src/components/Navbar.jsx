import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Triangle, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Platform', href: '#platform' },
        { name: 'Solutions', href: '#solutions' },
        { name: 'Developers', href: '#developers' },
        { name: 'Company', href: '#company' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
                ? 'bg-[#050505]/90 backdrop-blur-md border-white/10 py-3'
                : 'bg-transparent border-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">

                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="relative w-8 h-8 flex items-center justify-center bg-white border border-white rounded-sm overflow-hidden group-hover:border-highlight-blue transition-colors">
                        <Triangle className="w-5 h-5 text-black fill-black relative z-10 group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-highlight-blue opacity-0 group-hover:opacity-20 transition-opacity" />
                    </div>
                    <span className="text-lg font-bold text-white tracking-tight group-hover:text-highlight-blue transition-colors">
                        Axiom<span className="text-neutral-500">.ai</span>
                    </span>
                </Link>

                {/* Desktop Links - Tech Style */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-highlight-blue scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                        </a>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="hidden md:flex items-center gap-6">
                    <Link to="/dashboard" className="text-sm font-medium text-white hover:text-neutral-300 transition-colors">
                        Dashboard
                    </Link>
                    <a href="mailto:hello@axiom.ai?subject=Requesting Access to Axiom Demo">
                        <button className="px-5 py-2 bg-white/5 border border-white/10 text-white text-sm font-bold rounded hover:bg-white/10 hover:border-white/30 transition-all flex items-center gap-2 group">
                            Get Demo
                            <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                        </button>
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden text-white"
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Scroll Progress Bar (Tech Detail) */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-highlight-blue origin-left"
                style={{ scaleX }}
            />

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#050505] border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-6 py-6 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-lg font-medium text-neutral-300 hover:text-white flex items-center justify-between"
                                >
                                    {link.name}
                                    <ChevronRight className="w-4 h-4 text-neutral-600" />
                                </a>
                            ))}
                            <a href="mailto:hello@axiom.ai?subject=Requesting Access to Axiom Demo" onClick={() => setMobileMenuOpen(false)}>
                                <button className="w-full py-4 bg-white text-black font-bold rounded mt-4">
                                    Request Demo
                                </button>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}
