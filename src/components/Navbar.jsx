import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo */}
          <div className="shrink-0">
            <h1 className="text-2xl font-bold bg-blue-500 bg-clip-text text-transparent cursor-pointer">

            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="/">
                <h1 className="text-2xl font-bold bg-blue-500 bg-clip-text text-transparent cursor-pointer">
                  برنامج الرواتب
                </h1></a>
              {/* <NavLink to='/'
                className={({ isActive }) => `relative px-4 py-2 text-sm font-medium transition-all duration-300
                ${isActive 
                  ? 'text-blue-700 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-blue-500' 
                  : 'text-gray-700 hover:text-blue-600'}
                `}
              >
                الذاتية
              </NavLink>

              <NavLink to='/about'
                className={({ isActive }) => `relative px-4 py-2 text-sm font-medium transition-all duration-300
                ${isActive 
                  ? 'text-blue-700 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-blue-500' 
                  : 'text-gray-700 hover:text-blue-600'}
                `}
              >
                سجل الدوام
              </NavLink>

              <NavLink to='/person'
                className={({ isActive }) => `relative px-4 py-2 text-sm font-medium transition-all duration-300
                ${isActive 
                  ? 'text-blue-700 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:rounded-full after:bg-blue-500' 
                  : 'text-gray-700 hover:text-blue-600'}
                `}
              >
                الراتب
              </NavLink> */}
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors duration-200"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen
          ? 'max-h-64 opacity-100 visible'
          : 'max-h-0 opacity-0 invisible overflow-hidden'
          }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50 border-t border-gray-200">
          {/* <NavLink
            to="/"
            className={({ isActive }) => `block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${isActive
              ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white shadow-md transform scale-105'
              : 'text-gray-700 hover:text-blue-600 hover:bg-white hover:shadow-sm'
              }`}
          >
            الذاتية
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => `block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${isActive
              ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white shadow-md transform scale-105'
              : 'text-gray-700 hover:text-blue-600 hover:bg-white hover:shadow-sm'
              }`}
          >
            سجل الدوام
          </NavLink>

          <NavLink
            to="/person"
            className={({ isActive }) => `block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${isActive
              ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white shadow-md transform scale-105'
              : 'text-gray-700 hover:text-blue-600 hover:bg-white hover:shadow-sm'
              }`}
          >
            الراتب
          </NavLink> */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
