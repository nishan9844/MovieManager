import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Car,
    BookOpen,
    Users,
    CreditCard,
    HelpCircle,
    LogOut,
    Plus
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Car, label: 'Vehicles', path: '/vehicles' },
    { icon: BookOpen, label: 'Bookings', path: '/bookings' },
    { icon: Users, label: 'Customers', path: '/customers' },
    { icon: CreditCard, label: 'Payments', path: '/payments' },
];

const Sidebar = () => {
    return (
        <aside className="w-64 bg-[#0d121f] h-screen flex flex-col border-r border-white/5 sticky top-0 shrink-0">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                    V
                </div>
                <span className="text-white font-bold text-xl tracking-tight">VENTAL</span>
            </div>

            <nav className="flex-1 mt-4 px-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                            isActive
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="px-4 mb-6 space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600/10 text-blue-400 rounded-xl hover:bg-blue-600 group transition-all duration-200 hover:text-white">
                    <Plus size={20} />
                    <span className="font-medium group-hover:text-white">New Rental</span>
                </button>

                <div className="pt-4 mt-4 border-t border-white/5">
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors">
                        <HelpCircle size={20} />
                        <span className="font-medium">Support</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
