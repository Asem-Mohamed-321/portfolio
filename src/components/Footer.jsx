import { HashLink } from "react-router-hash-link";
import { Link } from "react-router";

export const Footer = ({statment , links}) => {
  return (
    <footer className=" bg-[rgb(32, 32, 32)] border-t dark:border-white/20 border-black/20 dark:text-white text-black py-3 mt-10">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        
        <p className="text-sm dark:text-gray-400 text-gray-500">
          {statment}
        </p>

        <div className="flex space-x-4 text-sm">
          {
            links.map((link,index)=>{
              if(link.hashlink) return <HashLink smooth to={link.to} className="hover:underline" key={index}>{link.display}</HashLink>
              else return <Link to={link.to} className="hover:underline" key={index}>{link.display}</Link>
            })
          }
          <HashLink smooth to="#" className="hover:underline">Top ↑</HashLink>
        </div>
      </div>
    </footer>
  );
};
