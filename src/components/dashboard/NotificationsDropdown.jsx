import { motion } from 'framer-motion';
import { X, Check, Clock, AlertTriangle } from 'lucide-react';

const notifications = [
    {
        id: 1,
        title: "Purchase Order Approved",
        message: "PO-2024-001 has been approved by Finance.",
        time: "10 min ago",
        type: "success",
        read: false
    },
    {
        id: 2,
        title: "Price Alert: Steel",
        message: "Global steel prices have dropped by 2.5%.",
        time: "1 hour ago",
        type: "alert",
        read: false
    },
    {
        id: 3,
        title: "New Vendor Application",
        message: "Apex Industries submitted an application.",
        time: "3 hours ago",
        type: "info",
        read: true
    },
    {
        id: 4,
        title: "System Maintenance",
        message: "Scheduled maintenance tonight at 02:00 AM.",
        time: "5 hours ago",
        type: "warning",
        read: true
    }
];

export default function NotificationsDropdown({ onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 right-8 w-96 bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-xl border border-neutral-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 ring-1 ring-black/5 dark:ring-white/5"
        >
            <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-white/5 bg-neutral-50/50 dark:bg-white/5">
                <h3 className="font-medium text-neutral-900 dark:text-white">Notifications</h3>
                <div className="flex items-center gap-3">
                    <button className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
                        Mark all as read
                    </button>
                    <button onClick={onClose} className="text-neutral-400 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                {notifications.map((notification) => (
                    <div
                        key={notification.id}
                        className={`p-4 border-b border-neutral-100 dark:border-white/5 hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors cursor-pointer group ${!notification.read ? 'bg-blue-50/50 dark:bg-white/[0.02]' : ''}`}
                    >
                        <div className="flex gap-3">
                            <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${!notification.read ? 'bg-blue-500' : 'bg-transparent'}`} />
                            <div className="flex-1 space-y-1">
                                <div className="flex items-start justify-between">
                                    <p className={`text-sm font-medium ${!notification.read ? 'text-neutral-900 dark:text-white' : 'text-neutral-500 dark:text-neutral-400'}`}>
                                        {notification.title}
                                    </p>
                                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500 whitespace-nowrap ml-2">
                                        {notification.time}
                                    </span>
                                </div>
                                <p className="text-xs text-neutral-500 line-clamp-2 group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors">
                                    {notification.message}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-3 bg-neutral-50/50 dark:bg-white/5 border-t border-neutral-200 dark:border-white/5 text-center">
                <button className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
                    View all notifications
                </button>
            </div>
        </motion.div>
    );
}
