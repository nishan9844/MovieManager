import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

const Header = ({ title }) => {
    return (
        <header className="h-20 border-b border-white/5 bg-[#0a0e1a]/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10 w-full">
            <div className="flex items-center flex-1 max-w-xl">
                <div className="relative w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                        type="text"
                        placeholder="Search Vehicles, bookings, or customers..."
                        className="w-full bg-white/5 border-none pl-12 pr-4 py-2.5 rounded-full text-sm focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0a0e1a]"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-white/10 cursor-pointer group">
                    <div className="text-right">
                        <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">FleetHub Admin</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Super User</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-white/10 overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            alt="Avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
