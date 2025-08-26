"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose, // ⬅️ new
} from "@/components/ui/dialog";
import { MdArrowOutward } from "react-icons/md";
import { SiLinkedin, SiX } from "react-icons/si";
import { IoArrowDownCircleOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

export function NftSuccess() {
  const router = useRouter();
  const [walletOpen, setWalletOpen] = useState<
    null | "volunteer" | "soulbound"
  >(null);
  const onViewinWalletClickHandler = () => {
    router.push("/welcome-to-finternet");
  };
  return (
    <>
      <section className="mx-auto px-4 py-10 md:py-14 w-3/5">
        <div className="items-stretch gap-10 grid grid-cols-1 md:grid-cols-2">
          <NftCard
            img="/NFT1.png"
            title="Finternet Volunteer Badge"
            subtitle=""
            onViewInWallet={() => setWalletOpen("volunteer")}
          />
          <NftCard
            img="/NFT2.png"
            title="Soulbound Token"
            subtitle="(non-transferable, proof of pledge)"
            onViewInWallet={() => setWalletOpen("soulbound")}
          />
        </div>
      </section>

      {/* Wallet modal styled to spec */}
      <Dialog
        open={walletOpen !== null}
        onOpenChange={(open) => !open && setWalletOpen(null)}
      >
        <DialogContent
          className="p-8 sm:p-10 border-0 rounded-2xl w-[min(92vw,820px)] sm:max-w-2xl"
          style={{ backgroundColor: "#DEEAFF" }}
        >
          <DialogHeader className="text-center">
            {/* headline */}
            <h1
              className="mx-auto max-w-[28ch] font-normal text-[32px] sm:text-[40px] md:text-[48px] leading-[1.1]"
              style={{ fontFamily: "IvyPresto Headline, serif" }}
            >
              You have received
              <br />
              your Finternet
              <br />
              {walletOpen === "volunteer" ? "Volunteer NFTs" : "Soulbound NFTs"}
            </h1>
          </DialogHeader>

          <div>
            {/* share pill */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center shadow-sm px-6 py-3 border border-slate-400 rounded-full">
                <span className="mr-4 font-medium text-slate-900 text-sm">
                  SHARE
                </span>
                <button
                  aria-label="Share on LinkedIn"
                  className="place-items-center grid mr-3 border border-slate-300 rounded-full w-8 h-8"
                >
                  <SiLinkedin className="w-4 h-4" />
                </button>
                <button
                  aria-label="Share on X"
                  className="place-items-center grid border border-slate-300 rounded-full w-8 h-8"
                >
                  <SiX className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="flex justify-center mt-6">
              <Button
                className="bg-[#76A5F4] hover:bg-[#5d8ee3] shadow-md px-8 py-6 rounded-full font-medium text-[15px]"
                onClick={onViewinWalletClickHandler}
              >
                VIEW IN WALLET
                <MdArrowOutward className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* --------------------------------- Card --------------------------------- */

function NftCard({
  img,
  title,
  subtitle,
  onViewInWallet,
}: {
  img: string;
  title: string;
  subtitle?: string;
  onViewInWallet: () => void;
}) {
  return (
    <div className="flex flex-col w-full">
      {/* Card frame (stretches to equal height) */}
      <div className="flex flex-col gap-4 bg-white/90 shadow-[0_1px_0_#fff_inset,0_20px_60px_-30px_rgba(26,41,79,.25)] p-6 border border-[#DDE6FF] rounded-[18px] w-full max-w-[520px] h-full">
        <div className="flex justify-end">
          <div className="p-2 border rounded-full">
            <IoArrowDownCircleOutline className="w-6 h-6" />
          </div>
        </div>

        {/* image box — fixed square, contain to keep equality */}
        <div className="relative mx-auto rounded-[18px] w-full max-w-[420px] aspect-square overflow-hidden">
          <Image
            src={img}
            alt={title}
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-contain"
            priority
          />
        </div>

        {/* title + subtitle */}
        <div className="mt-4 text-center">
          <h3 className="font-semibold text-slate-900 md:text-[20px] text-lg">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-1 text-slate-500 text-sm italic">{subtitle}</p>
          ) : null}
        </div>

        {/* footer */}
        <div className="mt-auto">
          {/* share pill */}
          <div className="flex items-center gap-3 mt-5">
            <div className="flex items-center shadow-sm px-5 py-3 border border-slate-300/80 rounded-full w-full">
              <span className="mr-4 font-medium text-slate-900 text-sm tracking-wide">
                SHARE
              </span>
              <div className="flex gap-2 ml-auto">
                <button
                  aria-label="Share on LinkedIn"
                  className="place-items-center grid border border-slate-300 rounded-full w-8 h-8"
                >
                  <SiLinkedin className="w-4 h-4" />
                </button>
                <button
                  aria-label="Share on X"
                  className="place-items-center grid border border-slate-300 rounded-full w-8 h-8"
                >
                  <SiX className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5">
            <Button
              onClick={onViewInWallet}
              className="bg-[#76A5F4] hover:bg-[#5d8ee3] shadow-md px-6 py-6 rounded-full w-full font-medium text-[15px]"
            >
              VIEW IN WALLET
              <MdArrowOutward className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
