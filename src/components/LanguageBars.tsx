import { languages } from '../data/content';

export default function LanguageBars() {
  return (
    <div className="languages">
      <h3>What my code is written in</h3>
      {languages.map((language) => (
        <div className="language" key={language.name}>
          <div className="language-row">
            <span>{language.name}</span>
            <span className="language-percent">{language.percent}%</span>
          </div>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${language.percent}%` }} />
          </div>
        </div>
      ))}
      <p className="languages-note">From my public GitHub</p>
    </div>
  );
}
