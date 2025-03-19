"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Zap, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PerformanceMetricsProps {
  stats: {
    tps: number;
    totalTransactions: number;
  };
}

export default function PerformanceMetrics({ stats }: PerformanceMetricsProps) {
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

  const dailyVolume = (): number => {
    const totalSecondsInDay = 86400;
    const now = new Date();

    const startOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    const secondsPassed = (now.getTime() - startOfDay.getTime()) / 1000;

    return stats.totalTransactions * (totalSecondsInDay / secondsPassed);
  };

  return (
    <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
      <Card className="bg-white border-gray-200">
        <CardContent className="flex items-center p-4">
          <div className="bg-blue-100 mr-4 p-3 rounded-lg">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <div className="text-gray-500 text-sm">Current TPS</div>
            <div className="flex items-center">
              <motion.div
                key={stats.tps}
                initial={{ opacity: 0, y: tpsChange === "increase" ? 20 : -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-bold text-gray-900 text-2xl"
              >
                {stats.tps.toLocaleString()}
              </motion.div>
              {tpsChange && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`ml-2 ${
                    tpsChange === "increase" ? "text-green-600" : "text-red-600"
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
        </CardContent>
      </Card>

      <Card className="bg-white border-gray-200">
        <CardContent className="flex items-center p-4">
          <div className="bg-indigo-100 mr-4 p-3 rounded-lg">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <div className="text-gray-500 text-sm">Daily Volume</div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bold text-gray-900 text-2xl"
            >
              {dailyVolume()}M
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
