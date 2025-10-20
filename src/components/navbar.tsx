import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-gray-800">
          Harsh Sawaji
        </Link>
        <div className="hidden md:flex items-center space-x-4">
          <Link
            href="#about"
            className="text-gray-600 hover:text-gray-800 px-3 py-2"
          >
            About
          </Link>
          <Link
            href="#projects"
            className="text-gray-600 hover:text-gray-800 px-3 py-2"
          >
            Projects
          </Link>
          <Link
            href="#contact"
            className="text-gray-600 hover:text-gray-800 px-3 py-2 bg-gray-800 text-white rounded-md"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
