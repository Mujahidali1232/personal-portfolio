import { useEffect } from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { GithubRepos } from "@/components/sections/GithubRepos";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Skills } from "@/components/sections/Skills";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { scrollToTopInstant, useDocumentMeta } from "@/hooks/use-portfolio";

export default function Home() {
  useDocumentMeta({
    title: "Mujahid Ali — Full Stack Developer | React, Next.js & Laravel",
    description:
      "Mujahid Ali is a Full Stack Developer from Pakistan building modern, scalable, responsive web applications with React, Next.js, TypeScript, Laravel, PHP and MySQL. Open to remote roles and international projects.",
  });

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
      <About />
      <FeaturedWork />
      <Work />
      <GithubRepos />
      <CaseStudies />
      <Skills />
      <Services />
      <Experience />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
