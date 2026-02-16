import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import MegaMenu from '../components/MegaMenu'
import MobileMenu from '../components/MobileMenu'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setActiveMenu(null)
  }, [location])

  const menuItems = [
    {
      name: 'About',
      path: '/about',
      submenu: [
        { name: 'Mission & Vision', path: '/about#mission' },
        { name: 'Leadership', path: '/about#leadership' },
        { name: 'Our Values', path: '/about#values' },
        { name: 'History', path: '/about#history' },
      ],
    },
    {
      name: 'Academics',
      path: '/academics',
      submenu: [
        { name: 'Primary Years', path: '/academics#primary' },
        { name: 'Middle Years', path: '/academics#middle' },
        { name: 'O/A Levels', path: '/academics#oalevels' },
        { name: 'Faculty Directory', path: '/faculty' },
      ],
    },
    {
      name: 'Admissions',
      path: '/admissions',
      submenu: [
        { name: 'Apply Now', path: '/admissions' },
        { name: 'Fee Structure', path: '/fee-structure' },
        { name: 'Prospectus', path: '/resources' },
      ],
    },
    {
      name: 'Campus Life',
      path: '/achievements',
      submenu: [
        { name: 'Student Achievements', path: '/achievements' },
        { name: 'Media & Events', path: '/media-events' },
        { name: 'Resources', path: '/resources' },
      ],
    },
    {
      name: 'Contact',
      path: '/contact',
    },
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-900 text-white py-2 hidden md:block">
        <div className="container-custom">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <a href="tel:+92123456789" className="flex items-center space-x-2 hover:text-accent transition-colors">
                <Phone size={16} />
                <span>+92 123 456 789</span>
              </a>
              <a href="mailto:info@iss.edu.pk" className="flex items-center space-x-2 hover:text-accent transition-colors">
                <Mail size={16} />
                <span>info@iss.edu.pk</span>
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <span>Admissions Open for 2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-display text-2xl font-bold">ISS</span>
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-xl text-primary-900">
                  International School
                </div>
                <div className="text-xs text-gray-600 uppercase tracking-wider">
                  of Studies
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => item.submenu && setActiveMenu(item.name)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  {item.submenu ? (
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 font-medium transition-colors py-2">
                      <span>{item.name}</span>
                      <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}

                  {item.submenu && <MegaMenu items={item.submenu} isActive={activeMenu === item.name} />}
                </div>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link to="/admissions" className="btn-primary text-sm py-2 px-4">
                Apply Now
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} menuItems={menuItems} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  )
}

export default Header
