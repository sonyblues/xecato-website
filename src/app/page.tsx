import Cta from "@/components/Cta";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Approach from "@/components/home/Approach";
import FeaturedProject from "@/components/home/FeaturedProject";
import InsightsTeaser from "@/components/home/InsightsTeaser";
import Philosophy from "@/components/home/Philosophy";
import SolutionsGrid from "@/components/home/SolutionsGrid";
import WhoWeAre from "@/components/home/WhoWeAre";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <FeaturedProject />
      <SolutionsGrid />
      <Philosophy />
      <Approach />
      <Partners />
      <InsightsTeaser />
      <Cta />
    </>
  );
}
