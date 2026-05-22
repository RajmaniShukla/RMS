import {
  Hero, StatsBar, About, Experience, Projects,
  Skills, CodingProfiles, Achievements, Education, Contact,
} from "@/app/components/sections";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] transition-colors duration-300">
      <Hero />
      <StatsBar />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <CodingProfiles />
      <Achievements />
      <Education />
      <Contact />
    </main>
  );
}
