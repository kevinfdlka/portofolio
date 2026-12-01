"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSkillsSection } from "@/components/AboutSkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { BiodataSection } from "@/components/BiodataSection";
import { Footer } from "@/components/Footer";

export function PortfolioHome() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
        <BiodataSection />
      </main>
      <Footer />
    </div>
  );
}
