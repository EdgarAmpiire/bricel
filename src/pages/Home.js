import Hero from "../components/Hero";
import WorkGrid from "../components/WorkGrid";
import AboutStatement from "../components/AboutStatement";
import FeaturedProjects from "../components/FeaturedProjects";
import ServicesList from "../components/ServicesList";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import ClientLogoMarquee from "../components/ClientLogoMarquee";
import SiteFooter from "../components/SiteFooter";

export default function Home() {
  return (
    <div id="top" className="bg-bone">
      <Hero />
      <WorkGrid />
      <AboutStatement />
      <FeaturedProjects />
      <ServicesList />
      <WhyChooseUs />
      <Testimonials />
      <ClientLogoMarquee />
      <SiteFooter />
    </div>
  );
}
