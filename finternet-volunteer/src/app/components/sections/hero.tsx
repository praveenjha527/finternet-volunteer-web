"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { avenir, ivyPresto } from "@/app/fonts/fonts";
import { MdArrowOutward } from "react-icons/md";

export function Hero() {
  const router = useRouter();
  const onBecomeAVolunteerClickhandler = () => {
    router.push("/volunteer-pledge");
  };

  return (
    <main className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 w-full">
      <div className="mx-auto max-w-4xl text-center">
        <h2
          className={`${ivyPresto.className} mb-4 sm:mb-6 lg:mb-8 px-2 sm:px-0 font-bold text-4xl  lg:text-6xl  leading-tight`}
        >
          Join the <span className="text-[#76A5F4]">Finternet Movement</span>
        </h2>

        <div
          className={`${avenir.className} space-y-3 sm:space-y-4 lg:space-y-6 mx-auto mb-6 sm:mb-8 lg:mb-12 max-w-sm sm:max-w-xl lg:max-w-2xl`}
        >
          <p className="px-4 sm:px-2 lg:px-0 text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed">
            <div className="font-semibold text-foreground">
              The Finternet is a collective effort and we&apos;re just getting
              started.
            </div>
            <div className="px-4 sm:px-2 lg:px-0 text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed">
              Explore, contribute or collaborate as we build trusted digital
              infrastructure for the world.
            </div>
          </p>
          <p className="px-4 sm:px-2 lg:px-0 text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed">
            Affirm your shared commitment to Finternet&apos;s core values.
          </p>
        </div>

        <div className="px-4 sm:px-0">
          <Button
            size="lg"
            className="bg-[#76A5F4] hover:bg-[#84aff8] active:bg-blue-500 shadow-lg hover:shadow-xl active:shadow-md mx-auto px-6 sm:px-8 py-3 sm:py-4 lg:py-6 rounded-full w-full sm:w-auto lg:max-w-none max-w-xs sm:max-w-sm min-h-[48px] sm:min-h-[56px] font-medium text-white text-sm sm:text-base transition-all duration-200 touch-manipulation"
            onClick={onBecomeAVolunteerClickhandler}
          >
            <span className={`${avenir.className} hidden sm:inline`}>
              BECOME A FINTERNET VOLUNTEER
            </span>
            <span className="sm:hidden">BECOME A VOLUNTEER</span>
            <MdArrowOutward className="ml-2 w-6 sm:w-6 h-6 sm:h-6" />
          </Button>
        </div>
      </div>
    </main>
  );
}
