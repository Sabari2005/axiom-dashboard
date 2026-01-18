import { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import { motion } from 'framer-motion';
import { User, Bell, Monitor, Shield, Save, CreditCard, Mail, Lock, Smartphone } from 'lucide-react';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('account');

    return (
        <DashboardLayout showGlobalSearch={false}>
            <div className="max-w-5xl mx-auto space-y-8 pb-20">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Settings</h1>
                    <p className="text-neutral-500 dark:text-neutral-400">Manage your account preferences and workspace configuration.</p>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 p-1 bg-white/50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl w-fit backdrop-blur-sm">
                    <TabButton id="account" label="Account" icon={User} active={activeTab === 'account'} onClick={() => setActiveTab('account')} />
                    <TabButton id="notifications" label="Notifications" icon={Bell} active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} />
                    <TabButton id="display" label="Display" icon={Monitor} active={activeTab === 'display'} onClick={() => setActiveTab('display')} />
                    <TabButton id="security" label="Security" icon={Shield} active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
                </div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/5 rounded-2xl shadow-sm dark:shadow-none overflow-hidden"
                >
                    {activeTab === 'account' && <AccountSettings />}
                    {activeTab === 'notifications' && <NotificationSettings />}
                    {activeTab === 'display' && <DisplaySettings />}
                    {activeTab === 'security' && <SecuritySettings />}
                </motion.div>
            </div>
        </DashboardLayout>
    );
}

function TabButton({ id, label, icon: Icon, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${active
                    ? 'bg-white dark:bg-white/10 text-neutral-900 dark:text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5'
                }`}
        >
            <Icon className="w-4 h-4" />
            {label}
        </button>
    );
}

function AccountSettings() {
    return (
        <div className="p-8 space-y-8">
            {/* Profile Picture */}
            <div className="flex items-center gap-6 pb-8 border-b border-neutral-100 dark:border-white/5">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-3xl font-bold text-white ring-4 ring-neutral-50 dark:ring-black">
                    SV
                </div>
                <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">Sabari Vadivelan S</h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-4">Product Designer & Developer</p>
                    <button className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
                        Change Avatar
                    </button>
                </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Display Name</label>
                    <input type="text" defaultValue="Sabari Vadivelan S" className="w-full bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Email Address</label>
                    <input type="email" defaultValue="sabari.v@axiom.com" className="w-full bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Phone Number</label>
                    <input type="tel" defaultValue="+1 (555) 000-0000" className="w-full bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Role</label>
                    <input type="text" defaultValue="Administrator" disabled className="w-full bg-neutral-100 dark:bg-white/5 border border-transparent rounded-xl px-4 py-2.5 text-neutral-500 dark:text-neutral-500 cursor-not-allowed" />
                </div>
            </div>

            <div className="pt-4 flex justify-end">
                <button className="flex items-center gap-2 px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-xl font-medium hover:opacity-90 transition-opacity">
                    <Save className="w-4 h-4" />
                    Save Changes
                </button>
            </div>
        </div>
    );
}

function NotificationSettings() {
    return (
        <div className="p-8 space-y-8">
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Email Notifications</h3>
            <div className="space-y-4">
                <ToggleItem title="Weekly Reports" description="Receive a summary of your workspace activity every Monday." defaultChecked />
                <ToggleItem title="Security Alerts" description="Get notified about suspicious login attempts." defaultChecked />
                <ToggleItem title="Product Updates" description="Be the first to know about new features and improvements." />
            </div>

            <div className="h-px bg-neutral-200 dark:bg-white/10 my-8" />

            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Push Notifications</h3>
            <div className="space-y-4">
                <ToggleItem title="Real-time Alerts" description="Get instant notifications for high-priority events." defaultChecked />
                <ToggleItem title="Mentions" description="Notify me when someone mentions me in a comment." defaultChecked />
            </div>
        </div>
    );
}

function DisplaySettings() {
    return (
        <div className="p-8 space-y-8">
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Theme Preference</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ThemeOption label="Light Mode" description="Clean and crisp" active={false} />
                <ThemeOption label="Dark Mode" description="Easy on the eyes" active={false} />
                <ThemeOption label="System" description="Follows your OS" active={true} />
            </div>

            <div className="h-px bg-neutral-200 dark:bg-white/10 my-8" />

            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Compact Mode</h3>
            <div className="flex items-center justify-between p-4 border border-neutral-200 dark:border-white/10 rounded-xl bg-neutral-50 dark:bg-white/[0.02]">
                <div>
                    <p className="font-medium text-neutral-900 dark:text-white">Reduce Interface Density</p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">Show more content by reducing padding and font sizes.</p>
                </div>
                <div className="w-12 h-6 bg-neutral-200 dark:bg-white/10 rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
            </div>
        </div>
    );
}

function SecuritySettings() {
    return (
        <div className="p-8 space-y-8">
            <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
                <Shield className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                    <h4 className="font-bold text-amber-900 dark:text-amber-400 text-sm">Two-Factor Authentication Enabled</h4>
                    <p className="text-amber-700 dark:text-amber-300/80 text-sm mt-1">Your account is currently protected with 2FA via authenticator app.</p>
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">Change Password</h3>
                    <div className="space-y-4 max-w-md">
                        <input type="password" placeholder="Current Password" className="w-full bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                        <input type="password" placeholder="New Password" className="w-full bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
                        <button className="px-4 py-2 bg-white border border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white rounded-lg font-medium hover:bg-neutral-50 dark:hover:bg-white/5 text-sm">
                            Update Password
                        </button>
                    </div>
                </div>

                <div className="h-px bg-neutral-200 dark:bg-white/10" />

                <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-4">Active Sessions</h3>
                    <div className="space-y-3">
                        <SessionItem device="Chrome on Windows" location="Chennai, India" active={true} />
                        <SessionItem device="Safari on iPhone 12" location="Chennai, India" time="2 hours ago" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function ToggleItem({ title, description, defaultChecked }) {
    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="font-medium text-neutral-900 dark:text-white">{title}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{description}</p>
            </div>
            <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${defaultChecked ? 'bg-indigo-500' : 'bg-neutral-200 dark:bg-white/10'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${defaultChecked ? 'left-7' : 'left-1'}`} />
            </div>
        </div>
    );
}

function ThemeOption({ label, description, active }) {
    return (
        <div className={`p-4 border rounded-xl cursor-pointer transition-all ${active ? 'border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/20' : 'border-neutral-200 dark:border-white/10 hover:bg-neutral-50 dark:hover:bg-white/5'}`}>
            <div className="w-full h-24 bg-neutral-100 dark:bg-white/5 rounded-lg mb-3 border border-neutral-200 dark:border-white/5 overflow-hidden relative">
                <div className="absolute top-2 left-2 right-2 h-2 bg-neutral-200 dark:bg-white/10 rounded-full" />
                <div className="absolute top-6 left-2 w-1/3 h-16 bg-white dark:bg-white/5 rounded shadow-sm" />
            </div>
            <p className="font-bold text-neutral-900 dark:text-white text-sm">{label}</p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">{description}</p>
        </div>
    );
}

function SessionItem({ device, location, active, time }) {
    return (
        <div className="flex items-center justify-between p-3 border border-neutral-200 dark:border-white/10 rounded-xl">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-neutral-100 dark:bg-white/5 rounded-lg text-neutral-500">
                    <Monitor className="w-4 h-4" />
                </div>
                <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-white">{device}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{location} • {active ? <span className="text-emerald-500">Active Now</span> : time}</p>
                </div>
            </div>
            {!active && (
                <button className="text-neutral-400 hover:text-red-500 transition-colors">
                    <Lock className="w-4 h-4" />
                </button>
            )}
        </div>
    );
}
