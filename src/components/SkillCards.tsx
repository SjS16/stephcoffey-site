import Section from './Section';
import { skillCards } from '../data/content';

export default function SkillCards() {
  return (
    <Section id="skills" title="What I Do">
      <div className="cards">
        {skillCards.map((card) => (
          <article className="card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
