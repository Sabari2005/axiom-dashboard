import { motion } from 'framer-motion';
import { ShieldCheck, Server, Globe, Lock, Cpu, Database } from 'lucide-react';

const IntegrationCard = ({ icon: Icon, title, desc }) => (
    <div className="p-6 rounded-2xl bg-[#161618] border border-white/5 hover:border-white/20 transition-all group">
        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Icon className="w-6 h-6 text-neutral-400 group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-neutral-400">{desc}</p>
    </div>
);

export default function Integrations() {
    return (
        <section className="py-32 bg-[#0F0F11] border-t border-white/5">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Enterprise-Grade <br />
                        <span className="text-neutral-500">Connection Ecosystem</span>
                    </h2>
                    <p className="text-lg text-neutral-400">
                        Axiom doesn't just read PDFs. We bond natively with your legacy ERPs, data lakes, and banking infrastructure with banking-grade security.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
                    <IntegrationCard
                        icon={Database}
                        title="ERP Native Sync"
                        desc="Two-way write-back support for SAP Ariba, Oracle NetSuite, and Coupa."
                    />
                    <IntegrationCard
                        icon={Server}
                        title="On-Premise Gateway"
                        desc="Secure tunneling for air-gapped or on-premise data warehouses."
                    />
                    <IntegrationCard
                        icon={Globe}
                        title="Global Compliance"
                        desc="GDPR, CCPA, and SOC2 Type II compliant storage in your region."
                    />
                    <IntegrationCard
                        icon={Lock}
                        title="SSO & RBAC"
                        desc="SAML-based Single Sign-On including Okta, Azure AD, and Google Workspace."
                    />
                    <IntegrationCard
                        icon={Cpu}
                        title="API Orchestration"
                        desc="Trigger workflows via GraphQL or REST API for custom agentic pipelines."
                    />
                    <IntegrationCard
                        icon={ShieldCheck}
                        title="Zero-Retention Mode"
                        desc="Process confidential PII data without persisting it on our servers."
                    />
                </div>

                {/* Integration Logo Strip */}
                <div className="mt-20 pt-10 border-t border-white/5 text-center">
                    <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-12">
                        Supported Ecosystems
                    </p>
                    <div className="flex flex-wrap justify-center gap-12 opacity-40 hover:opacity-100 transition-opacity">
                        {/* Replace with SVGs in production */}
                        <div className="text-xl font-bold font-mono text-white">SAP</div>
                        <div className="text-xl font-bold font-mono text-white">ORACLE</div>
                        <div className="text-xl font-bold font-mono text-white">NETSUITE</div>
                        <div className="text-xl font-bold font-mono text-white">WORKDAY</div>
                        <div className="text-xl font-bold font-mono text-white">QUICKBOOKS</div>
                        <div className="text-xl font-bold font-mono text-white">SNOWFLAKE</div>
                        <div className="text-xl font-bold font-mono text-white">SALESFORCE</div>
                    </div>
                </div>
            </div>
        </section>
    )
}
