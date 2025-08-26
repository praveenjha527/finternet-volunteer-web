import BlurModal from "@/components/features/blur-modal";
import { PageLayout } from "../components/layout/page-layout";
import { VolunteerAgreementComplete } from "../components/sections/VolunteerAgreementComplete";

export default function VolunteerAgreementCompletePage() {
  return (
    <PageLayout>
      {/* <BlurModal>
        <VolunteerAgreementComplete />
      </BlurModal> */}
      <VolunteerAgreementComplete />
    </PageLayout>
  );
}
