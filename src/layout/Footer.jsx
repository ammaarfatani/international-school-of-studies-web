import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-display text-xl font-bold">ISS</span>
              </div>
              <div className="font-display font-bold text-lg">
                International School<br />of Studies
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Nurturing global citizens through academic excellence, innovation, and character development since 2005.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/academics" className="text-gray-300 hover:text-accent transition-colors">Academics</Link></li>
              <li><Link to="/faculty" className="text-gray-300 hover:text-accent transition-colors">Faculty</Link></li>
              <li><Link to="/achievements" className="text-gray-300 hover:text-accent transition-colors">Achievements</Link></li>
              <li><Link to="/media-events" className="text-gray-300 hover:text-accent transition-colors">Events</Link></li>
              <li><Link to="/resources" className="text-gray-300 hover:text-accent transition-colors">Resources</Link></li>
            </ul>
          </div>

          {/* Admissions */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Admissions</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/admissions" className="text-gray-300 hover:text-accent transition-colors">Apply Online</Link></li>
              <li><Link to="/fee-structure" className="text-gray-300 hover:text-accent transition-colors">Fee Structure</Link></li>
              <li><Link to="/resources" className="text-gray-300 hover:text-accent transition-colors">Download Prospectus</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">Schedule a Visit</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-accent flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">
                  123 Education Avenue,<br />
                  Karachi, Sindh 75500<br />
                  Pakistan
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-accent" />
                <a href="tel:+92123456789" className="text-gray-300 hover:text-accent transition-colors">
                  +92 123 456 789
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-accent" />
                <a href="mailto:info@iss.edu.pk" className="text-gray-300 hover:text-accent transition-colors">
                  info@iss.edu.pk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} International School of Studies. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
              <Link to="/sitemap" className="hover:text-accent transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
