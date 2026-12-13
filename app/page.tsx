import PageVideos from "@/components/page-videos";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Process from "@/components/process";
import Achievements from "@/components/achievements";
import Why from "@/components/why";
import GithubShowcase from "@/components/github-showcase";
import Testimonials from "@/components/testimonials";
import Certifications from "@/components/certifications";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="relative z-10 bg-transparent">
      <PageVideos />
      <Navbar />
      <Hero />
      <div className="relative bg-transparent">
        <About />
        <Services />
        <Skills />
        <Projects />
        <Process />
        <Achievements />
        <Why />
        <GithubShowcase />
        <Testimonials />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
