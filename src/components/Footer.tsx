import { profile } from '../data/content';

export default function Footer() {
  return (
    <footer>
      <p>
        © {new Date().getFullYear()} {profile.name} · Fernie, BC
      </p>
    </footer>
  );
}
