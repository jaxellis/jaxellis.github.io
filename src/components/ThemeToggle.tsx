import { useRef, useState } from 'react';
import { FiCheck, FiSun, FiCircle, FiMoon } from 'react-icons/fi';

const themes = [
  { id: 'amoled', name: 'Black', icon: FiCircle },
  { id: 'dark', name: 'Dark', icon: FiMoon },
  { id: 'light', name: 'Light', icon: FiSun },
];

export default function ThemeToggle() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const current =
    typeof document !== 'undefined' && document.documentElement.dataset.theme;

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function changeTheme(id: string) {
    document.documentElement.setAttribute('data-theme', id);
    try {
      localStorage.setItem('theme', id);
    } catch {
      // The theme still works when storage is disabled.
    }
    close();
  }

  return (
    <div
      className="theme-switcher"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') close();
      }}
    >
      <button
        className="icon-button"
        ref={trigger}
        aria-label="Change theme"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <FiSun />
      </button>
      {open && (
        <div className="theme-options">
          {themes.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              aria-pressed={current === id}
              onClick={() => changeTheme(id)}
            >
              <Icon /> {name} {current === id && <FiCheck />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
