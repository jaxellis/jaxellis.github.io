import { FiArrowUp } from 'react-icons/fi';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="section-heading">
          <h2>Get in touch</h2>
          <SocialLinks labels />
        </div>
        <div className="copyright">
          <small>
            &copy; {new Date().getFullYear()} John Ellis. All rights reserved.
          </small>
          <a href="#home">
            Back to top <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
