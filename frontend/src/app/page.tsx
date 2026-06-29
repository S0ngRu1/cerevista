import { CtaBand } from "@/components/landing/cta-band";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { Testimonials } from "@/components/landing/testimonials";
import { WorkflowStages } from "@/components/landing/workflow-stages";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkflowStages />
      <Features />
      <Testimonials />
      <CtaBand />
    </>
  );
}
