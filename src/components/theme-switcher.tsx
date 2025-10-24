import React, { useState, useEffect } from 'react';

const ThemeSwitcher: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Apply theme to document
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-20 right-6 z-50 w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg border border-gray-600"
      title={isDark ? "Chuyển sang sáng" : "Chuyển sang tối"}
    >
      {isDark ? (
        <span className="text-yellow-400 text-xl">☀️</span>
      ) : (
        <span className="text-blue-400 text-xl">🌙</span>
      )}
    </button>
  );
};

export default ThemeSwitcher;

