import React from 'react';
import { Camera, Plus, ChevronDown, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const AddVehicle = () => {
    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700 pb-20">
            <div className="flex justify-between items-center bg-[#131b2d] p-6 rounded-2xl border border-white/5">
                <div>
                    <h1 className="text-2xl font-bold text-white">Add New Vehicle</h1>
                    <p className="text-slate-500 text-sm mt-1">Register a new asset to your rental fleet.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-2.5 text-sm font-bold text-slate-300 hover:text-white transition-colors">
                        Save Draft
                    </button>
                    <button className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all">
                        Publish Vehicle
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">

                    {/* Visual Assets */}
                    <section className="bg-[#131b2d] border border-white/5 rounded-2xl p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-white">Visual Assets</h3>
                            <span className="bg-blue-600/10 text-blue-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Required</span>
                        </div>

                        <div className="grid grid-cols-4 gap-4">
                            <div className="col-span-2 aspect-[4/3] bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-white/[0.08] hover:border-blue-500/50 transition-all group">
                                <div className="p-4 bg-white/5 rounded-full group-hover:bg-blue-600/10 transition-colors">
                                    <Camera className="text-slate-500 group-hover:text-blue-400" size={32} />
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold text-white">Upload Primary Image</p>
                                    <p className="text-[10px] text-slate-500 mt-1">High-res JPG or PNG (Max 5MB)</p>
                                </div>
                            </div>

                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-square bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center cursor-pointer hover:bg-white/[0.08] hover:border-blue-500/50 transition-all text-slate-600 hover:text-blue-400">
                                    <Plus size={24} />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Vehicle Details */}
                    <section className="bg-[#131b2d] border border-white/5 rounded-2xl p-8">
                        <h3 className="text-lg font-bold text-white mb-6">Vehicle Details</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Display Name</label>
                                <input type="text" placeholder="e.g. 2024 Porsche 911 Carrera" className="w-full bg-white/5 border-white/10 p-4 text-sm" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Brand</label>
                                <div className="relative">
                                    <select className="w-full bg-white/5 border-white/10 p-4 text-sm appearance-none cursor-pointer">
                                        <option>Porsche</option>
                                        <option>Tesla</option>
                                        <option>BMW</option>
                                        <option>Audi</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vehicle Type</label>
                                <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
                                    {['2 Wheeler', '4 Wheeler', 'EV'].map((type) => (
                                        <button key={type} className={cn(
                                            "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                                            type === '4 Wheeler' ? "bg-white/10 text-white shadow-sm" : "text-slate-500 hover:text-white"
                                        )}>
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Model Year</label>
                                <input type="text" placeholder="2024" className="w-full bg-white/5 border-white/10 p-4 text-sm" />
                            </div>
                        </div>
                    </section>

                    {/* Marketing Copy */}
                    <section className="bg-[#131b2d] border border-white/5 rounded-2xl p-8">
                        <h3 className="text-lg font-bold text-white mb-6">Vehicle Description & Editorial</h3>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Marketing Copy</label>
                            <textarea
                                rows={6}
                                placeholder="Describe the driving experience, unique performance specs, and condition..."
                                className="w-full bg-white/5 border-white/10 p-4 text-sm resize-none"
                            ></textarea>
                        </div>
                    </section>
                </div>

                {/* Sidebar Controls */}
                <div className="space-y-8">
                    {/* Pricing & Logistics */}
                    <section className="bg-[#131b2d] border border-white/5 rounded-2xl p-8">
                        <h3 className="text-lg font-bold text-white mb-6">Pricing & Logistics</h3>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Daily Rental Rate</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                                    <input type="text" placeholder="450" className="w-full bg-white/5 border-white/10 py-4 pl-8 pr-4 text-sm font-bold" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Security Deposit</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                                    <input type="text" placeholder="2500" className="w-full bg-white/5 border-white/10 py-4 pl-8 pr-4 text-sm font-bold" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <span className="text-sm font-bold text-white">Mandatory Insurance</span>
                                <button className="w-12 h-6 bg-blue-600 rounded-full relative p-1 transition-all">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Configuration */}
                    <section className="bg-[#131b2d] border border-white/5 rounded-2xl p-8">
                        <h3 className="text-lg font-bold text-white mb-6">Configuration</h3>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Transmission</label>
                                <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
                                    {['Automatic', 'Manual'].map((mode) => (
                                        <button key={mode} className={cn(
                                            "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
                                            mode === 'Automatic' ? "bg-white/10 text-white shadow-sm" : "text-slate-500 hover:text-white"
                                        )}>
                                            {mode}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Seating Capacity</label>
                                <div className="relative">
                                    <select className="w-full bg-white/5 border-white/10 p-4 text-sm appearance-none cursor-pointer">
                                        <option>2 Seater</option>
                                        <option>4 Seater</option>
                                        <option>5 Seater</option>
                                        <option>7 Seater</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Premium Features</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Sunroof', 'Autopilot', 'Heated Seats', 'AWD'].map((feature) => (
                                        <button key={feature} className={cn(
                                            "px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all",
                                            ['Sunroof', 'Autopilot'].includes(feature)
                                                ? "bg-blue-600/20 text-blue-400 border border-blue-500/20"
                                                : "bg-white/5 text-slate-500 border border-white/5 hover:border-white/20"
                                        )}>
                                            {feature}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            <div className="fixed bottom-0 left-64 right-0 bg-[#0a0e1a]/80 backdrop-blur-md border-t border-white/10 p-4 flex justify-between items-center z-20">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Draft Status: Unsaved</span>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-2 text-sm font-bold text-slate-300 hover:text-white transition-colors">
                        Save Draft
                    </button>
                    <button className="px-10 py-2.5 bg-[#0f467e] hover:bg-[#1559a0] text-white text-sm font-bold rounded-xl transition-all">
                        Publish Vehicle
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddVehicle;
