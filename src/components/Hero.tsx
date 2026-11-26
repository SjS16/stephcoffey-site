import { Link } from 'react-router-dom';
import { hero } from '../data/content';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>{hero.headline}</h1>
        <p className="hero-code">
          <code>&lt;code&gt; {hero.codeLine} &lt;/code&gt;</code>
        </p>
        <p className="hero-intro">{hero.intro}</p>
        <div className="hero-buttons">
          <Link className="button" to={hero.buttonHref}>
            {hero.buttonLabel}
          </Link>
          <a className="button button-secondary" href="/Steph_Coffey_Resume.pdf" download>
            Download resume
          </a>
        </div>
      </div>
      <img
        className="hero-photo"
        src="/library-mobile.png"
        alt="The Library app on mobile, showing the book collection and search"
      />
    </section>
  );
}
