"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Activity, ArrowUpRight, Zap, Globe } from "lucide-react";

interface NetworkStatsProps {
  stats: {
    tps: number;
    totalTransactions: number;
    avgAmount: number;
    crossGeoPercent: number;
  };
}

export default function NetworkStats({ stats }: NetworkStatsProps) {
  const [prevTps, setPrevTps] = useState(stats.tps);
  const [tpsChange, setTpsChange] = useState<"increase" | "decrease" | null>(
    null
  );

  useEffect(() => {
    if (stats.tps > prevTps) {
      setTpsChange("increase");
    } else if (stats.tps < prevTps) {
      setTpsChange("decrease");
    }

    // Reset after animation
    const timeout = setTimeout(() => {
      setTpsChange(null);
      setPrevTps(stats.tps);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [stats.tps, prevTps]);

  return (
    <div className="gap-4 grid grid-cols-1 md:grid-cols-3">
      <div className="flex items-center bg-gradient-to-r from-blue-600 to-blue-700 p-4 rounded-xl">
        <div className="bg-white/20 mr-4 p-3 rounded-lg">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="font-medium text-white/80 text-sm">Current TPS</div>
          <div className="flex items-center">
            <motion.div
              key={stats.tps}
              initial={{ opacity: 0, y: tpsChange === "increase" ? 20 : -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bold text-white text-3xl"
            >
              {stats.tps.toLocaleString()}
            </motion.div>
            {tpsChange && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`ml-2 ${
                  tpsChange === "increase" ? "text-green-300" : "text-red-300"
                }`}
              >
                <ArrowUpRight
                  className={`h-5 w-5 ${
                    tpsChange === "decrease" ? "rotate-180" : ""
                  }`}
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center bg-gradient-to-r from-purple-600 to-purple-700 p-4 rounded-xl">
        <div className="bg-white/20 mr-4 p-3 rounded-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="font-medium text-white/80 text-sm">
            Total Transactions
          </div>
          <motion.div
            key={stats.totalTransactions}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-bold text-white text-3xl"
          >
            {stats.totalTransactions.toLocaleString()}
          </motion.div>
        </div>
      </div>

      <div className="flex items-center bg-gradient-to-r from-indigo-600 to-indigo-700 p-4 rounded-xl">
        <div className="bg-white/20 mr-4 p-3 rounded-lg">
          <Globe className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="font-medium text-white/80 text-sm">
            Cross-Geo Transactions
          </div>
          <motion.div
            key={stats.crossGeoPercent}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-bold text-white text-3xl"
          >
            {stats.crossGeoPercent}%
          </motion.div>
        </div>
      </div>
    </div>
  );
}
