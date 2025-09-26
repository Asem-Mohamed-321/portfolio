import { HashLink } from "react-router-hash-link";
import { Link } from "react-router";

export const Footer = () => {
  return (
    <footer className=" bg-[rgb(32, 32, 32)] border-t border-white/20 text-white py-3 mt-10">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        
        <p className="text-sm text-gray-400">
          © 2025 Asem Mohamed. All rights reserved.
        </p>

        <div className="flex space-x-4 text-sm">
          <HashLink smooth to="/#projects" className="hover:underline">Projects</HashLink>
          <Link to='/contact' href="#contact" className="hover:underline">Contact</Link>
          <HashLink smooth to="#" className="hover:underline">Top ↑</HashLink>
        </div>
      </div>
    </footer>
  );
};
