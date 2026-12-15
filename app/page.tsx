import { Calculator } from "@/components/marketing/calculator";
import { Compare } from "@/components/marketing/compare";
import { Faq } from "@/components/marketing/faq";
import { Features } from "@/components/marketing/features";
import { FinalCta } from "@/components/marketing/final-cta";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Pricing } from "@/components/marketing/pricing";
import { Providers } from "@/components/marketing/providers";
import { JsonLd } from "@/components/seo/json-ld";
import { homeJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <main id="main" className="overflow-x-clip">
      <Hero />
      <Compare />
      <HowItWorks />
      <Providers />
      <Features />
      <Calculator />
      <Pricing />
      <Faq />
      <FinalCta />
      <JsonLd data={homeJsonLd()} />
    </main>
  );
}
