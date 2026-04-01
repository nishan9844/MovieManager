import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const StatCard = ({ title, value, trend, trendValue, icon: Icon, iconBg, subValue }) => {
    const isPositive = trend === 'up';

    return (
        <div className="bg-[#131b2d] border border-white/5 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl", iconBg)}>
                    <Icon size={24} className="text-white" />
                </div>
                <div className={cn(
                    "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold",
                    isPositive ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                )}>
                    {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {trendValue}
                </div>
            </div>

            <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
                <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
                {subValue && (
                    <div className="flex flex-col gap-2">
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600 rounded-full" style={{ width: '70%' }}></div>
                        </div>
                        <p className="text-[11px] text-slate-500">{subValue}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatCard;
