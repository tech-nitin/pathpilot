

import InternshipEvaluator from "@/components/eavluator/intership-evaluator";
import Background from "@/components/layout/background";

import Footer from "@/components/layout/footer";

import Hero from "@/components/layout/hero";

import HowItWorks from "@/components/layout/how-it-works";

import Navbar from "@/components/layout/navbar";

import ScrollProgress from "@/components/layout/scroll-progress";

import Reveal from "@/components/shared/reveal";

import BackToTop from "@/components/layout/back-to-top";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050816] text-white">

      <ScrollProgress />

      <Background />

      <Navbar />

      <Hero />

      <Reveal>
        <HowItWorks />
      </Reveal>

      <Reveal>
        <InternshipEvaluator />
      </Reveal>

      <div className="mx-auto max-w-7xl px-6">
        <div className="border-t border-white/10" />
      </div>

      <BackToTop />

      <Reveal>
        <Footer />
      </Reveal>

    </main>
  );
}