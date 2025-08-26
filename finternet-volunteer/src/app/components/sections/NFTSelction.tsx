"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { MdArrowOutward } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils"; // optional, remove if you don't use cn()

// tune once and it stays consistent everywhere
const CARD_H_MOBILE = "h-[460px]";
const CARD_H_DESKTOP = "md:h-[540px]";
const CARD_H = `${CARD_H_MOBILE} ${CARD_H_DESKTOP}`;

export function NftSelection() {
  const router = useRouter();
  const handleMint = (type: "volunteer" | "contributor") => {
    router.push("/nft-success");
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-50 to-slate-200 w-full min-h-[90vh] overflow-hidden">
      {/* soft blobs */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 pointer-events-none"
      >
        <div className="-top-24 -left-24 absolute bg-blue-300 blur-3xl rounded-full w-72 h-72" />
        <div className="right-20 bottom-0 absolute bg-indigo-300 blur-2xl rounded-full w-56 h-56" />
      </div>

      <div className="relative gap-10 grid grid-cols-1 md:grid-cols-2 mx-auto px-6 py-16 max-w-6xl">
        {/* ================= BLURRED LAYER ================= */}
        <div className="top-0 z-0 absolute inset-x-0 gap-10 grid grid-cols-1 md:grid-cols-2 mx-auto px-6 py-16 w-full max-w-6xl pointer-events-none">
          <CardPreview
            title="Finternet Volunteer Badge"
            subtitle="Official volunteer contributor badge"
            src="/NFT1.png"
            className={CARD_H}
          />
          <CardPreview
            title="Skilled Contributor"
            subtitle="Advanced contributor recognition badge"
            src="/NFT2.png"
            className={CARD_H}
          />
        </div>

        {/* --- layout placeholders to preserve page height (match card height) --- */}
        <div className={cn("invisible select-none", CARD_H)} />
        <div className={cn("invisible select-none", CARD_H)} />

        {/* ================= BUTTON OVERLAY (CRISP) ================= */}
        <div className="top-0 z-10 absolute inset-x-0 gap-10 grid grid-cols-1 md:grid-cols-2 mx-auto px-6 py-16 w-full max-w-6xl pointer-events-none">
          <OverlayButtons
            className={CARD_H}
            onClick={() => handleMint("volunteer")}
          />
          <OverlayButtons
            className={CARD_H}
            onClick={() => handleMint("contributor")}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

function CardPreview({
  src,
  title,
  subtitle,
  className,
}: {
  src: string;
  title: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-start items-center w-full",
        className
      )}
    >
      {/* the whole card is blurred */}
      <div className="blur-[6px] filter">
        <div className="bg-white/60 shadow-[0_1px_0_#fff_inset,0_20px_60px_-20px_rgba(0,0,0,.2)] p-5 border border-slate-200 rounded-[22px]">
          {/* image area with fixed aspect & containment to keep heights equal */}
          <div className="mx-auto rounded-2xl w-full max-w-[340px] aspect-square overflow-hidden">
            <Image
              src={src}
              alt={title}
              width={600}
              height={600}
              className="w-full h-full object-contain"
              priority
            />
          </div>

          {/* text */}
          <div className="mt-5 text-center">
            <h3 className="font-semibold text-slate-900 text-lg">{title}</h3>
            <p className="text-slate-600 text-sm">{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverlayButtons({
  onClick,
  className,
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center w-full", className)}>
      {/* spacer matches card height so the button sits right below the card */}
      <div className="grow" />
      <div className="mt-6 pointer-events-auto">
        <Button
          onClick={onClick}
          className="shadow-lg hover:shadow-xl px-7 py-4 rounded-full text-base transition-all"
          style={{ backgroundColor: "#76A5F4" }}
        >
          MINT <MdArrowOutward className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
