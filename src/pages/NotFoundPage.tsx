import { Link } from 'react-router-dom';
import Section from '../components/Section';

export default function NotFoundPage() {
  return (
    <Section id="not-found" title="Page Not Found">
      <p>
        There is nothing at this address. <Link to="/">Back to the home page</Link>.
      </p>
    </Section>
  );
}
