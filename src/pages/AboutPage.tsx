import About from '../components/About';
import Experience from '../components/Experience';
import TechStack from '../components/TechStack';
import Section from '../components/Section';
import { beyondWorkParagraphs } from '../data/content';

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
      <TechStack />
      <Section id="beyond-work" title="Beyond Work">
        <div className="about-layout">
          <div>
            {beyondWorkParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <img
            className="about-photo"
            src="/about.jpg"
            alt="Steph on a boat in a fjord, toque on, big smile"
          />
        </div>
      </Section>
    </>
  );
}
