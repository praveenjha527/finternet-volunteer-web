import { PageLayout } from "./components/layout/page-layout";
import { Hero } from "./components/sections/hero";

export default function HomePage() {
  return (
    <PageLayout>
      <>
        <div
          className="top-0 right-0 bottom-0 left-0 -z-10 absolute bg-[url('/LandingPageBackground.png')] bg-cover bg-no-repeat bg-center"
          aria-hidden="true"
        />
        <Hero />
      </>
    </PageLayout>
  );
}
