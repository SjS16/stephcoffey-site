import Section from './Section';
import { contact, sidebarInfo } from '../data/content';

export default function Contact() {
  const linkButtons = sidebarInfo.filter((item) => item.href);
  return (
    <Section id="contact" title="Get in Touch">
      <p>{contact.blurb}</p>
      <div className="contact-buttons">
        <a className="button" href={`mailto:${contact.email}`}>
          Email me
        </a>
        <a className="button button-secondary" href="/Steph_Coffey_Resume.pdf" download>
          Resume (PDF)
        </a>
        {linkButtons.map((item) => (
          <a
            className="button button-secondary"
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
          >
            {item.label}
          </a>
        ))}
      </div>
    </Section>
  );
}
