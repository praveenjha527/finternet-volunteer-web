"use client";

import { memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, CreditCard, Users } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { TransactionV2 } from "@/lib/types";
import { convertWeiHexToEuros } from "./transaction-detail";

interface TransactionListProps {
  transactions: TransactionV2[];
  onTransactionClick?: (transaction: TransactionV2) => void;
}

function shortenAddress(address: string): string {
  return address?.slice(0, 4) + "...." + address?.slice(-4);
}

function TransactionList({
  transactions,
  onTransactionClick,
}: TransactionListProps) {
  return (
    <div className="overflow-hidden">
      <div className="max-h-[600px] overflow-y-auto">
        <AnimatePresence initial={false}>
          {transactions.map((tx, index) => (
            <motion.div
              key={tx.hash}
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                duration: 0.3,
                delay: index < 5 ? index * 0.05 : 0, // Stagger only first 5 items
              }}
              className="border-gray-100 last:border-0 border-b"
            >
              <div
                className="hover:bg-gray-50 p-4 transition-colors cursor-pointer"
                onClick={() => onTransactionClick && onTransactionClick(tx)}
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="font-mono font-medium text-gray-500 text-sm">
                      {tx.hash.substring(0, 5)}...
                      {tx.hash.substring(tx.hash.length - 8)}
                    </div>
                  </div>
                  <div className="text-gray-500 text-xs">
                    {formatDistanceToNow(tx.timestamp, { addSuffix: true })}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <div className="bg-blue-500 mr-2 rounded-full w-2 h-2"></div>
                      <div className="text-gray-900 text-sm">
                        {shortenAddress(tx.from)}
                      </div>
                    </div>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                    <div className="flex items-center">
                      <div className="bg-green-500 mr-2 rounded-full w-2 h-2"></div>
                      <div className="text-gray-900 text-sm">
                        {shortenAddress(tx.to)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="font-medium text-gray-900">
                      {convertWeiHexToEuros(tx.value, 1737.04).toFixed(2)}
                      {tx.senderCurrency}
                      {tx.senderCurrency !== tx.receiverCurrency && (
                        <span className="ml-1 text-gray-500 text-xs">
                          → {tx.receiverCurrency}
                        </span>
                      )}
                    </div>
                    {tx.type === "payment" ? (
                      <div className="flex items-center">
                        <CreditCard className="mr-1 w-3 h-3 text-purple-600" />
                        <span className="font-medium text-purple-600 text-xs">
                          Payment
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <Users className="mr-1 w-3 h-3 text-purple-600" />
                        <span className="font-medium text-purple-600 text-xs">
                          Payroll
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <div>
                    {tx.isInterchart ? (
                      <Badge
                        variant="outline"
                        className="bg-indigo-50 border-indigo-100 text-indigo-700"
                      >
                        Intershard
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="bg-green-50 border-green-100 text-green-700"
                      >
                        Internal
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center text-green-600">
                    <CheckCircle className="mr-1 w-3 h-3" />
                    <span className="font-medium text-xs">Confirmed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {transactions.length === 0 && (
          <div className="p-8 text-gray-500 text-center">
            No transactions found
          </div>
        )}
      </div>
    </div>
  );
}

// Memoize the component to prevent unnecessary re-renders
export default memo(TransactionList);
