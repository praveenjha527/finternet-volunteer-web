"use client";

import { Button } from "@/components/ui/button";
import { MdArrowOutward } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";
import { PageLayout } from "../components/layout/page-layout";

export default function WelcomePage() {
  return (
    <main className="bg-white min-h-screen">
      {/* header */}
      <PageLayout>
        {/* content */}
        <section className="flex justify-center items-center px-4 py-20">
          <div className="bg-[#E6EFFF] shadow-sm px-8 py-12 rounded-xl w-full max-w-xl text-center">
            <h1
              className="mb-3 font-semibold text-3xl md:text-4xl"
              style={{ fontFamily: "IvyPresto Headline, serif" }}
            >
              Welcome to Finternet.
            </h1>
            <p className="mb-8 text-slate-700 text-base">
              You’re one of us now.
            </p>

            <Link href="/" className="inline-block">
              <Button
                variant="outline"
                className="bg-white hover:bg-slate-50 px-8 py-6 border-2 border-slate-900 rounded-full font-medium text-sm"
              >
                RETURN TO HOMEPAGE
                <MdArrowOutward className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </PageLayout>
    </main>
  );
}
