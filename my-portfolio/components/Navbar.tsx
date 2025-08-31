import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed w-full bg-gray-900 text-white px-6 py-4 flex justify-between shadow-md z-50">
      <h1 className="font-bold text-xl">Hari Krishna</h1>
      <ul className="flex gap-6">
        <li><a href="#about" className="hover:text-blue-400">About</a></li>
        <li><a href="#skills" className="hover:text-blue-400">Skills</a></li>
        <li><a href="#experience" className="hover:text-blue-400">Experience</a></li>
        <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
        <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
