import { SiteHeader } from "@/components/site-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHome } from "@/components/landing/landing-home";

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col bg-[var(--rt-canvas)] text-[var(--rt-text)]">
      <SiteHeader />
      <LandingHome />
      <LandingFooter />
    </div>
  );
}
