import { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { Mail, UserPlus, Shield, X, Check, Copy, Users, Zap, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL_MEMBERS = [
    { name: 'Sabari Vadivelan S', role: 'Admin', email: 'sabari.v@axiom.com', status: 'Online', avatar: 'bg-indigo-500 from-indigo-400 to-indigo-600' },
    { name: 'Uvarajan D', role: 'Editor', email: 'uvarajan.d@axiom.com', status: 'Online', avatar: 'bg-emerald-500 from-emerald-400 to-emerald-600' },
    { name: 'Kamal M', role: 'Viewer', email: 'kamal.m@axiom.com', status: 'Offline', avatar: 'bg-amber-500 from-amber-400 to-amber-600' },
    { name: 'Kaviarasu K', role: 'Viewer', email: 'kaviarasu.k@axiom.com', status: 'Busy', avatar: 'bg-rose-500 from-rose-400 to-rose-600' },
];

const PENDING_INVITES = [
    { email: 'alex.design@axiom.com', role: 'Editor', sent: '2 hours ago', status: 'Pending' },
    { email: 'sarah.dev@axiom.com', role: 'Viewer', sent: '1 day ago', status: 'Pending' },
];

export default function Team() {
    const [isInviteOpen, setIsInviteOpen] = useState(false);
    const [inviteLink, setInviteLink] = useState('');
    const [activeTab, setActiveTab] = useState('members');

    const generateLink = () => {
        setInviteLink('https://axiom.ai/join/t/88219-xy');
    };

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto pb-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Team Management</h1>
                        <p className="text-neutral-500 dark:text-neutral-400">Manage access, roles, and collaboration permissions for your workspace.</p>
                    </div>
                    <button
                        onClick={() => setIsInviteOpen(true)}
                        className="flex items-center gap-2 px-5 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-black font-medium rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-neutral-900/20 dark:shadow-white/10"
                    >
                        <UserPlus className="w-4 h-4" /> Invite Member
                    </button>
                </div>

                {/* Team Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <StatsCard icon={Users} label="Total Members" value="4" trend="+2 this week" color="text-indigo-500" />
                    <StatsCard icon={Zap} label="Online Now" value="2" trend="50% of team" color="text-emerald-500" />
                    <StatsCard icon={Clock} label="Pending Invites" value="2" trend="Expires in 48h" color="text-amber-500" />
                </div>

                {/* Tab Navigation */}
                <div className="flex items-center gap-6 border-b border-neutral-200 dark:border-white/10 mb-6">
                    <button
                        onClick={() => setActiveTab('members')}
                        className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'members' ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200'}`}
                    >
                        Active Members
                        {activeTab === 'members' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-900 dark:bg-white rounded-t-full" />}
                    </button>
                    <button
                        onClick={() => setActiveTab('pending')}
                        className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'pending' ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200'}`}
                    >
                        Pending Invites
                        <span className="ml-2 px-1.5 py-0.5 bg-neutral-100 dark:bg-white/10 rounded text-xs text-neutral-600 dark:text-neutral-400">2</span>
                        {activeTab === 'pending' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-900 dark:bg-white rounded-t-full" />}
                    </button>
                </div>

                {/* Team List */}
                <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm dark:shadow-none min-h-[400px]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-neutral-50 dark:bg-white/5 border-b border-neutral-200 dark:border-white/5">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                                        {activeTab === 'members' ? 'Member' : 'Email'}
                                    </th>
                                    <th className="px-6 py-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 dark:divide-white/5">
                                {activeTab === 'members' ? (
                                    INITIAL_MEMBERS.map((member, i) => (
                                        <tr key={i} className="hover:bg-neutral-50 dark:hover:bg-white/[0.02] transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${member.avatar} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                                                        {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-neutral-900 dark:text-white font-medium">{member.name}</h3>
                                                        <p className="text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                                                            <Mail className="w-3 h-3" /> {member.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 px-2.5 py-1 bg-neutral-100 dark:bg-white/5 rounded-full border border-neutral-200 dark:border-white/5 w-fit">
                                                    <Shield className="w-3 h-3 text-neutral-500 dark:text-neutral-400" />
                                                    <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">{member.role}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <div className={`w-2 h-2 rounded-full ${member.status === 'Online' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' :
                                                            member.status === 'Busy' ? 'bg-amber-500' : 'bg-neutral-300 dark:bg-neutral-600'
                                                        }`} />
                                                    <span className={
                                                        member.status === 'Online' ? 'text-emerald-600 dark:text-emerald-400 font-medium' :
                                                            member.status === 'Busy' ? 'text-amber-600 dark:text-amber-400' : 'text-neutral-500 dark:text-neutral-500'
                                                    }>{member.status}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors text-sm font-medium">Manage</button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    PENDING_INVITES.map((invite, i) => (
                                        <tr key={i} className="hover:bg-neutral-50 dark:hover:bg-white/[0.02] transition-colors">
                                            <td className="px-6 py-4 text-neutral-900 dark:text-white font-medium">
                                                {invite.email}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 px-2.5 py-1 bg-neutral-100 dark:bg-white/5 rounded-full border border-neutral-200 dark:border-white/5 w-fit">
                                                    <Shield className="w-3 h-3 text-neutral-500 dark:text-neutral-400" />
                                                    <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">{invite.role}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-amber-500 text-sm flex items-center gap-1.5">
                                                    <Clock className="w-3 h-3" /> Pending ({invite.sent})
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-rose-500 hover:text-rose-600 text-sm font-medium">Revoke</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Invite Modal */}
                <AnimatePresence>
                    {isInviteOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                                onClick={() => setIsInviteOpen(false)}
                            />
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0, y: 10 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.95, opacity: 0, y: 10 }}
                                className="relative w-full max-w-lg bg-white dark:bg-[#111] border border-neutral-200 dark:border-white/10 rounded-2xl p-6 shadow-2xl"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Invite Team Members</h2>
                                        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Send invitations to collaborate in your workspace.</p>
                                    </div>
                                    <button
                                        onClick={() => setIsInviteOpen(false)}
                                        className="p-1 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-900 dark:hover:text-white transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="space-y-4 mb-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Email Address</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="email"
                                                placeholder="colleague@company.com"
                                                className="flex-1 bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                                            />
                                            <RoleSelector />
                                        </div>
                                    </div>

                                    <div>
                                        <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium flex items-center gap-1">
                                            + Add another
                                        </button>
                                    </div>
                                </div>

                                <div className="p-4 bg-neutral-50 dark:bg-white/5 rounded-xl border border-neutral-200 dark:border-white/5 mb-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Invite Link</span>
                                        <button onClick={generateLink} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
                                            Generate new link
                                        </button>
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={inviteLink || 'https://axiom.ai/join/...'}
                                            readOnly
                                            className="flex-1 text-sm bg-white dark:bg-black/20 border border-neutral-200 dark:border-white/10 rounded-lg px-3 py-2 text-neutral-500 dark:text-neutral-400"
                                        />
                                        <button className="p-2 bg-white dark:bg-white/10 border border-neutral-200 dark:border-white/10 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors">
                                            <Copy className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3">
                                    <button
                                        onClick={() => setIsInviteOpen(false)}
                                        className="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 rounded-lg transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20">
                                        Send Invitations
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </DashboardLayout>
    )
}

function StatsCard({ icon: Icon, label, value, trend, color }) {
    return (
        <div className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl p-5 flex items-start justify-between shadow-sm dark:shadow-none">
            <div>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium mb-1">{label}</p>
                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white">{value}</h3>
                <p className="text-xs text-neutral-400 mt-2">{trend}</p>
            </div>
            <div className={`p-3 rounded-xl bg-neutral-100 dark:bg-white/5 ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
        </div>
    );
}

function RoleSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const [role, setRole] = useState('Viewer');
    const roles = ['Viewer', 'Editor', 'Admin'];

    return (
        <div className="relative min-w-[120px]">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm font-medium"
            >
                {role}
                <svg className={`w-4 h-4 text-neutral-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="absolute right-0 top-full mt-2 w-full bg-white dark:bg-[#151515] border border-neutral-200 dark:border-white/10 rounded-xl shadow-xl z-20 overflow-hidden"
                        >
                            {roles.map((r) => (
                                <button
                                    key={r}
                                    onClick={() => { setRole(r); setIsOpen(false); }}
                                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${role === r ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-medium' : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-white/5'}`}
                                >
                                    {r}
                                </button>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
