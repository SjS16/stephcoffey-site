import type { WorkItemData } from '../data/content';

export default function WorkItem({ title, body }: WorkItemData) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}
