import { useEffect } from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { GithubRepos } from "@/components/sections/GithubRepos";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { TechStack } from "@/components/sections/TechStack";
import { WhyMe } from "@/components/sections/WhyMe";
import { WhatIBuild } from "@/components/sections/WhatIBuild";
import { Skills } from "@/components/sections/Skills";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { scrollToTopInstant, useDocumentMeta } from "@/hooks/use-portfolio";
import { SEO } from "@/data/portfolio";

export default function Home() {
  useDocumentMeta(SEO);

  // Honour /#section links (e.g. arriving from a case study page).
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) {
      scrollToTopInstant();
      return;
    }
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <Hero />
      <CaseStudies />
      <About />
      <Work />
      <GithubRepos />
      <TechStack />
      <WhyMe />
      <WhatIBuild />
      <Skills />
      <Experience />
      <Services />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
