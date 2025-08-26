"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoIosArrowBack } from "react-icons/io";
import { avenir, ivyPresto } from "@/app/fonts/fonts";
import Image from "next/image";
import { MdArrowOutward } from "react-icons/md";

export function VolunteerPledge() {
  const [name, setName] = useState("");
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();
  const onSignVolunteerAgreementClickHandler = () => {
    router.push("/volunteer-agreement");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && agreed) {
      // Handle form submission
      console.log("Volunteer pledge submitted:", { name, agreed });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Back to Homepage Link */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <Link
          href="/page.tsx"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm transition-colors"
        >
          <IoIosArrowBack className="w-4 h-4" />
          RETURN TO HOMEPAGE
        </Link>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 pb-12">
        <div className="mx-auto max-w-7xl">
          {/* Mobile Layout */}
          <div className="lg:hidden">
            {/* 3D Icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Image
                  src="/VolunteerIcon.png"
                  alt="Volunteer icon"
                  width={60}
                  height={60}
                  className="w-100 h-100"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h1
                className={` ${ivyPresto.className} font-bold text-gray-900 text-3xl md:text-4xl leading-tight`}
              >
                Finternet Volunteer Pledge
              </h1>

              <form
                onSubmit={handleSubmit}
                className={`${avenir.className} space-y-6`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`${avenir.className} mt-3 font-medium text-gray-900 text-lg`}
                  >
                    I,
                  </span>
                  <Input
                    type="text"
                    placeholder="Enter Name Here"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-blue-50 border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-1/3"
                  />
                </div>

                <p
                  className={`${ivyPresto.className} space-y-6 text-gray-700 text-sm leading-relaxedspace-y-4  sm:text-base leading-relaxedtext-gray-700 text-base leading-relaxed`}
                >
                  pledge to uphold the values and spirit of the Finternet
                  community.
                </p>

                <div
                  className={`${ivyPresto.className} space-y-6 leading-relaxedspace-y-4 text-gray-700 text-sm sm:text-base leading-relaxed`}
                >
                  <p>
                    I believe in a world where digital infrastructure works for
                    everyone. I will help create systems that are open,
                    inclusive and centered around the needs of users. I will
                    treat all those I engage with, across backgrounds and
                    perspectives, with respect and empathy.
                  </p>

                  <p>
                    I will champion simplicity and thoughtful design. I
                    recognize that minimalism is not just a technical choice but
                    a value that makes systems more accessible, resilient and
                    equitable. I support innovation that is driven by the
                    private sector but in the interest of public good.
                  </p>

                  <p>
                    I will help advance infrastructure that is interoperable,
                    privacy-preserving, and trustworthy by design. I will
                    contribute with humility, act with integrity and prioritize
                    collaboration over individual credit.
                  </p>

                  <p>
                    I understand that being part of this community means more
                    than contributing code or ideas. It means holding myself to
                    high standards of conduct. I will foster inclusion, reject
                    harmful behavior and be accountable to the people and
                    principles we serve.
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="pledge"
                    checked={agreed}
                    onCheckedChange={(checked) => setAgreed(checked as boolean)}
                    className="data-[state=checked]:bg-blue-400 data-[state=checked]:border-blue-400 data-[state=checked]:text-white"
                  />
                  <label
                    htmlFor="pledge"
                    className="font-medium text-gray-900 text-base"
                  >
                    I pledge.
                  </label>
                </div>

                <Button
                  type="submit"
                  disabled={!name || !agreed}
                  className={` ${ivyPresto.className} bg-blue-400 hover:bg-blue-400 disabled:opacity-50 px-6 py-3 rounded-full font-medium text-white transition-colors disabled:cursor-not-allowed`}
                  onClick={onSignVolunteerAgreementClickHandler}
                >
                  SIGN VOLUNTEER AGREEMENT
                  <MdArrowOutward className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:block">
            <div className="items-start gap-16 grid grid-cols-2">
              {/* Left Column - Content */}
              <div className="space-y-8">
                <h1
                  className={`${ivyPresto.className} font-bold text-gray-900 text-4xl xl:text-5xl leading-tight`}
                >
                  Finternet Volunteer Pledge
                </h1>

                <form
                  onSubmit={handleSubmit}
                  className={`${avenir.className} space-y-8`}
                >
                  <div className="flex items-center gap-4">
                    <span className="mt-3 font-medium text-gray-900 text-sm">
                      I,
                    </span>
                    <Input
                      type="text"
                      placeholder="Enter Name Here"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-blue-50 py-3 border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-1/3 text-lg"
                    />
                  </div>

                  <p
                    className={`${ivyPresto.className} space-y-6 text-gray-700 text-sm leading-relaxedtext-gray-700 leading-relaxed`}
                  >
                    pledge to uphold the values and spirit of the Finternet
                    community.
                  </p>

                  <div
                    className={`${ivyPresto.className} space-y-6 text-gray-700 text-sm leading-relaxed`}
                  >
                    <p>
                      I believe in a world where digital infrastructure works
                      for everyone. I will help create systems that are open,
                      inclusive and centered around the needs of users. I will
                      treat all those I engage with, across backgrounds and
                      perspectives, with respect and empathy.
                    </p>

                    <p>
                      I will champion simplicity and thoughtful design. I
                      recognize that minimalism is not just a technical choice
                      but a value that makes systems more accessible, resilient
                      and equitable. I support innovation that is driven by the
                      private sector but in the interest of public good.
                    </p>

                    <p>
                      I will help advance infrastructure that is interoperable,
                      privacy-preserving, and trustworthy by design. I will
                      contribute with humility, act with integrity and
                      prioritize collaboration over individual credit.
                    </p>

                    <p>
                      I understand that being part of this community means more
                      than contributing code or ideas. It means holding myself
                      to high standards of conduct. I will foster inclusion,
                      reject harmful behavior and be accountable to the people
                      and principles we serve.
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <Checkbox
                      id="pledge-desktop"
                      checked={agreed}
                      onCheckedChange={(checked) =>
                        setAgreed(checked as boolean)
                      }
                      className="data-[state=checked]:bg-blue-400 data-[state=checked]:border-blue-400 data-[state=checked]:text-white"
                    />
                    <label
                      htmlFor="pledge-desktop"
                      className={` ${avenir.className} font-medium text-gray-900 text-sm`}
                    >
                      I pledge.
                    </label>
                  </div>

                  <Button
                    type="submit"
                    disabled={!name || !agreed}
                    className={`${ivyPresto.className} bg-blue-400 hover:bg-blue-400 active:bg-blue-500 disabled:opacity-50 px-8 py-4 rounded-full font-medium text-white transition-colors disabled:cursor-not-allowed`}
                    onClick={onSignVolunteerAgreementClickHandler}
                  >
                    SIGN VOLUNTEER AGREEMENT
                    <MdArrowOutward className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </div>

              {/* Right Column - 3D Icon */}
              <div className="flex justify-center items-start pt-16">
                <div className="relative">
                  <Image
                    src="/VolunteerIcon.png"
                    alt="Volunteer icon"
                    width={412}
                    height={472}
                    className="w-150 h-150"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
