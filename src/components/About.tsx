import Section from './Section';
import { aboutParagraphs } from '../data/content';

export default function About() {
  return (
    <Section id="about" title="About">
      {aboutParagraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </Section>
  );
}
