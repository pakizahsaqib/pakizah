import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/motion/page-transition";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { FAQ } from "@/components/sections/faq";

export default function Home() {
  return (
    <PageTransition>
      <Header />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <About />
        <Testimonials />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </PageTransition>
  );
}
