import { skills } from '../data/skills';

export default function Skills() {
  return (
    <section className="container section split" id="skills">
      <h2>Skills</h2>
      <div className="skills-list">
        {skills.map(({ title, items }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className="tags">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
