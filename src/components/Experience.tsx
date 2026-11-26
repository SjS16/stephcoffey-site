import Section from './Section';
import { experience, alsoLine } from '../data/content';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="timeline">
        {experience.map((item) => (
          <div className="timeline-item" key={item.range}>
            <span className="timeline-range">{item.range}</span>
            <div className="timeline-body">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="also-line">
        <span className="also-label">Also:</span> {alsoLine}
      </p>
    </Section>
  );
}
