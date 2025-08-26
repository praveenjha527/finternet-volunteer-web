"use client";

import { Button } from "@/components/ui/button";
import { Stepper } from "../common/stepper";
import { MdArrowOutward } from "react-icons/md";
import { useRouter } from "next/navigation";
import { avenir, ivyPresto } from "@/app/fonts/fonts";

export function VolunteerAgreementComplete() {
  const steps = ["Agreement", "Connect Wallet", "Badge"];
  const router = useRouter();

  const onConnectWalletClickHandler = () => {
    router.push("/connect-wallet");
  };

  return (
    <div>
      <div className="mb-12 pt-4">
        <Stepper steps={steps} currentStep={1} />
      </div>

      {/* Success Card */}
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="bg-[#DEEAFF] shadow-xl backdrop-blur-sm mx-4 p-8 sm:p-12 rounded-2xl w-full max-w-md text-center">
          <h1
            className={`${ivyPresto.className} mb-4 font-bold text-gray-900 text-3xl sm:text-3xl leading-tight`}
          >
            Volunteer Agreement has been signed!
          </h1>

          <p
            className={` ${avenir.className} mb-8 text-gray-600 text-sm sm:text-base`}
          >
            Let&apos;s link your wallet to receive your volunteer badge
          </p>

          <Button
            className="bg-[#76A5F4] hover:bg-[#5d8ee3] px-8 py-3 rounded-full w-full sm:w-auto font-medium text-white transition-colors"
            onClick={onConnectWalletClickHandler}
          >
            CONNECT WALLET
            <MdArrowOutward className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
