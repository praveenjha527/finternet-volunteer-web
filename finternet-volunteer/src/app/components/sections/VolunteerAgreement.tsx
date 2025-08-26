"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { IoIosArrowBack } from "react-icons/io";
import { avenir } from "@/app/fonts/fonts";
import AgreementSection from "./AgreementSection";

export function VolunteerAgreement() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [volunteerName, setVolunteerName] = useState("");
  const [relevantFields, setRelevantFields] = useState("");
  const [volunteerAddress, setVolunteerAddress] = useState("");
  const [volunteeremail, setVolunteerEmail] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate && volunteerName && volunteerAddress) {
      console.log("Agreement submitted:", {
        selectedDate,
        volunteerName,
        volunteerAddress,
      });
      router.push("/volunteer-agreement-complete");
    }
  };

  return (
    <div className={`${avenir.className}bg-[#DEEAFF4D] w-full min-h-screen`}>
      <div className="bg-[#DEEAFF4D]">
        {/* Back to Homepage Link */}
        <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <Link
            href="/page.tsx"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm transition-colors"
          >
            <IoIosArrowBack className="w-4 h-4" />
            RETURN TO HOMEPAGE
          </Link>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 justify-center items-center bg-[#DEEAFF4D] px-4 sm:px-6 lg:px-8 pb-12">
          <div className="mx-auto w-full md:max-w-4xl">
            <h1 className="mb-8 font-bold text-gray-900 text-3xl sm:text-4xl lg:text-5xl text-center">
              Finternet Volunteer Agreement
            </h1>

            <div className="space-y-8">
              {/* Agreement Form Section */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Date Selection */}
                <div className="flex sm:flex-row flex-col sm:items-center gap-4">
                  <span className="text-gray-900 text-base">
                    This Volunteer Agreement (the &quot;Agreement&quot;) is made
                    on
                  </span>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "justify-start bg-[#DEEAFF] hover:bg-[#DEEAFF] border-blue-200 focus:border-blue-400 w-full sm:w-64 font-normal text-left",
                          !selectedDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 w-4 h-4" />
                        {selectedDate
                          ? format(selectedDate, "MMMM d, yyyy")
                          : "Select a Date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="p-0 w-auto" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        fromYear={1900}
                        toYear={2100}
                        className="border rounded-md"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Between Section */}
                <div className="space-y-4">
                  <div className="font-medium text-gray-900 text-base">
                    Between:
                  </div>

                  <div className="space-y-2 pl-4">
                    <p className="text-gray-700 text-sm sm:text-base">
                      <span className="font-medium">Finternet Labs</span>{" "}
                      through{" "}
                      <span className="italic">
                        Networks for Humanity Foundation
                      </span>
                      , a charitable organization having its registered address
                      at 251 Little Falls Drive, City of Wilmington 19808,
                      County of New Castle, Delaware, USA, (the
                      &quot;Organisation&quot;),
                    </p>
                  </div>

                  <p className="mt-6 font-medium text-gray-900 text-base">
                    and
                  </p>

                  {/* Volunteer Information */}
                  <div className="space-y-4 pl-4">
                    <div className="flex sm:flex-row flex-col sm:items-center gap-4">
                      <Input
                        type="text"
                        placeholder="Enter Name"
                        value={volunteerName}
                        onChange={(e) => setVolunteerName(e.target.value)}
                        className="bg-[#DEEAFF] border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-80"
                      />
                      <span className="text-gray-700 text-sm sm:text-base">
                        an individual residing / Entity having its registered
                        address at
                      </span>
                    </div>

                    <div className="flex sm:flex-row flex-col sm:items-center gap-4">
                      <Input
                        type="text"
                        placeholder="Enter Your Address"
                        value={volunteerAddress}
                        onChange={(e) => setVolunteerAddress(e.target.value)}
                        className="bg-[#DEEAFF] border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-4/5"
                      />
                      <span className="text-gray-700 text-sm sm:text-base">
                        (the &quot;Volunteer&quot;).
                      </span>
                    </div>
                  </div>
                </div>
              </form>

              <div className="space-y-8 text-sm leading-relaxed">
                {/* Background Section */}
                <div>
                  <p className="mb-6 text-gray-700">
                    <span className="font-bold">Background:</span> The
                    Organisation is engaged in financial innovation and related
                    (&quot;Finternet&apos;s Mission&quot;). The Volunteer wishes
                    to contribute time and expertise pro bono to support
                    Finternet&apos;s Mission. The parties acknowledge that this
                    arrangement is not an employment relationship, but a
                    voluntary engagement.{" "}
                    <span className="font-bold">
                      In consideration of the mutual promises and benefits
                      herein, the parties agree as follows:
                    </span>
                  </p>
                </div>

                {/* 1. Party Identification and Definitions */}
                <section>
                  <div className="shadow-sm mb-6 border border-gray-200 rounded-xl overflow-hidden">
                    <table className="border-1 w-full text-[13px] sm:text-sm border-collapse">
                      <thead className="">
                        <tr>
                          <th className="px-4 py-3 w-44 sm:w-56 font-semibold text-gray-700 text-left">
                            Term
                          </th>
                          <th className="px-4 py-3 font-semibold text-gray-700 text-left">
                            Definition
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Agreement”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            This Volunteer Agreement together with all Annexes,
                            Riders, schedules and any documents expressly
                            incorporated by reference, as amended from time to
                            time in accordance with Section 17.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Annex” / “Annexes”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Any schedule or appendix labelled as an annex to
                            this Agreement, including but not limited to Annex A
                            (Permitted Use Cases), Annex B (Volunteer Expense
                            Reimbursement Form) and Annex C
                            (Jurisdiction-Specific Riders).
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Brand Assets”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The names, logos, trade marks, service marks, design
                            styles, colour palettes, domain names, slogans and
                            all associated goodwill owned or controlled by the
                            Organisation and used in connection with the
                            Finternet Mission.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Confidential Information”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            All non-public, proprietary or sensitive information
                            (in any form) relating to the Organisation, any
                            Finternet Project, or its stakeholders, disclosed to
                            or learnt by the Volunteer in connection with the
                            Services, including Personal Data and any
                            information marked or reasonably understood as
                            confidential, but excluding information falling
                            within the exclusions in Section 7.3.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Data Protection Laws”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            All applicable laws and regulations relating to the
                            processing, privacy and use of Personal Data,
                            including (as relevant) the UK GDPR, EU GDPR, Swiss
                            FADP, Singapore PDPA, and any other similar
                            legislation in any jurisdiction.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Deliverables”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Any report, memorandum, software code, slide deck,
                            design, data set, presentation, introduction pack,
                            written comment, or other tangible or intangible
                            output created or supplied by the Volunteer in the
                            course of the Services. Deliverables form part of
                            the broader category “Volunteer Works”.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Effective Date”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The date specified on the signature page as the date
                            on which this Agreement takes effect, or, if none is
                            specified, the date on which the second Party
                            executes this Agreement.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Finternet Mission”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The overarching charitable purpose of the
                            Organisation, namely to develop, steward and promote
                            open, interoperable, digital public-interest
                            financial infrastructure, tooling, standards and
                            thought leadership for the benefit of the public
                            worldwide.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Force Majeure Event”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Any circumstance beyond a Party’s reasonable
                            control, without that Party’s fault or negligence,
                            which prevents or materially delays performance,
                            including acts of God, natural disasters, epidemics
                            or pandemics, war, terrorism, civil unrest,
                            governmental action, labour disputes, or widespread
                            utility or technology failures, as further described
                            in Section 20.1.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Finternet Project”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Any programme, initiative, software build, event,
                            research exercise, policy advocacy effort or other
                            undertaking that is funded, sponsored, organised or
                            formally recognised by the Organisation in
                            furtherance of the Finternet Mission.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Indemnified Parties”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The Organisation, its affiliates, and each of their
                            respective directors, officers, trustees, employees,
                            contractors and authorised agents, as referenced in
                            Section 12.1.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Intellectual Property Rights”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            All intellectual and industrial property rights
                            worldwide, whether registered or unregistered,
                            including copyrights and related rights, database
                            rights, patents, utility models, trade marks,
                            service marks, domain names, trade secrets, design
                            rights, moral rights, rights in know-how and other
                            similar or equivalent rights.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Notice”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Any formal notice or communication given under
                            Section 18, satisfying the form and delivery
                            requirements set out therein.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Organisation”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Finternet Labs through Networks for Humanity and/or
                            Foundation for Interoperable Digital Economy,
                            together with any successor or permitted assignee.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Organisation Property”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            All tangible and intangible assets, equipment,
                            documents, data, software, credentials, facilities
                            and other property owned, leased, licensed or
                            otherwise controlled by the Organisation, including
                            Brand Assets and Confidential Information.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Parties” / “Party”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Collectively the Organisation and the Volunteer, or
                            each of them individually.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Personal Data”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Any information relating to an identified or
                            identifiable natural person as defined under the
                            relevant Data Protection Laws.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Policies”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Collectively, the Organisation’s Code of Conduct,
                            Safeguarding Policy, Data-Protection Policy,
                            Anti-Bribery &amp; Corruption Policy,
                            Conflicts-of-Interest Policy, Volunteer Handbook, IT
                            &amp; Communications Policy, and any other written
                            policy or guidance notified in writing to the
                            Volunteer from time to time.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Pre-existing Materials”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            Any works, materials or intellectual property owned
                            or validly licensed by the Volunteer prior to or
                            outside the scope of this Agreement, which the
                            Volunteer may supply or incorporate into the
                            Deliverables, and which are identified in accordance
                            with Section 6.4.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Programme”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            A collection of related Finternet Projects managed
                            under a common thematic, geographic or strategic
                            objective.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Services”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The voluntary services and tasks to be performed by
                            the Volunteer under this Agreement, as more fully
                            described in Section 3 and any written tasking
                            agreed by the Parties from time to time.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Term”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The period commencing on the Effective Date and
                            continuing until the Agreement is terminated in
                            accordance with Section 14.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Volunteer”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The individual named on the signature page who
                            provides the Services on a pro-bono basis pursuant
                            to this Agreement.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Volunteer Handbook”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            The compendium of practical guidance, procedures and
                            standards issued by the Organisation to all
                            volunteers, as amended from time to time and
                            constituting part of the Organisation’s Policies.
                          </td>
                        </tr>

                        <tr className="border-gray-200 border-t">
                          <td className="px-4 py-3 font-medium text-gray-900 align-top">
                            “Volunteer Works”
                          </td>
                          <td className="px-4 py-3 text-gray-700 leading-6">
                            All Deliverables and any other works, inventions,
                            developments, or materials (whether or not capable
                            of protection by Intellectual Property Rights)
                            created, authored or developed by the Volunteer,
                            alone or jointly, in the course of, or as a result
                            of, the Services.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 2. Nature of Relationship */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    2. Nature of Relationship (Pro Bono, Non-Employee)
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        2.1 Voluntary Engagement:
                      </span>{" "}
                      The Volunteer is participating pro bono (without
                      compensation) and is not an employee, agent, partner, or
                      contractor of the Organisation. Both Parties acknowledge
                      that no employment contract or partnership is created by
                      this Agreement. The Volunteer&apos;s services are donated
                      freely with no expectation of payment, future employment,
                      or other reward.
                    </p>
                    <p>
                      <span className="font-bold">
                        2.2 No Employment Benefits:
                      </span>{" "}
                      The Volunteer is not entitled to any salary, stipend, or
                      benefits. This includes wages, holiday pay, health or life
                      insurance, pension, workers&apos; compensation coverage,
                      unemployment insurance, or any other employee-related
                      benefit in any jurisdiction. The Volunteer waives any
                      claim to such benefits and agrees not to assert any
                      employment rights or status as a result of this Agreement.
                    </p>
                    <p>
                      <span className="font-bold">2.3 Independent Status:</span>{" "}
                      The Volunteer shall remain free from control as to the
                      means and methods of performing the Services (subject to
                      meeting the Organisation’s requirements and standards).
                      Nothing in this Agreement shall be construed as creating
                      any agency or joint venture between the Parties. The
                      Volunteer has no authority to bind or represent the
                      Organisation in any legal or financial commitment (except
                      as expressly authorised per Section 4).
                    </p>
                    <p>
                      <span className="font-bold">2.4 Consideration:</span> The
                      Parties agree that the Volunteer’s opportunity to
                      contribute to Finternet’s Mission and the Organisation’s
                      promises herein constitute sufficient consideration for
                      this Agreement. The Volunteer confirms that they are
                      entering this Agreement voluntarily and understands its
                      terms.
                    </p>
                  </div>
                </section>

                {/* 3. Scope of Services */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    3. Scope of Services
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <p className="mb-2">
                        <span className="font-bold">
                          3.1 Services Description:
                        </span>{" "}
                        The Volunteer agrees to provide the Services in support
                        of Finternet&apos;s Mission. These Services may include,
                        for example:
                      </p>
                      <ul className="space-y-1 pl-6 list-disc">
                        <li>
                          Contributing subject-matter expertise or advisory
                          input in areas of relevant fields,
                          <div>
                            <Input
                              type="text"
                              placeholder="Specify Relevant Fields"
                              value={relevantFields}
                              onChange={(e) =>
                                setRelevantFields(e.target.value)
                              }
                              className="bg-[#DEEAFF] my-4 border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-200 b"
                            />
                          </div>
                        </li>
                        <li>
                          Preparing or providing materials, content, research or
                          analysis for Finternet projects,
                        </li>
                        <li>
                          Making introductions or facilitating networking
                          opportunities with industry or community contacts, and
                        </li>
                        <li>
                          Representing the Organisation in external meetings or
                          events, but only as expressly requested and authorised
                          in writing by the Organisation.
                        </li>
                      </ul>
                    </div>
                    <p>
                      <span className="font-bold">
                        3.2 No Obligation for All Tasks:
                      </span>{" "}
                      The Organisation may from time to time request the
                      Volunteer&apos;s assistance with certain tasks or projects
                      within the above scope. The Volunteer has the right to
                      refuse any specific task that they reasonably believe they
                      lack the skill, resources, or comfort to perform, or which
                      would conflict with other commitments, provided they
                      promptly inform the Organisation.
                    </p>
                    <p>
                      <span className="font-bold">
                        3.3 Quality and Compliance:
                      </span>{" "}
                      The Volunteer shall perform the Services in a professional
                      and diligent manner, using their best efforts and
                      appropriate care. All Services should be performed in
                      accordance with any reasonable instructions or standards
                      provided by the Organisation and in compliance with
                      applicable laws and Section 5 (Policy Compliance).
                    </p>
                    <p>
                      <span className="font-bold">
                        3.4 No Financial Expenditure Authority
                      </span>{" "}
                      Unless otherwise agreed in writing, the Volunteer shall
                      not incur any expenses or make any financial commitments
                      on behalf of the Organisation beyond minor incidental
                      expenses covered by Section 13. Any significant resources
                      or costs required to perform the Services must be approved
                      in advance by the Organisation.
                    </p>
                  </div>
                </section>

                {/* Continue with more sections... */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    4. Representation Limits and Public Engagement
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        4.1 No Binding Authority:
                      </span>{" "}
                      Except as explicitly authorised in writing by an officer
                      of the Organisation, the Volunteer may not act as an agent
                      of Finternet or enter into any agreement, contract,
                      warranty, or representation on behalf of the Organisation.
                      The Volunteer shall not present themselves as having any
                      such authority. Any unauthorised commitments made by the
                      Volunteer will be the Volunteer’s sole responsibility.
                    </p>
                    <p>
                      <span className="font-bold">4.2 Public Statements:</span>{" "}
                      The Volunteer shall not make public statements or engage
                      with the media (including social media, press releases,
                      blogs or public forums) on behalf of the Organisation
                      without prior written approval. If the Volunteer is
                      authorised to speak at an event or public forum as a
                      representative of Finternet, they will adhere to the
                      Organisation’s guidelines and messaging. In all other
                      cases, if the Volunteer mentions their volunteer role or
                      Finternet publicly, they must clarify that they are
                      speaking in a personal capacity and not as an official
                      representative.
                    </p>
                    <p>
                      <span className="font-bold">4.3 Use of Materials:</span>{" "}
                      The Volunteer may be provided with Organisation-branded
                      materials (such as presentations, documents, or insignia)
                      for use in performing their Services. The Volunteer shall
                      use such materials only for authorised purposes and must
                      not alter or distribute them externally without
                      permission. Any business cards, email accounts, or badges
                      provided remain Organisation property and must be used
                      appropriately and returned or disabled at termination.
                    </p>
                    <p>
                      <span className="font-bold">4.4 Public Statements:</span>{" "}
                      While making introductions or referrals as part of the
                      Services, the Volunteer shall not give any warranties or
                      make formal endorsements on the Organisation’s behalf.
                      Introductions to third parties (e.g. potential partners,
                      sponsors, or officials) should be made in a manner that
                      appropriately represents the Volunteer’s role (e.g. as
                      “Volunteer Advisor for Finternet”) and in line with any
                      guidance from the Organisation.
                    </p>
                    <p>
                      <span className="font-bold">4.2 Public Statements:</span>{" "}
                      The Volunteer agrees to exercise good judgment when
                      mentioning the Organisation in any communications. The
                      Volunteer shall refrain from posting or publishing any
                      content about Finternet’s internal matters, projects, or
                      personnel without clearance. This includes refraining from
                      sharing any Confidential Information (as defined in
                      Section 7) or any material that could misrepresent the
                      Organisation’s position.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    5. Policy Compliance (Code of Conduct, Data, Safeguarding,
                    Lobbying)
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">5.1 General Compliance:</span>{" "}
                      The Volunteer shall comply with all applicable laws and
                      regulations in connection with their Services.
                      Additionally, the Volunteer agrees to adhere to all
                      relevant Organisation policies, procedures, and codes of
                      conduct made known to them. The Organisation will provide
                      or make available its key policies (for example, a
                      Volunteer Handbook or Code of Ethics) to the Volunteer.
                    </p>
                    <p>
                      <span className="font-bold">5.2 Code of Conduct:</span>
                      The Volunteer agrees to uphold the Organisation’s values
                      and standards of conduct. This includes treating all
                      individuals (colleagues, partners, beneficiaries) with
                      respect, refraining from any form of harassment,
                      discrimination or abusive behavior, and fostering a safe
                      and inclusive environment. The Volunteer will not take any
                      action that creates or is likely to create conflict,
                      discord, or reputational harm within the Organisation or
                      among other volunteers and stakeholders.
                    </p>
                    <p>
                      <span className="font-bold">5.3 Safeguarding:</span> If
                      the Volunteer’s Services involve working with or around
                      vulnerable populations (such as minors or at-risk adults)
                      or sensitive financial data, the Volunteer must comply
                      with all safeguarding policies of the Organisation and
                      applicable law. This may include undergoing background
                      checks or training as required by the Organisation. The
                      Volunteer agrees to promptly report any safeguarding
                      concerns or incidents they become aware of, in accordance
                      with Organisation policy
                    </p>
                    <p>
                      <span className="font-bold">5.4 Data and IT Use:</span>{" "}
                      The Volunteer shall use any Organisation data systems,
                      email, or IT resources only for legitimate purposes
                      related to the Services and in compliance with the
                      Organisation’s IT/communications policies. The Volunteer
                      will protect any personal data or sensitive information
                      they access (see also Section 8 on Data Protection). The
                      Volunteer must adhere to any data usage guidelines and
                      must not remove, copy, or disclose Organisation data
                      except as necessary for the Services.
                    </p>
                    <p>
                      <span className="font-bold">
                        5.5 Anti-Corruption and Lobbying:
                      </span>{" "}
                      The Volunteer shall comply with all applicable
                      anti-bribery and anti-corruption laws (including the UK
                      Bribery Act, U.S. Foreign Corrupt Practices Act, and any
                      local equivalents). The Volunteer shall not offer, give,
                      solicit or receive any bribe or improper payment while
                      performing the Services. If the Volunteer’s role involves
                      contact with government officials or participation in
                      public policy efforts, they must abide by the
                      Organisation’s guidelines on lobbying and political
                      activities. The Volunteer must not engage in lobbying
                      activities on behalf of the Organisation without express
                      written instruction, and must register or otherwise comply
                      with any local lobbying laws if applicable.
                    </p>
                    <p>
                      <span className="font-bold">
                        5.6 Acknowledgment of Policies:
                      </span>{" "}
                      By signing this Agreement, the Volunteer confirms they
                      have reviewed and understood all policies referenced in
                      this Section (as provided to them), including any Privacy
                      Policy or Safeguarding Policy, and agree to comply. The
                      Organisation may update or amend its policies from time to
                      time, and will inform the Volunteer of any material
                      changes. Continued volunteering after notice of changes
                      constitutes acceptance of the updated policies.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    6. Intellectual Property (Assignment and Licence of Outputs;
                    Moral Rights)
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        6.1 Work Product Ownership:
                      </span>{" "}
                      All works, materials, inventions, or other outputs
                      created, authored, discovered, or developed by the
                      Volunteer (alone or jointly with others) in the course of
                      performing the Services (collectively, “Volunteer Works”)
                      shall be the exclusive property of the Organisation. To
                      the extent any Volunteer Works do not automatically vest
                      in the Organisation by operation of law, the Volunteer
                      hereby irrevocably assigns to the Organisation (and its
                      nominees) all rights, title, and interest in and to such
                      Volunteer Works, including all associated Intellectual
                      Property Rights.
                    </p>
                    <p>
                      <span className="font-bold">
                        6.2 Assignment and Further Assurance:
                      </span>{" "}
                      The Volunteer agrees to promptly disclose to the
                      Organisation any Volunteer Works created during the
                      engagement. The Volunteer shall execute any documents and
                      take any actions reasonably requested by the Organisation
                      (at the Organisation’s expense) to give full effect to the
                      assignment of rights in Clause 6.1, including assisting in
                      obtaining or perfecting Intellectual Property Rights
                      protection (e.g. patent applications or copyright
                      registrations) in any jurisdiction. This clause shall
                      survive termination of the Agreement.
                    </p>
                    <p>
                      <span className="font-bold">
                        6.3 Licence for Non-Assignable Rights:
                      </span>{" "}
                      If and to the extent that any Volunteer Works or
                      Intellectual Property Rights cannot be assigned by the
                      Volunteer (for example, certain rights that may not be
                      assignable under local law), the Volunteer grants to the
                      Organisation and its affiliates a perpetual, worldwide,
                      royalty-free, exclusive (or, if exclusivity is not
                      permitted by law, then non-exclusive), transferable
                      licence (with the right to sublicense) to use, reproduce,
                      modify, adapt, publish, create derivative works from,
                      distribute, publicly perform, and otherwise exploit such
                      Volunteer Works for any purpose in connection with
                      Finternet’s Mission (including commercial use where
                      relevant).
                    </p>

                    <p>
                      <span className="font-bold">
                        6.4 Pre-existing Materials:
                      </span>{" "}
                      If the Volunteer incorporates any pre-existing
                      intellectual property (owned or licensed by the Volunteer)
                      into any Volunteer Works or provides any materials to the
                      Organisation that were created outside the scope of this
                      Agreement (“Pre-existing Materials”), the Volunteer will
                      identify such Pre-existing Materials to the Organisation
                      in writing. The Volunteer hereby grants the Organisation a
                      perpetual, worldwide, royalty-free licence to use, modify,
                      and distribute such Pre-existing Materials as part of the
                      Volunteer Works. If the Volunteer does not identify any
                      Pre-existing Materials, the Volunteer warrants that none
                      were used or that the Volunteer has all necessary rights
                      to grant the above licence.
                    </p>

                    <p>
                      <span className="font-bold">
                        6.5 Moral Rights Waiver:
                      </span>{" "}
                      To the fullest extent permitted by law, the Volunteer
                      waives and agrees not to assert any “moral rights” or
                      equivalent personal rights they hold in the Volunteer
                      Works. This includes any rights to be identified as the
                      author, or to object to derogatory treatment of the work.
                      If local law does not allow a waiver, the Volunteer agrees
                      to provide any required consents to allow the Organisation
                      to freely use and modify the Volunteer Works without
                      restriction.
                    </p>

                    <p>
                      <span className="font-bold">
                        6.6 Volunteer’s Use of Work:
                      </span>{" "}
                      Optional: The Organisation may, at its discretion, permit
                      the Volunteer to use certain Volunteer Works (for example,
                      content the Volunteer created) for the Volunteer’s
                      personal, non-commercial portfolio or professional
                      development purposes. Any such use by the Volunteer shall
                      require prior written consent from the Organisation and
                      must not disclose any Confidential Information or conflict
                      with the Organisation’s rights. Unless otherwise agreed in
                      writing, the Volunteer has no right to use, license, or
                      exploit the Volunteer Works or Organisation-owned
                      Intellectual Property for their own benefit or that of any
                      third party.
                    </p>

                    <p>
                      <span className="font-bold">
                        6.7 No Infringing Materials:
                      </span>{" "}
                      The Volunteer represents and warrants that any materials,
                      information, or content they create or provide in the
                      course of the Services will be original to the Volunteer
                      (or lawfully licensed) and will not knowingly infringe or
                      misappropriate the Intellectual Property Rights or
                      proprietary rights of any third party. The Volunteer shall
                      not misuse any third-party materials without permission.
                      If the Volunteer wishes to use any third-party content in
                      Volunteer Works, they must obtain the Organisation’s prior
                      approval and ensure proper licensing. The Volunteer agrees
                      to indemnify the Organisation for any breach of this
                      clause, in accordance with Section 12.
                    </p>
                  </div>
                </section>

                {/* 7. Confidentiality */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    7. Confidentiality
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        7.1 Confidential Information:
                      </span>{" "}
                      The Volunteer acknowledges that during the course of
                      Services they may have access to Confidential Information
                      (as defined in Section 1). All Confidential Information is
                      and shall remain the property of the Organisation (or the
                      applicable third-party that provided it to the
                      Organisation). The Volunteer shall use Confidential
                      Information solely for the purpose of carrying out the
                      Services and shall not disclose it to any third party
                      without the Organisation’s prior written consent.
                    </p>
                    <p>
                      <span className="font-bold">
                        7.2 Non-Disclosure and Care:
                      </span>{" "}
                      The Volunteer agrees to keep all Confidential Information
                      strictly confidential. The Volunteer will protect such
                      information with at least the same degree of care as they
                      use to protect their own confidential information, and in
                      no event less than reasonable care. The Volunteer shall
                      not copy, reproduce, summarise or remove Confidential
                      Information from the Organisation’s premises or systems
                      except as necessary for the Services (and if so, shall
                      immediately return or securely delete it at the
                      Organisation’s request).
                    </p>
                    <p>
                      <span className="font-bold">7.3 Exclusions:</span> The
                      obligations in this Section 7 do not apply to information
                      which the Volunteer can demonstrate: (a) was already known
                      to them prior to disclosure by the Organisation without an
                      obligation of confidentiality; (b) is or becomes publicly
                      known through no wrongful act of the Volunteer; (c) is
                      lawfully received from a third party without breach of any
                      confidentiality obligation; or (d) is independently
                      developed by the Volunteer outside the scope of Services
                      without use of Confidential Information.
                    </p>
                    <p>
                      <span className="font-bold">
                        7.4 Required Disclosure:
                      </span>{" "}
                      If the Volunteer is required by law, regulation, or valid
                      court order to disclose Confidential Information, they
                      shall (to the extent permitted) give prompt written notice
                      to the Organisation and cooperate with any effort to
                      obtain a protective order or otherwise limit the
                      disclosure. If disclosure is still required, the Volunteer
                      shall disclose only that portion of information which is
                      legally required and will use best efforts to ensure the
                      information is treated confidentially.
                    </p>
                    <p>
                      <span className="font-bold">
                        7.5 Duration of Confidentiality:
                      </span>{" "}
                      The confidentiality obligations in this Section shall
                      commence on the Effective Date of this Agreement and
                      continue even after termination of the Agreement, for as
                      long as the information remains confidential (or, if a
                      time limit is required by law, for a period of at least
                      five (5) years after termination).
                    </p>
                    <p>
                      <span className="font-bold">
                        7.6 Return of Materials:
                      </span>{" "}
                      Upon request by the Organisation at any time, and in any
                      event upon termination of this Agreement or completion of
                      the Services, the Volunteer shall promptly return or
                      destroy (at Organisation’s option) all Confidential
                      Information and other Organisation property in the
                      Volunteer’s possession or control, and certify to the
                      Organisation that they have done so. This includes all
                      documents, data, equipment, or media containing
                      Confidential Information. However, the Volunteer may
                      retain one copy of non-sensitive information for
                      record-keeping or to the extent required by law, subject
                      to ongoing confidentiality obligations.
                    </p>
                  </div>
                </section>

                {/* 8. Data Protection (GDPR, PDPA and Equivalents) */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    8. Data Protection (GDPR, PDPA and Equivalents)
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        8.1 Compliance with Data Protection Laws:
                      </span>{" "}
                      The Volunteer shall comply with all applicable data
                      protection and privacy laws in the performance of the
                      Services. This includes, where relevant, the EU and UK
                      General Data Protection Regulation (GDPR), the UK Data
                      Protection Act 2018, Switzerland’s Federal Act on Data
                      Protection, Singapore’s Personal Data Protection Act 2012
                      (PDPA), and any similar or successor privacy laws in any
                      jurisdiction (“Data Protection Laws”).
                    </p>
                    <p>
                      <span className="font-bold">
                        8.2 Personal Data Handling:
                      </span>{" "}
                      The Volunteer may have access to or handle personal data
                      (as defined under applicable Data Protection Laws) in the
                      course of their Services – for example, information about
                      individuals involved in Finternet projects or operations.
                      The Volunteer agrees to process such personal data only on
                      behalf of and under the instructions of the Organisation,
                      and only as necessary to perform the Services or as
                      otherwise directed in writing by the Organisation. The
                      Volunteer will not retain, copy, disclose, or use personal
                      data for any purpose other than as authorised.
                    </p>
                    <p>
                      <span className="font-bold">
                        8.3 Confidentiality and Security of Personal Data:
                      </span>{" "}
                      Personal data is by definition Confidential Information.
                      The Volunteer will protect and keep confidential any
                      personal data they handle, and will apply appropriate
                      technical and organisational security measures to guard
                      against unauthorised or unlawful processing, accidental
                      loss, destruction, or damage of personal data. The
                      Volunteer shall immediately notify the Organisation if
                      they become aware of any actual or suspected data breach
                      or security incident involving personal data.
                    </p>
                    <p>
                      <span className="font-bold">
                        8.4 Cross-Border Transfers:
                      </span>{" "}
                      The Volunteer acknowledges that Finternet’s operations may
                      involve transferring or accessing personal data across
                      national borders (for example, if the Volunteer or
                      Organisation personnel are in different countries). Where
                      required by Data Protection Laws, the Organisation will
                      implement appropriate safeguards for cross-border data
                      transfers. The Volunteer agrees to assist the Organisation
                      in complying with any legal requirements for such
                      transfers (for instance, signing standard contractual
                      clauses if needed for EU data export or similar measures).
                    </p>
                    <p>
                      <span className="font-bold">
                        8.5 Volunteer’s Personal Data:
                      </span>{" "}
                      The Volunteer consents to the Organisation collecting and
                      processing the Volunteer’s own personal data (such as
                      contact information, identification, background check
                      data, and records of their volunteer activities) for
                      legitimate purposes of volunteer administration,
                      organisational compliance, and security. The Organisation
                      shall handle the Volunteer’s personal data in accordance
                      with applicable privacy laws and its Privacy Policy. The
                      Volunteer has the right to access or request correction or
                      deletion of their personal data held by the Organisation,
                      subject to legal limitations.
                    </p>
                    <p>
                      <span className="font-bold">
                        8.6 Data Subject Rights and Cooperation:
                      </span>{" "}
                      If any person exercises privacy rights (such as an access
                      or deletion request) relating to personal data handled by
                      the Volunteer, or if any regulator or authority makes an
                      inquiry, the Volunteer shall promptly inform the
                      Organisation and not respond on the Organisation’s behalf
                      unless authorised. The Volunteer agrees to cooperate with
                      the Organisation in responding to such requests or
                      investigations and in general to assist the Organisation
                      in fulfilling its data protection compliance obligations.
                    </p>
                    <p>
                      <span className="font-bold">8.7 Survival:</span> This
                      Section 8 survives termination of the Agreement. The
                      Volunteer’s obligations regarding personal data continue
                      for as long as they retain any personal data from the
                      Organisation.
                    </p>
                  </div>
                </section>

                {/* 9. Conflicts of Interest and Non-Compete */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    9. Conflicts of Interest and Non-Compete
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        9.1 Avoidance of Conflicts:
                      </span>{" "}
                      The Volunteer confirms that, to the best of their
                      knowledge, no conflict of interest exists as of the start
                      of this Agreement between the Volunteer’s participation in
                      Finternet’s activities and any other personal,
                      professional, or financial interests. The Volunteer shall
                      avoid any situation that creates an actual or perceived
                      conflict between the Volunteer’s interests and those of
                      the Organisation.
                    </p>
                    <p>
                      <span className="font-bold">9.2 Disclosure:</span> The
                      Volunteer agrees to promptly disclose to the Organisation
                      any existing or new circumstances that could present a
                      conflict of interest. This includes (but is not limited
                      to) any directorship, employment, advisory role, or
                      significant financial interest in any third party that is
                      or may be involved in similar activities or that may have
                      a contractual relationship with Finternet. The
                      Organisation will evaluate such disclosures and determine
                      whether any mitigation or action is required (e.g.,
                      adjusting the Volunteer’s duties or seeking the
                      Volunteer’s recusal from certain decisions).
                    </p>
                    <p>
                      <span className="font-bold">
                        9.3 No Undermining Activities:
                      </span>{" "}
                      During the term of this Agreement, the Volunteer shall not
                      engage in any activity or provide any services to a third
                      party that would materially conflict with or undermine the
                      Volunteer’s ability to perform their obligations to
                      Finternet in good faith. The Volunteer also agrees not to
                      use Finternet’s Confidential Information or resources in
                      any outside activities.
                    </p>
                    <p>
                      <span className="font-bold">
                        9.4 Non-Compete (During Term):
                      </span>{" "}
                      The Volunteer agrees that, during their volunteer service
                      period, they will not directly support or assist any
                      organisation, project, or initiative that is in direct
                      competition with Finternet’s core programs or objectives,
                      in a manner that would compromise the interests of
                      Finternet. If the Volunteer is in doubt whether an outside
                      activity might be competitive or conflicting, they should
                      seek guidance from the Organisation.
                    </p>
                    <p>
                      <span className="font-bold">
                        9.5 Non-Compete (Post-Termination):
                      </span>{" "}
                      To the extent permitted by applicable law, the Volunteer
                      further agrees that for a period of [6/12] months after
                      termination of this Agreement, they will not use or
                      disclose any of Finternet’s Confidential Information or
                      trade secrets to engage in any activity substantially
                      similar to the Services in competition with the
                      Organisation. This post-volunteer non-compete clause shall
                      apply only to the extent it is reasonable in scope and
                      duration and permissible under relevant law. It is not
                      intended to prevent the Volunteer from using their general
                      skills and experience or from earning a livelihood after
                      the volunteering ends, but rather to protect the
                      Organisation’s legitimate confidential and proprietary
                      interests.
                    </p>
                    <p>
                      <span className="font-bold">9.6 Non-Solicitation:</span>{" "}
                      The Volunteer agrees that during the term of this
                      Agreement and for 12 months thereafter, they will not,
                      without the Organisation’s prior written consent, directly
                      solicit for employment or engagement any key person
                      (employee, contractor, or fellow volunteer) of the
                      Organisation with whom the Volunteer had substantial
                      contact during the volunteer term. This shall not restrict
                      general job advertisements or hiring anyone who responds
                      to such general solicitations.
                    </p>
                    <p>
                      <span className="font-bold">9.7 Relief:</span> The
                      Volunteer acknowledges that a breach of this Section 9
                      could cause serious harm to the Organisation’s mission and
                      reputation. In the event of an actual or threatened breach
                      of the conflict of interest or non-compete obligations,
                      the Organisation may seek injunctive or equitable relief
                      in addition to any other remedies available at law,
                      recognizing that damages may be insufficient to protect
                      the Organisation.
                    </p>
                  </div>
                </section>

                {/* 10. Brand Use and Non-Disparagement */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    10. Brand Use and Non-Disparagement
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        10.1 Use of Name and Logo:
                      </span>{" "}
                      The Volunteer may not use the Organisation’s name, logos,
                      trademarks, or other brand elements except as necessary
                      and authorised for carrying out the Services. Any public
                      use of Finternet’s name (for example, listing the
                      volunteer role on a CV or LinkedIn) must be truthful and
                      not misrepresent the relationship. The Volunteer can refer
                      to themselves as a “Volunteer” or an honorary title
                      provided by Finternet (e.g. “Finternet Volunteer
                      Advisor”), but may not create any impression of being an
                      employee or official spokesperson. The Volunteer must
                      obtain prior written permission before using the
                      Organisation’s logo or branding on any website,
                      publication, or promotional material.
                    </p>
                    <p>
                      <span className="font-bold">10.2 No Registration:</span>{" "}
                      The Volunteer shall not register or attempt to register
                      any business name, internet domain, social media account,
                      or other public identity that includes or is confusingly
                      similar to “Finternet” or any of the Organisation’s
                      trademarks. The Volunteer also shall not produce any
                      merchandise, marketing materials or publications bearing
                      the Organisation’s brand without written approval.
                    </p>
                    <p>
                      <span className="font-bold">10.3 Non-Disparagement:</span>{" "}
                      The Volunteer agrees not to disparage or bring into
                      disrepute the Organisation, its reputation, or its
                      stakeholders (including founders, employees, board
                      members, partners, sponsors, or beneficiaries) at any
                      time, during or after the term of this Agreement.
                      Specifically, the Volunteer shall refrain from making or
                      publishing any malicious, false or defamatory statements
                      about the Organisation or its stakeholders, whether
                      verbally, in writing, on social media, or any public
                      forum. The Volunteer acknowledges that constructive
                      internal criticism or whistleblowing in accordance with
                      law and policy is not prohibited, but any public
                      criticisms or negative statements beyond legal rights
                      (e.g. reporting unlawful conduct) are prohibited by this
                      clause.
                    </p>
                    <p>
                      <span className="font-bold">
                        10.4 Permissible Statements:
                      </span>{" "}
                      Nothing in this Agreement is intended to prevent the
                      Volunteer from (a) making truthful statements as required
                      by law, regulation, or legal process; (b) reporting
                      concerns about unlawful conduct or serious wrongdoing
                      (i.e., whistleblowing) in accordance with applicable law;
                      or (c) discussing the terms and conditions of their
                      volunteering to the extent such discussions are protected
                      by law. The Volunteer’s obligation is simply to refrain
                      from gratuitous or unjustified derogatory remarks that
                      could harm the Organisation or its mission.
                    </p>
                    <p>
                      <span className="font-bold">10.5 Acknowledgment:</span>{" "}
                      The Volunteer understands that the Organisation’s public
                      image and goodwill are critical to its success, and agrees
                      that this non-disparagement commitment is a fair and
                      reasonable provision to protect those interests.
                    </p>
                  </div>
                </section>

                {/* 11. Health, Safety, and Insurance */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    11. Health, Safety, and Insurance
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">11.1 Safe Practices:</span>{" "}
                      The Volunteer shall conduct the Services with due regard
                      to health and safety. The Volunteer agrees to follow all
                      health and safety rules and instructions provided by the
                      Organisation, including any site-specific guidelines if
                      volunteering on particular premises or events. The
                      Volunteer will use any protective equipment or measures
                      required and will not act in a way that endangers
                      themselves or others.
                    </p>
                    <p>
                      <span className="font-bold">
                        11.2 Duty to Report Hazards:
                      </span>{" "}
                      The Volunteer shall promptly report to the Organisation
                      any accidents, injuries, incidents, or unsafe conditions
                      encountered while volunteering. If the Volunteer has any
                      health condition or limitation that could affect their
                      ability to perform certain tasks safely, they agree to
                      inform the Organisation so that appropriate accommodations
                      or adjustments can be made.
                    </p>
                    <p>
                      <span className="font-bold">
                        11.3 No Organisation-Provided Insurance:
                      </span>{" "}
                      The Volunteer acknowledges and agrees that the
                      Organisation does not provide personal accident, medical,
                      or liability insurance for the Volunteer, unless
                      explicitly stated otherwise in a separate rider or policy.
                      The Volunteer is responsible for their own insurance
                      coverage in the event of personal injury, illness, or
                      property damage arising from their volunteer activities,
                      except to the extent coverage is required by law or
                      provided at the Organisation’s discretion.
                    </p>
                    <p>
                      <span className="font-bold">
                        11.4 Workers’ Compensation:
                      </span>{" "}
                      If applicable: The Volunteer understands that because they
                      are not an employee, they are typically not covered by
                      workers’ compensation insurance or similar schemes in most
                      jurisdictions. In certain jurisdictions where volunteers
                      might be covered by statutory accident insurance (for
                      instance, in some cantons or states), the Organisation
                      will comply with such requirements. Otherwise, the
                      Volunteer assumes full responsibility for any medical
                      costs or losses arising from any injuries sustained during
                      volunteer service, except as provided in Clause 12
                      (Indemnity and Liability) for cases of Organisation fault.
                    </p>
                    <p>
                      <span className="font-bold">
                        11.5 Fitness to Volunteer:
                      </span>{" "}
                      The Volunteer confirms that, to the best of their
                      knowledge, they are in sufficiently good health to
                      participate in the volunteer activities and have no known
                      medical or other conditions that would put themselves or
                      others at risk by doing so. If any conditions develop or
                      change during the term that might affect safe
                      participation, the Volunteer will inform the Organisation
                      and, if necessary, consult a doctor about continuing.
                    </p>
                    <p>
                      <span className="font-bold">
                        11.6 Travel and International Assignments:
                      </span>{" "}
                      If the Volunteer undertakes travel (domestic or
                      international) as part of the Services, the Volunteer is
                      responsible for ensuring they meet all necessary travel
                      requirements (e.g., passports, visas, immunisations).
                      Unless otherwise agreed, the Volunteer is also responsible
                      for travel medical insurance. The Organisation will
                      provide any available guidance regarding safety or
                      security conditions in travel destinations, but the
                      Volunteer agrees that they participate in any travel or
                      field activities at their own risk. The Organisation may
                      require the Volunteer to sign a separate travel waiver or
                      comply with specific security protocols for certain
                      locations.
                    </p>
                  </div>
                </section>

                {/* 12. Indemnity and Liability */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    12. Indemnity and Liability
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        12.1 Volunteer Indemnity:
                      </span>{" "}
                      To the maximum extent permitted by law, the Volunteer
                      agrees to indemnify, defend, and hold harmless the
                      Organisation, its affiliates, and its and their officers,
                      directors, employees, and agents (“Indemnified Parties”)
                      from and against any and all losses, liabilities, damages,
                      costs, or expenses (including reasonable legal fees)
                      arising from: (a) any breach of this Agreement by the
                      Volunteer (including any breach of
                      representations/warranties or misuse of Confidential
                      Information); (b) any negligent or wilful act or omission
                      by the Volunteer in the course of their Services; or (c)
                      any claim by a third party resulting from the Volunteer’s
                      actions or omissions during the course of volunteering
                      (except to the extent primarily caused by the
                      Organisation’s negligence). This indemnity obligation will
                      survive the termination of this Agreement.
                    </p>
                    <p>
                      <span className="font-bold">
                        12.2 Release and Assumption of Risk:
                      </span>{" "}
                      The Volunteer hereby releases the Organisation and the
                      Indemnified Parties from any and all liability for any
                      injury, illness, loss, or damage that the Volunteer may
                      sustain in connection with or as a result of their
                      volunteer activities, except to the extent such injury or
                      loss is caused by the gross negligence or wilful
                      misconduct of the Organisation. The Volunteer acknowledges
                      that they are volunteering at their own risk and has
                      considered and accepted the risks inherent in the
                      Services. The Volunteer assumes full responsibility for
                      any and all injuries, damages, or losses that may occur to
                      them in the course of the Services, and agrees that the
                      Organisation and Indemnified Parties shall not be liable
                      for any such injury, damage, or loss, except as prohibited
                      by law.
                    </p>
                    <p>
                      <span className="font-bold">
                        12.3 Organisation Liability Limitation:
                      </span>{" "}
                      To the extent permitted by law, the Organisation’s total
                      liability to the Volunteer for any claims, losses or
                      damages, whether arising in contract, tort (including
                      negligence) or otherwise, arising out of or related to
                      this Agreement or the Volunteer’s participation, shall be
                      limited to the amount of the Volunteer’s actual
                      out-of-pocket expenses reimbursed by the Organisation in
                      the past 12 months, or USD 100, whichever is higher. The
                      Organisation shall not be liable for any indirect,
                      special, consequential, or incidental damages (such as
                      lost opportunities or emotional distress) arising out of
                      or related to the volunteer service or this Agreement.
                      Nothing in this Agreement limits or excludes any liability
                      of the Organisation for death or personal injury caused by
                      its negligence, or for fraud or fraudulent
                      misrepresentation, or any other liability that cannot be
                      lawfully excluded or limited.
                    </p>
                    <p>
                      <span className="font-bold">
                        12.4 Third-Party Liability and Insurance:
                      </span>{" "}
                      The Organisation maintains appropriate general liability
                      insurance that may cover certain liabilities arising from
                      the acts of volunteers in the course of authorised
                      activities (for example, if a volunteer accidentally
                      causes injury to a member of the public while
                      volunteering). However, such insurance, if any, does not
                      extend to every scenario. The Volunteer agrees that the
                      Organisation and Indemnified Parties have no obligation to
                      provide the Volunteer with insurance coverage, and that
                      the Volunteer should carry personal liability insurance if
                      they desire additional protection. The Organisation is not
                      responsible for loss or damage to the Volunteer’s personal
                      property or equipment used during volunteering, unless
                      such loss is directly caused by the Organisation’s wilful
                      misconduct.
                    </p>
                    <p>
                      <span className="font-bold">
                        12.5 Notification and Cooperation:
                      </span>{" "}
                      f any claim or demand is brought against an Indemnified
                      Party that falls within the scope of the Volunteer’s
                      indemnity in Clause 12.1, the Organisation will promptly
                      notify the Volunteer of the claim (provided that failure
                      to notify promptly will not relieve the Volunteer of their
                      indemnification obligations except to the extent the delay
                      prejudices the defence). The Volunteer shall cooperate
                      with the Organisation and any insurers in the defence and
                      settlement of the claim. The Organisation reserves the
                      right to assume the exclusive defence and control of any
                      matter otherwise subject to indemnification by the
                      Volunteer, without limiting the Volunteer’s indemnity
                      obligations.
                    </p>
                    <p>
                      <span className="font-bold">12.6 Equitable Relief:</span>{" "}
                      The Volunteer acknowledges that certain breaches of this
                      Agreement (such as misuse of Confidential Information or
                      Intellectual Property) may cause irreparable harm to the
                      Organisation for which monetary damages would be an
                      inadequate remedy. In such cases, the Organisation may
                      seek equitable relief (such as an injunction) in addition
                      to any other remedies available.
                    </p>
                  </div>
                </section>

                {/* 13. Expenses and Facilities */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    13. Expenses and Facilities
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        13.1 Expense Reimbursement:
                      </span>{" "}
                      The Organisation may, at its discretion, reimburse the
                      Volunteer for reasonable expenses incurred in the course
                      of performing the Services, provided that such expenses:
                      (a) were pre-approved in writing by an authorised
                      representative of the Organisation (email approval
                      sufficient); (b) are supported by valid receipts or proof
                      of payment submitted by the Volunteer in accordance with
                      the Organisation’s expense procedures; and (c) comply with
                      any agreed limits or guidelines (for example, travel
                      class, accommodation standard, daily meal allowance).
                      Typical reimbursable expenses may include travel fare,
                      accommodation, meals during volunteer activities, and
                      materials purchased for project work.
                    </p>
                    <p>
                      <span className="font-bold">
                        13.2 Expense Claim Procedure:
                      </span>{" "}
                      The Volunteer shall submit any reimbursement requests
                      using the Organisation’s standard form or template (see
                      Annex B: Volunteer Expense Reimbursement Form) or through
                      any expense claim system as instructed. Claims should be
                      submitted within [30] days of incurring the expense (or as
                      otherwise reasonably practicable) and must include
                      supporting documentation. The Organisation will review and
                      process approved reimbursements in a timely manner,
                      subject to its usual accounting cycle.
                    </p>
                    <p>
                      <span className="font-bold">
                        13.3 No Unauthorised Expenses:
                      </span>{" "}
                      The Organisation is not obligated to reimburse any expense
                      that was not pre-approved or that does not meet the
                      requirements of this Section. If the Volunteer incurs
                      costs without prior approval, those costs shall be borne
                      by the Volunteer. The Volunteer is encouraged to clarify
                      uncertain expenditures with the Organisation beforehand to
                      avoid confusion.
                    </p>
                    <p>
                      <span className="font-bold">
                        13.4 Facilities and Equipment:
                      </span>{" "}
                      If the Organisation provides the Volunteer with access to
                      facilities, equipment, or resources (e.g., office space,
                      computer, tools, or software) to perform the Services,
                      such access is provided only for the duration of the
                      Services and solely for authorised use. The Volunteer must
                      take reasonable care of any Organisation property in their
                      possession and use it in accordance with any instructions
                      or policies. Organisation property remains the
                      Organisation’s sole property, and the Volunteer shall
                      return any such property upon request or at termination of
                      this Agreement. The Volunteer shall not use Organisation
                      facilities or equipment for any personal or unrelated
                      purposes.
                    </p>
                    <p>
                      <span className="font-bold">
                        13.5 Own Tools and Resources:
                      </span>{" "}
                      Except for facilities or equipment expressly provided by
                      the Organisation, the Volunteer is responsible for
                      arranging their own workspace, computer/internet access,
                      and other tools needed to perform the Services (especially
                      if Services are performed remotely). The Organisation may
                      provide access to certain online systems or accounts as
                      needed, and the Volunteer agrees to use such access only
                      for the Services and keep any access credentials secure.
                    </p>
                    <p>
                      <span className="font-bold">
                        13.6 No Reimbursement of Time:
                      </span>{" "}
                      For the avoidance of doubt, the Volunteer’s time is
                      donated, and no payments will be made for time or
                      services. Reimbursement is strictly for actual expenses
                      incurred as per this Section, not for the value of work or
                      any hourly charges.
                    </p>
                  </div>
                </section>

                {/* 14. Term and Termination */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    14. Term and Termination
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">14.1 Term Start:</span> This
                      Agreement begins on
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "justify-start bg-blue-50 hover:bg-blue-100 border-blue-200 focus:border-blue-400 w-full sm:w-64 font-normal text-left",
                              !selectedDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 w-4 h-4" />
                            {selectedDate
                              ? format(selectedDate, "MMMM d, yyyy")
                              : "Select a Date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="p-0 w-auto" align="start">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            captionLayout="dropdown"
                            fromYear={1900}
                            toYear={2100}
                            className="border rounded-md"
                          />
                        </PopoverContent>
                      </Popover>
                      <div>
                        which shall be either the date of last signature below
                        or a specific commencement date stated herein. The
                        volunteer engagement will continue until terminated in
                        accordance with this Section 14.
                      </div>
                    </p>
                    <p>
                      <span className="font-bold">14.2 Duration:</span> The
                      Parties anticipate that the Volunteer’s service will last
                      until approximately <b>[insert end date or “ongoing”]</b>{" "}
                      , subject to early termination as described. This
                      Agreement does not create any fixed-term employment or
                      guarantee of continued volunteer opportunities. The
                      Volunteer’s involvement is at-will and may be relatively
                      short-term or project-based unless otherwise specified.
                    </p>
                    <p>
                      <span className="font-bold">
                        14.3 Termination by Either Party:
                      </span>{" "}
                      Either Party may terminate this Agreement at any time,
                      with or without cause, by giving written notice to the
                      other Party. It is appreciated (but not required) if the
                      terminating Party can provide a brief explanation and,
                      where the Volunteer is terminating, if possible a
                      reasonable notice period to allow for transition of any
                      responsibilities.
                    </p>
                    <p>
                      <span className="font-bold">
                        14.4 Immediate Termination (By Organisation):
                      </span>{" "}
                      The Organisation may suspend or terminate the Volunteer’s
                      participation with immediate effect (and without prior
                      notice) under any of the following circumstances:
                      <ul>
                        <li>
                          <span className="font-bold">
                            Breach or Misconduct:
                          </span>{" "}
                          If the Volunteer materially breaches this Agreement or
                          any Organisation policy, or engages in misconduct,
                          gross negligence, or any act that the Organisation
                          deems harmful to its interests, reputation, or
                          beneficiaries;
                        </li>
                        <li>
                          <span className="font-bold">
                            Legal/Compliance Reasons:
                          </span>{" "}
                          If continuation of the volunteer arrangement would, in
                          the Organisation’s reasonable opinion, violate any law
                          or regulation, jeopardise funding or legal status, or
                          if the Volunteer loses any license/qualification
                          required for the Services (if applicable);
                        </li>
                        <li>
                          <span className="font-bold">
                            Safety or Safeguarding:
                          </span>{" "}
                          If there are concerns regarding the safety of the
                          Volunteer or others, or allegations of harassment,
                          abuse, or safeguarding violations that warrant
                          removal;
                        </li>
                        <li>
                          <span className="font-bold">Reputational Risk:</span>{" "}
                          If information comes to light about the Volunteer
                          (e.g., public statements, criminal allegations,
                          conflicts of interest) that, in the Organisation’s
                          judgment, could seriously damage the Organisation’s
                          reputation or operations if the Volunteer were to
                          remain associated.
                        </li>
                      </ul>
                      In an immediate termination scenario, notice to the
                      Volunteer will be given as soon as practicable, and may be
                      effective upon communication (including email).
                    </p>
                    <p>
                      <span className="font-bold">
                        14.5 Consequences of Termination:
                      </span>{" "}
                      Upon termination of this Agreement for any reason, the
                      Volunteer shall promptly cease performing any Services and
                      return all Organisation property and Confidential
                      Information as required by Section 7.6. The Volunteer must
                      immediately discontinue any representation of themselves
                      as being associated with Finternet (except, for example,
                      describing past volunteer experience for CV purposes,
                      which is permissible). Any Organisation credentials or
                      access (e.g., ID cards, email accounts, system access)
                      will be revoked upon termination.
                    </p>
                    <p>
                      <span className="font-bold">
                        14.6 Surviving Provisions:
                      </span>{" "}
                      Termination of this Agreement shall not affect those
                      provisions which by their nature are intended to survive.
                      Without limitation, Confidentiality (Section 7),
                      Intellectual Property (Section 6), Data Protection
                      (Section 8), Non-Disparagement (Section 10), Indemnity and
                      Liability (Section 12), the post-termination aspects of
                      Conflicts/Non-Compete (Section 9) to the extent
                      applicable, and Governing Law/Dispute Resolution (Section
                      16), Notices (Section 18), and Interpretation (Section 21)
                      shall all survive termination.
                    </p>
                    <p>
                      <span className="font-bold">
                        14.7 Opportunity to Cure:
                      </span>{" "}
                      <i>Optional:</i> At the Organisation’s discretion, for
                      certain types of issues (excluding gross misconduct or
                      urgent risks), the Organisation may give the Volunteer an
                      opportunity to remedy a breach or issue within a specified
                      time instead of immediate termination. However, nothing in
                      this Agreement obliges the Organisation to follow a
                      disciplinary or warning process, given the voluntary
                      nature of the engagement.
                    </p>
                    <p>
                      <span className="font-bold">
                        14.8 Certificates and References:
                      </span>{" "}
                      Upon successful completion or significant contribution,
                      the Organisation may (but is not obligated to) provide the
                      Volunteer with a certificate of appreciation or serve as a
                      reference for the Volunteer’s future endeavors.
                      Termination (especially for cause) may impact the
                      Organisation’s willingness to do so.
                    </p>
                  </div>
                </section>

                {/* 15. Post-Termination Conduct and Access */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    15. Post-Termination Conduct and Access
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        15.1 Return of Property:
                      </span>{" "}
                      As noted in Sections 7.6 and 14.5, immediately upon
                      termination (or upon request by the Organisation at any
                      time), the Volunteer shall return all Finternet property,
                      including documents, ID cards, keys, devices, or
                      equipment, and destroy or erase any Confidential
                      Information or data of the Organisation that the Volunteer
                      possesses in personal accounts or devices. The
                      Organisation may require written certification of
                      compliance with this obligation.
                    </p>
                    <p>
                      <span className="font-bold">
                        15.2 Ongoing Confidentiality and Non-Disparagement:
                      </span>{" "}
                      The Volunteer acknowledges that their obligations of
                      confidentiality (Section 7) and non-disparagement (Section
                      10) continue indefinitely according to their terms. After
                      leaving, the Volunteer should not disclose confidential
                      matters or make negative statements about the Organisation
                      or its people.
                    </p>
                    <p>
                      <span className="font-bold">15.3 Removal of Access:</span>{" "}
                      The Volunteer’s access to any Organisation email, files,
                      or platforms will be removed on or immediately after the
                      termination date. The Volunteer agrees not to attempt to
                      access any Organisation systems or premises thereafter
                      without express permission. If the Volunteer was involved
                      in any online groups, chats, or projects, they will step
                      down from those roles and, if requested, inform other
                      members that they are no longer with Finternet in an
                      official capacity.
                    </p>
                    <p>
                      <span className="font-bold">
                        15.4 Cooperation on Transition:
                      </span>{" "}
                      The Volunteer agrees to reasonably cooperate in
                      transitioning any ongoing work or contacts to Organisation
                      staff or a replacement, to ensure continuity of
                      Finternet’s projects. This may include handing over
                      documents, explaining work progress, or making
                      introductions for continuity, as appropriate and requested
                      by the Organisation (taking into account that the
                      Volunteer’s time commitment after termination is
                      voluntary).
                    </p>
                    <p>
                      <span className="font-bold">
                        15.5 Post-Engagement Restrictions:
                      </span>{" "}
                      Aside from any non-compete or non-solicit obligations set
                      out in Section 9 (if applicable), the Volunteer is free
                      after termination to engage in other activities, provided
                      that in doing so they do not misuse Confidential
                      Information or Intellectual Property obtained through
                      Finternet. The Volunteer should also avoid any confusion
                      by others that they still represent Finternet after their
                      departure.
                    </p>
                    <p>
                      <span className="font-bold">
                        15.6 Final Reimbursements:
                      </span>{" "}
                      The Organisation will reimburse any outstanding
                      properly-incurred expenses (per Section 13) even after
                      termination, provided claims are submitted within a
                      reasonable time. Any obligation of the Organisation to the
                      Volunteer, such as expense repayment, will be settled as
                      soon as practicable after termination.
                    </p>
                    <p>
                      <span className="font-bold">
                        15.7 Exit Interview (Optional):
                      </span>{" "}
                      The Organisation may request an informal exit conversation
                      or feedback from the Volunteer upon departure, to glean
                      any insights for improving the volunteer program.
                      Participation is optional but encouraged. Regardless, the
                      Volunteer is encouraged to part on good terms and remain
                      an advocate for Finternet’s Mission in their personal
                      capacity.
                    </p>
                  </div>
                </section>

                {/* 16. Governing Law and Venue */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    16. Governing Law and Venue
                  </h2>
                  <i>
                    This Section provides a default governing law and venue,
                    with optional clauses or riders for specific jurisdictions
                    (see Annex C). The Parties may choose the appropriate
                    governing law at the time of signing.
                  </i>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">16.1 Governing Law:</span>{" "}
                      This Agreement shall be governed by and interpreted in
                      accordance with the laws of <b>Delaware </b>, without
                      regard to its conflict of laws principles. If the
                      Volunteer primarily performs Services in or is a resident
                      of one of the jurisdictions listed in Annex C
                      (Jurisdiction-Specific Terms), the provisions of that
                      Annex regarding governing law and venue shall apply and
                      supersede this default clause to the extent of any
                      inconsistency.
                    </p>
                    <p>
                      <span className="font-bold">
                        16.2 Dispute Resolution:
                      </span>{" "}
                      The Parties agree that any dispute, controversy, or claim
                      arising out of or in connection with this Agreement,
                      including its breach or termination, that cannot be
                      resolved amicably, shall be submitted to the exclusive
                      jurisdiction of an arbitral tribunal (unless a different
                      forum is specified in Annex C for a specific
                      jurisdiction). The Parties expressly waive any objections
                      to such jurisdiction and venue, including any claim that
                      it is an inconvenient forum, provided that the
                      Organisation shall still be entitled to seek interim or
                      injunctive relief in any court of competent jurisdiction
                      as necessary to protect its interests (e.g., enforcement
                      of confidentiality or IP rights).
                    </p>
                    <p>
                      <span className="font-bold">16.3 Arbitration</span> If
                      both Parties agree in writing, any dispute arising under
                      this Agreement may instead be resolved by{" "}
                      <b>binding arbitration</b> in accordance with the rules of
                      American Arbitration Association. The seat of arbitration
                      shall be [Delaware, USA], and the language of proceedings
                      shall be English. The arbitral award shall be final and
                      may be entered in any court of competent jurisdiction.
                    </p>
                    <p>
                      <span className="font-bold">
                        16.4 Public Policy and Mandatory Law:
                      </span>{" "}
                      The foregoing choice of law and forum is not intended to
                      deprive the Volunteer of any mandatory protections
                      afforded under the laws of the country where the Volunteer
                      is domiciled (if and to the extent such laws apply
                      notwithstanding the choice of Delaware law). In case of
                      any conflict between this Agreement and any non-waivable
                      statutory rights under applicable local law, the latter
                      shall prevail, but only to the minimum extent necessary to
                      comply, and this Agreement shall be interpreted so as to
                      give maximum effect to the Parties’ intentions.
                    </p>
                  </div>
                </section>

                {/* 17. Entire Agreement and Amendments */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    17. Entire Agreement and Amendments
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">17.1 Entire Agreement:</span>{" "}
                      This Agreement, including any Annexes or Riders expressly
                      incorporated (and any documents or policies expressly
                      referred to herein), constitutes the entire agreement
                      between the Organisation and the Volunteer regarding the
                      subject matter. It supersedes all prior or contemporaneous
                      understandings, communications, or agreements, whether
                      oral or written, relating to the volunteer engagement.
                      Each Party confirms that in entering into this Agreement
                      they have not relied on any representation or promise not
                      expressly set out in this Agreement.
                    </p>
                    <p>
                      <span className="font-bold">17.2 Amendments:</span> Any
                      amendment or modification to this Agreement shall be valid
                      only if made in writing and signed by both the Volunteer
                      and an authorised representative of the Organisation. This
                      includes any extension of the volunteer term, changes to
                      the scope of Services, or additions/waivers of provisions.
                      In the context of this clause, “writing” includes duly
                      signed electronic signatures or digital agreements to the
                      extent recognised by applicable law.
                    </p>
                    <p>
                      <span className="font-bold">17.3 Waiver:</span> No failure
                      or delay by either Party in enforcing any right or
                      provision of this Agreement shall constitute a waiver of
                      that or any other provision. A waiver on one occasion
                      shall not operate as a waiver on any future occasion. Any
                      waiver must be explicit and in writing to be effective,
                      and shall apply only to the specific instance expressly
                      stated.
                    </p>
                    <p>
                      <span className="font-bold">17.4 Severability:</span> If
                      any provision of this Agreement is held to be invalid,
                      illegal, or unenforceable by a court of competent
                      jurisdiction or other authority, that provision shall be
                      deemed modified to the minimum extent necessary to make it
                      enforceable (or if modification is not possible, it shall
                      be severed entirely from this Agreement). The remaining
                      provisions of the Agreement will remain in full force and
                      effect and shall be interpreted to achieve as closely as
                      possible the original intent of the Parties.
                    </p>
                    <p>
                      <span className="font-bold">17.5 Counterparts:</span>{" "}
                      <i>If signing in counterparts:</i> This Agreement may be
                      executed in counterparts, each of which shall be deemed an
                      original, and all of which together shall constitute one
                      and the same instrument. Signatures exchanged by
                      electronic means (scanned PDF, e-signature platform, etc.)
                      shall be considered binding as if original.
                    </p>
                  </div>
                </section>

                {/* 18. Notice Mechanics */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    18. Notice Mechanics
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">18.1 Form of Notice:</span>{" "}
                      Any formal notice or other communication required or
                      permitted under this Agreement (“Notice”) shall be in
                      writing and shall be delivered to the respective Party at
                      the address or email set forth below (or such other
                      address/email as a Party may designate by Notice to the
                      other):
                      <ul>
                        <li>
                          <span className="font-bold">
                            To the Organisation:
                          </span>{" "}
                          Networks for Humanity, Attn: Siddharth Shetty, 251
                          Little Falls Drive, City of Wilmington 19808, County
                          of New Castle, Delaware, USA, Email:
                          [siddharth@finternetlab.io]
                        </li>
                        <li>
                          <div className="font-bold">To the Volunteer:</div>
                          <div className="space-y-2 my-2">
                            <div className="flex items-center gap-4">
                              <Input
                                type="text"
                                placeholder="Enter Name"
                                value={volunteerName}
                                onChange={(e) =>
                                  setVolunteerName(e.target.value)
                                }
                                className="bg-[#DEEAFF] border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-80"
                              />
                              <Input
                                type="text"
                                placeholder="Enter Email ID"
                                value={volunteeremail}
                                onChange={(e) =>
                                  setVolunteerEmail(e.target.value)
                                }
                                className="bg-[#DEEAFF] border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-80"
                              />
                            </div>
                            <Input
                              type="text"
                              placeholder="Enter Address"
                              value={volunteerAddress}
                              onChange={(e) =>
                                setVolunteerAddress(e.target.value)
                              }
                              className="bg-[#DEEAFF] border-blue-200 focus:border-blue-400 focus:ring-blue-400 w-4/5"
                            />
                          </div>
                        </li>
                      </ul>
                    </p>
                    <p>
                      <span className="font-bold">
                        18.2 Delivery of Notice:
                      </span>{" "}
                      Notices shall be deemed given: (a) if delivered by hand or
                      by internationally recognised courier, upon delivery at
                      the address of the recipient; (b) if sent by registered or
                      certified post (return receipt requested), on the date of
                      receipt as indicated by the delivery service; or (c) if
                      sent by email, on the date of transmission provided no
                      bounce-back or error message is received and a copy is
                      sent by another method as confirmation.
                    </p>
                    <p>
                      <span className="font-bold">
                        18.3 Electronic Communication:
                      </span>{" "}
                      The Parties agree that for day-to-day communications and
                      instructions, email or other agreed electronic messaging
                      is a valid method. However, for any Notices that
                      materially affect the rights or obligations under this
                      Agreement (such as termination notices, alleged breach
                      notices, or legal claims), the sender should use a method
                      that provides confirmation of delivery (e.g., courier or
                      tracked post, possibly in addition to email).
                    </p>
                    <p>
                      <span className="font-bold">18.4 Changes:</span> Each
                      Party shall promptly notify the other of any change in
                      their contact details for Notices. Until such Notice of
                      change is received, communications to the last provided
                      address or email shall be deemed effective.
                    </p>
                    <p>
                      <span className="font-bold">18.5 Language:</span> All
                      Notices and communications under this Agreement shall be
                      in the English language (unless otherwise required by
                      mandatory law in a jurisdiction specified in Annex C, in
                      which case a translation may be provided but the English
                      version shall prevail in interpretation).
                    </p>
                  </div>
                </section>

                {/* 19. Assignment */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    19. Assignment
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">
                        19.1 No Assignment by Volunteer:
                      </span>{" "}
                      The Volunteer acknowledges that this Agreement is personal
                      to the Volunteer, and the Organisation is entering into it
                      in reliance on the Volunteer’s personal qualifications and
                      trust. The Volunteer shall not assign, transfer, or
                      subcontract any of their rights or obligations under this
                      Agreement to any third party without the prior written
                      consent of the Organisation. Any attempted assignment by
                      the Volunteer without such consent shall be null and void.
                    </p>
                    <p>
                      <span className="font-bold">
                        19.2 Assignment by Organisation:
                      </span>{" "}
                      The Organisation may assign or transfer its rights and
                      obligations under this Agreement, in whole or in part, to
                      any successor entity, affiliated organisation, or other
                      entity that assumes responsibility for Finternet’s Mission
                      or operations (for example, a parent organisation, a newly
                      formed foundation, or an acquirer of Finternet’s program).
                      In the event of such assignment, the Organisation shall
                      provide Notice to the Volunteer. From the effective date
                      of assignment, the assignee shall be deemed substituted
                      for the original Organisation under this Agreement.
                    </p>
                    <p>
                      <span className="font-bold">19.3 Binding Effect:</span>{" "}
                      Subject to the foregoing, this Agreement shall be binding
                      upon and inure to the benefit of the Parties and their
                      respective heirs, executors, personal representatives (in
                      the case of the Volunteer), and permitted successors and
                      assigns (in the case of the Organisation).
                    </p>
                    <p>
                      <span className="font-bold">
                        19.4 Third Party Beneficiaries:
                      </span>{" "}
                      This Agreement does not and is not intended to confer any
                      rights or remedies upon any person other than the Parties.
                      For clarity, no third party (including any Organisation
                      partner or beneficiary of the Volunteer’s services) shall
                      have the right to enforce any term of this Agreement, and
                      the Contracts (Rights of Third Parties) Act 1999 (UK) or
                      analogous laws in other jurisdictions are expressly
                      excluded to the extent permissible. The only exception is
                      that any Indemnified Party who is not formally a signatory
                      (such as an affiliate or officer covered by indemnity)
                      shall be considered an intended third-party beneficiary
                      for the limited purpose of enforcing the indemnity in
                      Section 12.1.
                    </p>
                  </div>
                </section>

                {/* 20. Force Majeure */}
                <section>
                  <h2 className="mb-4 font-bold text-gray-900 text-lg">
                    20. Force Majeure
                  </h2>
                  <div className="space-y-4">
                    <p>
                      <span className="font-bold">20.1 Definition:</span>{" "}
                      Neither Party shall be liable for any delay or failure to
                      perform their obligations (except payment of money, if
                      any) under this Agreement if such delay or failure is due
                      to events or circumstances beyond that Party’s reasonable
                      control and without that Party’s fault or negligence. Such
                      events may include, but are not limited to: natural
                      disasters (e.g., earthquakes, hurricanes, floods), fire or
                      other accidents, acts of God, epidemic or pandemic events,
                      war, civil unrest, terrorism, government acts or orders,
                      labour strikes or lockouts, interruptions of
                      transportation or utilities, or widespread technological
                      or communication failures (“Force Majeure Events”).
                    </p>
                    <p>
                      <span className="font-bold">
                        20.2 Notice of Force Majeure:
                      </span>{" "}
                      The Party affected by a Force Majeure Event shall promptly
                      notify the other Party in writing of the event, describing
                      the nature of the event and its expected impact on
                      performance. The affected Party shall make reasonable
                      efforts to mitigate the effects of the Force Majeure Event
                      and to resume full performance as soon as is reasonably
                      practicable.
                    </p>
                    <p>
                      <span className="font-bold">
                        20.3 Temporary Suspension:
                      </span>{" "}
                      The obligations of the affected Party (other than
                      confidentiality, data protection, and intellectual
                      property obligations, which are generally not suspended by
                      force majeure) shall be temporarily suspended to the
                      extent and for the duration that performance is prevented
                      by the Force Majeure Event. The timeline for performance
                      shall be extended for a period equal to the time lost due
                      to the event, without penalty.
                    </p>
                    <p>
                      <span className="font-bold">
                        20.4 Right to Terminate:
                      </span>{" "}
                      If a Force Majeure Event persists for an extended period
                      (e.g., more than [60] consecutive days) such that one or
                      both Parties are unable to fulfil a material part of their
                      obligations, either Party may terminate this Agreement by
                      giving written notice to the other. In such case, neither
                      Party shall be deemed in breach for the failure to perform
                      due to the force majeure, but the Volunteer will still be
                      entitled to reimbursement of any outstanding pre-approved
                      expenses incurred prior to termination, and must still
                      return any Confidential Information or property as
                      required.
                    </p>
                  </div>
                </section>
                <p>
                  <span className="font-bold">Acknowledgement:</span> The
                  Volunteer acknowledges that they have read and understood this
                  Agreement (and had the opportunity to seek clarification or
                  independent advice if desired) before signing. By signing
                  below, each Party indicates their acceptance of and agreement
                  to all of the above terms.
                </p>
                <div>
                  <i>
                    This Agreement is signed by the Parties as of the date first
                    written above:
                  </i>
                </div>
                <AgreementSection />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
