import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

const sections = ['Home', 'Projects', 'About', 'Skills'];

export default function Header() {
  const [active, setActive] = useState('Home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const targets = sections.map((label) =>
      document.getElementById(label.toLowerCase())
    );
    function updateSection() {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const index = atBottom
        ? sections.length - 1
        : targets.findLastIndex(
            (target) =>
              target &&
              target.getBoundingClientRect().top <=
                Math.min(210, window.innerHeight * 0.35)
          );
      setActive(sections[Math.max(0, index)]);
    }

    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
    };
  }, []);

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          document.getElementById('nav-trigger')?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="container header-inner">
        <a
          className="monogram"
          href="#home"
          aria-label="John Ellis home"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 57 32" fill="currentColor" aria-hidden="true">
            <path d="M10 0h19l-6 22c-2 7-5 10-12 10H0l2-7h9c3 0 4-1 5-4l4-14H8zM34 0h23l-2 7H39l-1.5 5.5H52l-2 7H35.5L34 25h16l-2 7H25z" />
          </svg>
        </a>
        <button
          id="nav-trigger"
          className="icon-button nav-trigger"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav
          aria-label="Main"
          id="navigation"
          className={open ? 'expanded' : ''}
        >
          {sections.map((section) => (
            <a
              key={section}
              href={'#' + section.toLowerCase()}
              aria-current={section === active ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {section}
            </a>
          ))}
        </nav>
        <div className="header-actions" onFocus={() => setOpen(false)}>
          <ThemeToggle />
          <a
            className="button contact-button"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Get in touch <FiArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  );
}
