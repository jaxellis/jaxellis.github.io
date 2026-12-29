import { FiArrowUpRight } from 'react-icons/fi';
import { socialLinks } from '../data/socials';

export default function SocialLinks({ labels = false }) {
  return (
    <div className="social-links">
      {socialLinks.map(({ name, url, icon: Icon }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
        >
          <Icon />
          {labels && (
            <>
              {name}
              <FiArrowUpRight />
            </>
          )}
        </a>
      ))}
    </div>
  );
}
