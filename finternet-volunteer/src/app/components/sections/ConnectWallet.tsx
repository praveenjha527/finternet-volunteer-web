"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Stepper } from "../common/stepper";
import { avenir, ivyPresto } from "@/app/fonts/fonts";

const walletOptions = [
  { name: "WalletConnect", badge: "QR CODE" },
  { name: "Binance Wallet", badge: null },
  { name: "Bitget Wallet", badge: null },
  { name: "OKX Wallet", badge: null },
  { name: "All Wallets", badge: "440+" },
];

export function ConnectWallet() {
  const [, setSelectedWallet] = useState<string | null>(null);
  const router = useRouter();

  const handleWalletSelect = (walletName: string) => {
    setSelectedWallet(walletName);
    console.log(`[v0] Connecting to ${walletName}`);

    setTimeout(() => {
      router.push("/mint-badge");
    }, 1000); // Simulate connection delay
  };

  return (
    <div>
      <div className="pt-8 pb-12">
        <div className="mx-auto px-4 max-w-md">
          <Stepper
            steps={["Agreement", "Connect Wallet", "Badge"]}
            currentStep={2}
          />
        </div>
      </div>

      {/* Modal */}
      <div className="flex justify-center items-center px-4">
        <div className="relative bg-white/90 shadow-xl backdrop-blur-sm mx-auto border border-white/20 rounded-2xl w-full max-w-md">
          {/* Close Button */}
          <Link href="/volunteer-agreement-complete">
            <Button
              variant="ghost"
              size="sm"
              className="top-4 right-4 absolute hover:bg-gray-100 p-0 w-8 h-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </Link>

          {/* Modal Content */}
          <div className="bg-[#DEEAFF] p-8 pt-12">
            <h2
              className={`${ivyPresto.className}mb-4 font-bold text-gray-900 text-2xl md:text-3xl text-center`}
            >
              Connect Wallet
            </h2>
            <p
              className={` ${avenir.className} mb-8 text-gray-600 text-sm md:text-base text-center`}
            >
              Let&apos;s link your wallet to receive your volunteer badge
            </p>

            {/* Wallet Options */}
            <div className="space-y-3 mb-8">
              {walletOptions.map((wallet) => (
                <button
                  key={wallet.name}
                  onClick={() => handleWalletSelect(wallet.name)}
                  className="group flex justify-between items-center bg-gray-100 hover:bg-gray-200 p-4 rounded-lg w-full transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 bg-gray-300 rounded-lg w-8 h-8"></div>
                    <span className="font-medium text-gray-900 text-left">
                      {wallet.name}
                    </span>
                  </div>
                  {wallet.badge && (
                    <span className="bg-blue-500 px-2 py-1 rounded-md font-medium text-white text-xs">
                      {wallet.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="text-center">
              <span className="text-gray-600 text-sm">
                Haven&apos;t got a wallet?{" "}
              </span>
              <Link
                href="#"
                className="font-medium text-gray-900 hover:text-gray-700 text-sm underline"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
