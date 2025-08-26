"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { avenir } from "@/app/fonts/fonts";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { MdArrowOutward } from "react-icons/md";

type AgreementSectionProps = {
  className?: string;
  onAgree?: (data: {
    agreementDate?: Date;
    termStartDate?: Date;
    name: string;
    email: string;
    address: string;
    relevantFields: string;
    confirm: boolean;
  }) => void;
};

export function AgreementSection({
  className,
  onAgree,
}: AgreementSectionProps) {
  const [agreementDate, setAgreementDate] = useState<Date | undefined>();
  const [termStartDate, setTermStartDate] = useState<Date | undefined>();

  const [volunteerName, setVolunteerName] = useState("");
  const [volunteerEmail, setVolunteerEmail] = useState("");
  const [volunteerAddress, setVolunteerAddress] = useState("");
  const [relevantFields, setRelevantFields] = useState("");

  const [volunteerSignature, setVolunteerSignature] = useState("");
  const [agreementOpen, setAgreementOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);

  const router = useRouter();

  const isFormValid = Boolean(
    agreementDate &&
      termStartDate &&
      volunteerName.trim() &&
      volunteerEmail.trim() &&
      volunteerAddress.trim() &&
      volunteerSignature.trim()
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid) {
      // Could be replaced with a toast in future
      console.warn("Please fill all required details before proceeding.");
      return;
    }

    onAgree?.({
      agreementDate,
      termStartDate,
      name: volunteerName,
      email: volunteerEmail,
      address: volunteerAddress,
      relevantFields,
      confirm: true,
    });

    router.push("/volunteer-agreement-complete");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(`${avenir.className} `, className)}
    >
      {/* Input controls */}
      <section className="space-y-6">
        <div className="gap-6 grid grid-cols-1 md:grid-cols-2">
          {/* Agreement (Organisation) Date Picker */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-900">
              Agreement Date (Organisation)
            </label>
            <Popover open={agreementOpen} onOpenChange={setAgreementOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className={cn(
                    "justify-start bg-transparent font-normal text-left",
                    !agreementDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 w-4 h-4" />
                  {agreementDate ? (
                    format(agreementDate, "PPP")
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0 w-auto" align="start">
                <Calendar
                  mode="single"
                  selected={agreementDate}
                  onSelect={(d) => {
                    setAgreementDate(d);
                    setAgreementOpen(false);
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Term Start (Volunteer) Date Picker */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-900">
              Term Start Date (Volunteer)
            </label>
            <Popover open={termOpen} onOpenChange={setTermOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className={cn(
                    "justify-start bg-transparent font-normal text-left",
                    !termStartDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 w-4 h-4" />
                  {termStartDate ? (
                    format(termStartDate, "PPP")
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0 w-auto" align="start">
                <Calendar
                  mode="single"
                  selected={termStartDate}
                  onSelect={(d) => {
                    setTermStartDate(d);
                    setTermOpen(false);
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-900">Full Name</label>
            <Input
              value={volunteerName}
              onChange={(e) => setVolunteerName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-900">Email</label>
            <Input
              type="email"
              value={volunteerEmail}
              onChange={(e) => setVolunteerEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </div>

          {/* Address */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="font-semibold text-gray-900">Address</label>
            <Input
              value={volunteerAddress}
              onChange={(e) => setVolunteerAddress(e.target.value)}
              placeholder="Enter your address"
            />
          </div>

          {/* Relevant Fields */}
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="font-semibold text-gray-900">
              Relevant Fields
            </label>
            <Input
              value={relevantFields}
              onChange={(e) => setRelevantFields(e.target.value)}
              placeholder="e.g., Web3, Community, Events"
            />
          </div>
        </div>

        {/* Live preview blocks mirroring the Figma UI using controlled state */}
        <div className="gap-8 grid sm:grid-cols-2">
          {/* Organisation block */}
          <div className="space-y-2">
            <div className="font-semibold text-gray-900">
              For Finternet Labs (Organisation):
            </div>
            <div className="text-gray-700">Name: Abhishek Sankritik</div>
            <div className="text-gray-700">Title: Director - Programs</div>
            <div className="flex flex-col gap-3">
              <label className="font-semibold text-gray-900">Signature:</label>
              <Input
                value={volunteerSignature}
                onChange={(e) => setVolunteerSignature(e.target.value)}
                placeholder="Type your signature"
                className="bg-blue-50 border-blue-200 focus:border-blue-400 w-56"
              />
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-semibold text-gray-900">Date:</div>
              <div className="bg-blue-50 px-3 py-2 border border-blue-200 rounded-md w-44 text-gray-500 text-sm">
                {agreementDate
                  ? format(agreementDate, "MMM d, yyyy")
                  : "Select a Date above"}
              </div>
            </div>
          </div>

          {/* Volunteer block */}
          <div className="space-y-2">
            <div className="font-semibold text-gray-900">Volunteer:</div>
            <div className="flex flex-col gap-3">
              <div className="font-semibold text-gray-900">Full Name:</div>
              <div className="bg-blue-50 px-3 py-2 border border-blue-200 rounded-md w-56 text-gray-700 text-sm">
                {volunteerName || "Enter Name Here"}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-semibold text-gray-900">Signature:</div>
              <div className="bg-blue-50 px-3 py-4 border border-blue-200 rounded-md w-44 text-gray-500 text-sm">
                Sign Here
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-semibold text-gray-900">Date:</div>
              <div className="bg-blue-50 px-3 py-2 border border-blue-200 rounded-md w-44 text-gray-500 text-sm">
                {termStartDate
                  ? format(termStartDate, "MMM d, yyyy")
                  : "Select a Date above"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA button like Figma "YES, I AGREE" */}
      <div className="flex justify-center mt-2 pt-2">
        <Button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#76A5F4] hover:bg-[#5d8ee3] disabled:opacity-50 px-6 py-3 rounded-full text-white disabled:cursor-not-allowed"
          disabled={!isFormValid}
        >
          YES, I AGREE
          <MdArrowOutward className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}

export default AgreementSection;
