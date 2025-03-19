import { ArrowUpRight, Clock, Database, Hash } from "lucide-react";

interface BlockStatsProps {
  latestBlockNumber: number;
  blockTime: string;
  transactionCount: number;
  tps: number;
}

export default function BlockStats({
  latestBlockNumber,
  blockTime,
  transactionCount,
  tps,
}: BlockStatsProps) {
  return (
    <div className="gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white shadow-md hover:shadow-lg p-6 border border-slate-200 rounded-xl transition-all">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-medium text-slate-500 text-sm uppercase tracking-wider">
              Latest Block
            </p>
            <h3 className="mt-2 font-bold text-blue-600 text-3xl">
              #{latestBlockNumber}
            </h3>
          </div>
          <div className="bg-blue-50 p-2 rounded-lg">
            <Hash className="w-5 h-5 text-blue-600" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-slate-500 text-sm">
          <ArrowUpRight className="mr-1 w-4 h-4 text-green-500" />
          <span>New block every 2s</span>
        </div>
      </div>

      <div className="bg-white shadow-md hover:shadow-lg p-6 border border-slate-200 rounded-xl transition-all">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-medium text-slate-500 text-sm uppercase tracking-wider">
              Time
            </p>
            <h3 className="mt-2 font-bold text-3xl">{blockTime}</h3>
          </div>
          <div className="bg-purple-50 p-2 rounded-lg">
            <Clock className="w-5 h-5 text-purple-600" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-slate-500 text-sm">
          <ArrowUpRight className="mr-1 w-4 h-4 text-green-500" />
          <span>Fast confirmation time</span>
        </div>
      </div>

      <div className="bg-white shadow-md hover:shadow-lg p-6 border border-slate-200 rounded-xl transition-all">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-medium text-slate-500 text-sm uppercase tracking-wider">
              Transactions
            </p>
            <h3 className="mt-2 font-bold text-3xl">
              {transactionCount.toLocaleString()}
            </h3>
          </div>
          <div className="bg-green-50 p-2 rounded-lg">
            <Database className="w-5 h-5 text-green-600" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-slate-500 text-sm">
          <ArrowUpRight className="mr-1 w-4 h-4 text-green-500" />
          <span>In current block</span>
        </div>
      </div>

      <div className="bg-white shadow-md hover:shadow-lg p-6 border border-slate-200 rounded-xl transition-all">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-medium text-slate-500 text-sm uppercase tracking-wider">
              TPS
            </p>
            <h3 className="mt-2 font-bold text-green-600 text-3xl">
              {tps.toLocaleString()}
            </h3>
          </div>
          <div className="bg-green-50 p-2 rounded-lg">
            <ArrowUpRight className="w-5 h-5 text-green-600" />
          </div>
        </div>
        <div className="flex items-center mt-4 text-slate-500 text-sm">
          <ArrowUpRight className="mr-1 w-4 h-4 text-green-500" />
          <span>Transactions per second</span>
        </div>
      </div>
    </div>
  );
}
