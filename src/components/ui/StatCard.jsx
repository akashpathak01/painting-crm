import React from "react";
import { cn } from "../../utils/utils";
import { Card } from "./Card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

const StatCard = ({ title, value, trend, trendValue, icon: Icon, gradientClass, animateDelay = 0 }) => {
  const isPositive = trend === "up";

  return (
    <Card 
      className={cn("relative overflow-hidden group")}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: animateDelay, duration: 0.5 }}
    >
      <div className={cn("absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-125 duration-700", gradientClass)} />
      
      <div className="p-6 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("p-3 rounded-2xl", gradientClass + " text-white shadow-lg")}>
            <Icon size={24} />
          </div>
          <div className={cn(
            "flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold",
            isPositive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
          )}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {trendValue}%
          </div>
        </div>
        
        <div>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{title}</p>
          <div className="flex items-end gap-2 mt-1">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h2>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
