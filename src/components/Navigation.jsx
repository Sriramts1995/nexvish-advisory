import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white border-b-2 border-nexvish-green sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-nexvish-green">Nexvish Advisory</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-nexvish-green font-medium transition">
              Home
            </Link>
            <Link to="/services" className="text-gray-700 hover:text-nexvish-green font-medium transition">
              Services
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-nexvish-green font-medium transition">
              About Us
            </Link>
            <Link to="/feedback" className="text-gray-700 hover:text-nexvish-green font-medium transition">
              Feedback
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-nexvish-green font-medium transition">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-nexvish-green"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              to="/"
              className="block px-4 py-2 text-gray-700 hover:bg-nexvish-light rounded"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/services"
              className="block px-4 py-2 text-gray-700 hover:bg-nexvish-light rounded"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/about"
              className="block px-4 py-2 text-gray-700 hover:bg-nexvish-light rounded"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/feedback"
              className="block px-4 py-2 text-gray-700 hover:bg-nexvish-light rounded"
              onClick={() => setIsOpen(false)}
            >
              Feedback
            </Link>
            <Link
              to="/contact"
              className="block px-4 py-2 text-gray-700 hover:bg-nexvish-light rounded"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
