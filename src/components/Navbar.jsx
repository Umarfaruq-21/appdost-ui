import { useState } from "react";
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-white dark:bg-gray-900 shadow-md fixed top-0 w-full z-50 transition">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">AppDost+</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-gray-700 dark:text-gray-200 font-medium">
        <li><a href="#home" className="hover:text-blue-500">Home</a></li>
        <li><a href="#features" className="hover:text-blue-500">Features</a></li>
        <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
      </ul>

      {/* Icons */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button onClick={toggleTheme}>
          {darkMode ? (
            <SunIcon className="w-6 h-6 text-yellow-400" />
          ) : (
            <MoonIcon className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          )}
        </button>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          {open ? (
            <XMarkIcon className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          ) : (
            <Bars3Icon className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col items-center py-6 gap-4 md:hidden">
          <li><a href="#home" className="hover:text-blue-500">Home</a></li>
          <li><a href="#features" className="hover:text-blue-500">Features</a></li>
          <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
        </ul>
      )}
    </nav>
  );
}
