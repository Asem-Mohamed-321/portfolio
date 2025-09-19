import { HashLink } from "react-router-hash-link";

export const Footer = () => {
  return (
    <footer className="bg-[rgb(32, 32, 32)] border-t border-white/20 text-white py-3 mt-10">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        
        <p className="text-sm text-gray-400">
          © 2025 Asem Mohamed. All rights reserved.
        </p>

        <div className="flex space-x-4 text-sm">
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <HashLink smooth to="#" className="hover:underline">Top ↑</HashLink>
        </div>
      </div>
    </footer>
  );
};
