import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogSection from "@/components/BlogSection";
import HeroDeal from "@/components/home/HeroDeal";
import DealTicker from "@/components/home/DealTicker";
import {
  ProblemSection, EnginesSection, MonetizationSection, HowItWorks, AIDeskSection, DifferentSection,
} from "@/components/home/StorySections";
import IndustrySimulator from "@/components/home/IndustrySimulator";
import { Reveal } from "@/components/home/Reveal";

const Index = () => (
  <div className="lm-page flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-grow">
      <HeroDeal />
      <DealTicker />
      <ProblemSection />
      <EnginesSection />
      <MonetizationSection />
      <HowItWorks />
      <AIDeskSection />
      <DifferentSection />
      <IndustrySimulator />
      <BlogSection />
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="lm-glass relative overflow-hidden px-8 py-16 text-center md:py-24">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-lm-accent/20 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-lm-warm/20 blur-3xl" />
            <h2 className="lm-h2 relative mx-auto max-w-3xl">Every idea deserves a fair, <em className="lm-shimmer">provable</em> deal.</h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lm-body">Join brands, creators, studios and law firms licensing IP across the world.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/auth?mode=signup" className="lm-btn">Get started <ArrowRight size={16} /></Link>
              <Link to="/docs" className="lm-btn-ghost">Learn more</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Index;
