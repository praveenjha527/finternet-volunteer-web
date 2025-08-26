"use client";

import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Link from "next/link";
import { Stepper } from "../common/stepper";
import { ivyPresto } from "@/app/fonts/fonts";
import { MdArrowOutward } from "react-icons/md";
import { useRouter } from "next/navigation";

export function MintBadge() {
  const router = useRouter();
  const onMintYourFinternetVolunteerNFTBadgeClickHandler = () => {
    router.push("/select-nft");
  };
  return (
    <div>
      {/* Stepper */}
      <div className="z-10 relative pt-8 pb-4">
        <div className="mx-auto px-4 max-w-md">
          <Stepper
            steps={["Agreement", "Connect Wallet", "Mint Badge"]}
            currentStep={3}
          />
        </div>
      </div>

      {/* Success Modal */}
      <div className="z-10 relative flex justify-center items-center px-4 min-h-[calc(100vh-120px)]">
        <div className="relative bg-[#DEEAFF] shadow-2xl backdrop-blur-sm p-8 border border-white/20 rounded-2xl w-full max-w-md">
          {/* Close button */}
          <Link
            href="/"
            className="top-4 right-4 absolute text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </Link>

          <div className="text-center">
            <h2
              className={`${ivyPresto.className} mb-4 font-bold text-gray-900 text-2xl md:text-3xl`}
            >
              Wallet successfully connected!
            </h2>

            <div className="mb-6">
              <p className="mb-2 text-gray-600 text-sm">Your Wallet Address</p>
              <p className="font-mono text-blue-600 text-sm break-all">
                1JAd7XCBxGu3GpJG5D5jpmJhiygtLOYXZc
              </p>
              <p className="mt-2 text-gray-600 text-sm">has been connected.</p>
            </div>

            <Link href="/select-nft">
              <Button
                className="bg-[#76A5F4] hover:bg-[#5d8ee3] px-6 py-3 rounded-full w-full font-medium text-white transition-colors"
                onClick={onMintYourFinternetVolunteerNFTBadgeClickHandler}
              >
                MINT YOUR FINTERNET VOLUNTEER NFT BADGE{" "}
                <MdArrowOutward className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
