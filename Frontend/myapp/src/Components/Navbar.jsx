import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="bg-gray-900 text-white shadow-md">
      <nav className="container mx-auto flex justify-between items-center p-4">
        
        {/* Logo / Brand Name */}
        <div className="text-2xl font-bold">
          <Link to="/">MyApp</Link>
        </div>

        {/* Menu Links */}
        <ul className="flex space-x-6">
          <li>
            <Link 
              to="/" 
              className="hover:text-yellow-400 transition"
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/signin" 
              className="hover:text-yellow-400 transition"
            >
              Sign In
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
