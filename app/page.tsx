import { AtAGlance } from "@/components/AtAGlance";
import { Differentiators } from "@/components/Differentiators";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MissedCalls } from "@/components/MissedCalls";
import { Pricing } from "@/components/Pricing";
import { Problem } from "@/components/Problem";
import { Process } from "@/components/Process";
import { Security } from "@/components/Security";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <MissedCalls />
        <Services />
        <Differentiators />
        <Process />
        <Security />
        <Pricing />
        <AtAGlance />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
