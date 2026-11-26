import Section from './Section';
import WorkItem from './WorkItem';
import { workItems } from '../data/content';

export default function WorkSection() {
  return (
    <Section id="work" title="Selected Work">
      {workItems.map((item) => (
        <WorkItem key={item.title} {...item} />
      ))}
    </Section>
  );
}
