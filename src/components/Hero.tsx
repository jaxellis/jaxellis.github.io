import { FiArrowDown } from 'react-icons/fi';
import SocialLinks from './SocialLinks';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div className="container">
        <div className="hero-copy">
          <h1 id="name">
            John Ellis<span>.</span>
          </h1>
          <p className="role">Frontend Developer</p>
          <p className="intro">
            I build open-source tools, custom themes, and web apps that make
            everyday tasks easier.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              View projects <FiArrowDown />
            </a>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
