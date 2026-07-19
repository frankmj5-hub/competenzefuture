import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Solution } from "@/components/sections/solution";
import { Authority } from "@/components/sections/authority";
import { WhoIs } from "@/components/sections/who-is";
import { Modules } from "@/components/sections/modules";
import { HowItWorks } from "@/components/sections/how-it-works";
import { StageCompanies } from "@/components/sections/stage-companies";
import { WhoFor } from "@/components/sections/who-for";
import { Contexts } from "@/components/sections/contexts";
import { Testimonials } from "@/components/sections/testimonials";
import { CourseInfoCard } from "@/components/sections/course-info-card";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <WhoIs />
      <Authority />
      <Modules />
      <HowItWorks />
      <StageCompanies />
      <WhoFor />
      <Contexts />
      <Testimonials />
      <CourseInfoCard />
      <Faq />
      <FinalCta />
    </>
  );
}
