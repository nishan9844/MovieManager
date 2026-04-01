import React from 'react';
import {
    Search,
    ChevronDown,
    Filter,
    Plus,
    MoreHorizontal,
    ChevronLeft,
    ChevronRight,
    ExternalLink
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Link } from 'react-router-dom';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const vehicles = [
    {
        id: 1,
        name: "Model S Plaid",
        brand: "Tesla",
        type: "Electric",
        category: "Luxury Sedan",
        seats: 5,
        price: "$199.00",
        status: "AVAILABLE",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 2,
        name: "Cayenne Turbo",
        brand: "Porsche",
        type: "Gasoline",
        category: "Performance SUV",
        seats: 5,
        price: "$245.00",
        status: "IN RENTAL",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 3,
        name: "i7 xDrive60",
        brand: "BMW",
        type: "Electric",
        category: "Executive Sedan",
        seats: 5,
        price: "$310.00",
        status: "MAINTENANCE",
        image: "https://images.unsplash.com/photo-1662583316231-133611384078?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 4,
        name: "Range Rover Sport",
        brand: "Land Rover",
        type: "Hybrid",
        category: "Luxury SUV",
        seats: 7,
        price: "$275.00",
        status: "AVAILABLE",
        image: "https://images.unsplash.com/photo-1621245059635-430aa7069837?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
    }
];

const Inventory = () => {
    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex justify-between items-center bg-[#131b2d] p-6 rounded-2xl border border-white/5">
                <div>
                    <div className="flex gap-4 text-xs font-bold uppercase tracking-wider mb-2">
                        <button className="text-white border-b-2 border-blue-600 pb-1">Fleet Overview</button>
                        <button className="text-slate-500 hover:text-slate-300">Reports</button>
                        <button className="text-slate-500 hover:text-slate-300">Logs</button>
                        <button className="text-slate-500 hover:text-slate-300">Analytics</button>
                    </div>
                    <h1 className="text-2xl font-bold text-white">Inventory Management</h1>
                    <p className="text-slate-500 text-sm mt-1">Oversee your entire luxury Vehicle fleet. Track availability, maintenance, and rental pricing.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 text-sm font-medium text-slate-300 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all">
                        Quick Export
                    </button>
                    <Link to="/vehicles/add" className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all">
                        <Plus size={18} />
                        Add Vehicle
                    </Link>
                </div>
            </div>

            <div className="bg-[#131b2d] border border-white/5 rounded-2xl overflow-hidden">
                {/* Filters */}
                <div className="p-4 border-b border-white/5 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search by Model, category, P/D..."
                            className="w-full bg-white/5 border-white/10 pl-10 pr-4 py-2 text-xs"
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="relative">
                            <select className="bg-white/5 border-white/10 pl-3 pr-8 py-2 text-xs rounded-lg appearance-none cursor-pointer text-slate-300">
                                <option>All Brands</option>
                                <option>Tesla</option>
                                <option>Porsche</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={14} />
                        </div>
                        <div className="relative">
                            <select className="bg-white/5 border-white/10 pl-3 pr-8 py-2 text-xs rounded-lg appearance-none cursor-pointer text-slate-300">
                                <option>All Categories</option>
                                <option>Suv</option>
                                <option>Sedan</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={14} />
                        </div>
                        <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-white">
                            <Filter size={16} />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Preview</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Vehicle Details</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Category</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Seats</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Price/Day</th>
                                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {vehicles.map((v) => (
                                <tr key={v.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="w-20 aspect-video bg-white/5 rounded-lg overflow-hidden border border-white/10">
                                            <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{v.name}</p>
                                            <p className="text-[10px] text-slate-500 mt-0.5">{v.brand} • {v.type}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-xs text-slate-400 font-medium">{v.category}</td>
                                    <td className="px-6 py-4 text-xs text-slate-400 font-bold">{v.seats}</td>
                                    <td className="px-6 py-4 text-xs text-blue-400 font-bold">{v.price}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded text-[9px] font-bold tracking-wider",
                                            v.status === 'AVAILABLE' ? "bg-emerald-500/10 text-emerald-500" :
                                                v.status === 'IN RENTAL' ? "bg-orange-500/10 text-orange-500" :
                                                    "bg-blue-500/10 text-blue-500"
                                        )}>
                                            {v.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-600 hover:text-white transition-colors">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-6 border-t border-white/5 flex items-center justify-between">
                    <p className="text-xs text-slate-500 font-medium">Showing <span className="text-white">1 to 4</span> of 128 vehicles</p>
                    <div className="flex gap-1">
                        <button className="p-1.5 text-slate-600 hover:text-white"><ChevronLeft size={16} /></button>
                        <button className="w-8 h-8 rounded-lg bg-blue-600 text-white text-xs font-bold">1</button>
                        <button className="w-8 h-8 rounded-lg text-slate-400 hover:bg-white/5 text-xs font-bold">2</button>
                        <button className="w-8 h-8 rounded-lg text-slate-400 hover:bg-white/5 text-xs font-bold">3</button>
                        <span className="px-2 text-slate-600">...</span>
                        <button className="w-8 h-8 rounded-lg text-slate-400 hover:bg-white/5 text-xs font-bold">32</button>
                        <button className="p-1.5 text-slate-600 hover:text-white"><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Inventory;
