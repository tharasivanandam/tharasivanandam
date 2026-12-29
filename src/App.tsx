import { lazy, Suspense, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/layout/ScrollProgress';
import Hero from './components/sections/Hero';
import ScrollToTop from './components/ui/ScrollToTop';

const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Education = lazy(() => import('./components/sections/Education'));
const Certifications = lazy(() => import('./components/sections/Certifications'));
const Contact = lazy(() => import('./components/sections/Contact'));

const sectionFallback = (
  <div className="mx-auto flex min-h-[240px] max-w-6xl items-center justify-center px-6 text-sm font-medium text-mid">
    Loading section...
  </div>
);

function App() {
  useEffect(() => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (!hash) return;

    const timeout = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 250);

    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <>
      <Helmet>
        <title>Thara Sivanandam | Cloud Security, Cybersecurity & GRC Portfolio</title>
        <meta
          name="description"
          content="Drexel M.S. Cybersecurity graduate (GPA 3.86) with graduate cloud security, risk assessment, network security and Python automation experience. F-1 OPT approved; eligible to apply for STEM OPT."
        />
        <meta property="og:title" content="Thara Sivanandam | Cloud Security Portfolio" />
        <meta
          property="og:description"
          content="Portfolio showcasing academic cloud security and compliance assessments, network security labs, Python and AI automation projects."
        />
        <meta property="og:url" content="https://tharasivanandam.github.io/tharasivanandam/" />
        <meta
          name="keywords"
          content="Cloud Security, Cybersecurity, AWS, Python, GRC, ISO 27001, NIST 800-53A, n8n, Westborough, F-1 OPT, Terraform"
        />
      </Helmet>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={sectionFallback}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
