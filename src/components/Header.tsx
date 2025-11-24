import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="py-6 px-4 md:px-8 lg:px-12">
      <nav className="flex justify-between items-center">
        <Link to="/" className="text-xl font-light">
          Your Name
        </Link>
        <div className="flex space-x-6">
          <Link to="/work" className="hover:text-gray-600 transition-colors">Work</Link>
          <Link to="/about" className="hover:text-gray-600 transition-colors">About</Link>
          <Link to="/contact" className="hover:text-gray-600 transition-colors">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
