import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // Check local storage or system preference on mount
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsLight(true);
      document.documentElement.classList.add('light');
    }
  }, []);

  const toggleTheme = () => {
    if (isLight) {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
      setIsLight(false);
    } else {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
      setIsLight(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-muted hover:text-primary hover:bg-white/10 transition-all active:scale-95 group"
      aria-label="Toggle Theme"
    >
      {isLight ? (
        <Moon size={20} className="group-hover:rotate-12 transition-transform" />
      ) : (
        <Sun size={20} className="group-hover:rotate-45 transition-transform" />
      )}
    </button>
  );
};

export default ThemeToggle;
