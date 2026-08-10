import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';
import { Experience } from '@/sections/Experience';
import { Education } from '@/sections/Education';
import { GitHubSection } from '@/sections/GitHubSection';
import { Contact } from '@/sections/Contact';

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Pular para o conteúdo
      </a>

      <Navbar />

      <main id="conteudo" className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <GitHubSection />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
