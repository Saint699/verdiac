"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ImpactSection } from "@/components/ImpactSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ArticlesSection } from "@/components/ArticlesSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { FooterSection } from "@/components/FooterSection";
import { DetailModals, type ModalState } from "@/components/DetailModals";

export default function HomePage() {
  const [modal, setModal] = useState<ModalState>({ type: "none" });

  return (
    <main className="min-h-screen w-full bg-white">
      <Navbar onGetInvolved={() => setModal({ type: "involved" })} />
      <HeroSection />
      <SolutionsSection
        onSelectSolution={(item) => setModal({ type: "solution", item })}
      />
      <ImpactSection />
      <ProjectsSection
        onSelectProject={(item) => setModal({ type: "project", item })}
      />
      <ArticlesSection
        onSelectArticle={(item) => setModal({ type: "article", item })}
      />
      <CtaBannerSection
        onGetInvolved={() => setModal({ type: "involved" })}
      />
      <FooterSection />
      <DetailModals
        modal={modal}
        onClose={() => setModal({ type: "none" })}
        onGetInvolved={() => setModal({ type: "involved" })}
      />
    </main>
  );
}
