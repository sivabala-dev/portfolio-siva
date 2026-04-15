import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-center items-center py-4 fixed top-0 left-0 w-full backdrop-blur-md">

      <ul className="flex gap-8 text-xl">

        <li>
           <Link to="/" className="hover:text-blue-400">
            Home
          </Link>
        </li>

        <li>
           <Link to="/about" className="hover:text-blue-400">
            About
          </Link>
        </li>
         <li>
           <Link to="/projects" className="hover:text-blue-400">
            Project
          </Link>
        </li>
         <li>
           <Link to="/contact" className="hover:text-blue-400">
            Contact
          </Link>
        </li>

        

      </ul>

    </nav>
  );
}

export default Navbar;