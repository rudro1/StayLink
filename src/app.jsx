import { useState } from 'preact/hooks'
import preactLogo from './assets/preact.svg'
import viteLogo from '/vite.svg'
import './app.css'
import { useEffect } from 'react';

export function App() {
 
 const [theme, setTheme] = useState("light");

  // When theme changes, update the <html> tag
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };
  return (
    <>
      <nav className="p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-primary">My Website</h1>
      <button onClick={toggleTheme} className="btn btn-primary">
       <p className='text-secondary'> {theme === "light" ? "🌙 Dark" : "☀️ Light"}</p>
      </button>
    </nav>
      <p class="read-the-docs">
        Click on the Vite and Preact logos to learn more
      </p>
    </>
  )
}
