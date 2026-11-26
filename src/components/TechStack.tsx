import Section from './Section';
import { techStack } from '../data/content';

export default function TechStack() {
  return (
    <Section id="stack" title="Tech Stack">
      {techStack.map((group) => (
        <div className="stack-group" key={group.title}>
          <h3>{group.title}</h3>
          <div className="chips">
            {group.items.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
