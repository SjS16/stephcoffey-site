import Hero from '../components/Hero';
import StatsRow from '../components/StatsRow';
import SkillCards from '../components/SkillCards';
import WorkSection from '../components/WorkSection';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsRow />
      <SkillCards />
      <WorkSection />
      <Contact />
    </>
  );
}
