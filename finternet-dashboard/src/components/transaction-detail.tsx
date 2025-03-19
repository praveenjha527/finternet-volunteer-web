"use client";

import { motion } from "motion/react";
import { X, CheckCircle, CreditCard, Users } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { TransactionV2 } from "@/lib/types";

interface TransactionDetailProps {
  transaction: TransactionV2;
  onClose: () => void;
}

export function shortenAddress(address: string): string {
  return address?.slice(0, 10) + ".........." + address?.slice(-10);
}

export function convertWeiHexToEuros(weiHex: string, ethPriceUsd: number) {
  // Convert the hex string to a BigInt for safe arithmetic with large numbers.
  const weiValue = BigInt(weiHex);

  // Convert wei to ETH by dividing by 10^18 (there are 1e18 wei in 1 ETH)
  const ethValue = Number(weiValue) / 1e18;

  // Multiply the ETH value by the current USD price of ETH to get the USD value.
  return ethValue * ethPriceUsd;
}

export default function TransactionDetail({
  transaction,
  onClose,
}: TransactionDetailProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="z-50 fixed inset-0 flex justify-center items-center bg-black/50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        className="bg-white shadow-xl rounded-lg w-full max-w-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-gray-200 border-b">
          <h2 className="font-semibold text-gray-900 text-lg">
            Transaction Details
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-6 p-6">
          <div className="space-y-4">
            <div className="flex sm:flex-row flex-col justify-between sm:items-center pb-4 border-gray-100 border-b">
              <div className="text-gray-500 text-sm">Transaction Hash</div>
              <div className="font-mono text-gray-900 text-sm break-all">
                {transaction.hash}
              </div>
            </div>

            <div className="flex sm:flex-row flex-col justify-between sm:items-center pb-4 border-gray-100 border-b">
              <div className="text-gray-500 text-sm">Timestamp</div>
              <div className="text-gray-900 text-sm">
                {transaction.timestamp.toLocaleString()} (
                {formatDistanceToNow(transaction.timestamp, {
                  addSuffix: true,
                })}
                )
              </div>
            </div>

            <div className="gap-4 grid grid-cols-1 md:grid-cols-2 pb-4 border-gray-100 border-b">
              <div>
                <div className="mb-2 text-gray-500 text-sm">From</div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center">
                    <div className="bg-blue-500 mr-2 rounded-full w-2 h-2"></div>
                    <div className="font-medium text-gray-900">
                      {shortenAddress(transaction.from)}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-gray-500 text-sm">To</div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center">
                    <div className="bg-green-500 mr-2 rounded-full w-2 h-2"></div>
                    <div className="font-medium text-gray-900">
                      {shortenAddress(transaction.to)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="gap-4 grid grid-cols-1 md:grid-cols-3 pb-4 border-gray-100 border-b">
              <div>
                <div className="mb-1 text-gray-500 text-sm">Amount</div>
                <div className="font-bold text-gray-900 text-xl">
                  {convertWeiHexToEuros(transaction.value, 1737.04).toFixed(2)}{" "}
                  {transaction.senderCurrency}
                  {transaction.senderCurrency !==
                    transaction.receiverCurrency && (
                    <div className="mt-1 font-normal text-gray-500 text-sm">
                      Converted to: {transaction.receiverCurrency}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-1 text-gray-500 text-sm">Type</div>
                {transaction.type === "payment" ? (
                  <div className="flex items-center">
                    <CreditCard className="mr-1 w-4 h-4 text-purple-600" />
                    <span className="font-medium text-purple-600">Payment</span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Users className="mr-1 w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-600">Payroll</span>
                  </div>
                )}
              </div>

              <div>
                <div className="mb-1 text-gray-500 text-sm">Status</div>
                <div className="flex items-center">
                  <CheckCircle className="mr-1 w-4 h-4 text-green-600" />
                  <span className="font-medium text-green-600">Confirmed</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                {transaction.isInterchart ? (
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

              <div className="text-gray-500 text-sm">
                Block Height:{" "}
                <span className="font-medium text-gray-900">
                  #{Math.floor(Math.random() * 10000) + 1000000}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end bg-gray-50 p-4 border-gray-200 border-t">
          <Button variant="outline" className="mr-2" onClick={onClose}>
            Close
          </Button>
          <Button>View on Explorer</Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
