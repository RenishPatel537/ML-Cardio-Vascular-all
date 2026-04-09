"use client";

import LayoutShell from "@/components/LayoutShell";
import LandingSection from "@/components/LandingSection";
import AboutCVDSection from "@/components/AboutCVDSection";
import FeaturesInfoSection from "@/components/FeaturesInfoSection";
import PredictionForm from "@/components/PredictionForm";
import ModelsInfoSection from "@/components/ModelsInfoSection";
import ConfusionMatrixInfo from "@/components/ConfusionMatrixInfo";
import DisclaimerSection from "@/components/DisclaimerSection";

export default function Page() {
  return (
    <LayoutShell>
      <LandingSection />
      <AboutCVDSection />
      <FeaturesInfoSection />
      <PredictionForm />
      <ModelsInfoSection />
      <ConfusionMatrixInfo />
      <DisclaimerSection />
    </LayoutShell>
  );
}
