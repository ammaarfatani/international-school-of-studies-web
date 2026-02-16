import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, BookOpen } from 'lucide-react'

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="min-h-[600px] md:min-h-[700px] flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-20">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2 mb-6"
              >
                <Calendar size={18} className="text-accent" />
                <span className="text-sm font-medium">Admissions Open for 2026</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              >
                Shaping
                <span className="block text-accent">Global Leaders</span>
                of Tomorrow
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-200 mb-8 leading-relaxed max-w-xl"
              >
                Experience world-class education that nurtures curiosity, builds character, and prepares students for global success.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/admissions" className="btn-accent inline-flex items-center justify-center space-x-2 group">
                  <span>Start Your Journey</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/contact" className="btn-secondary bg-white/10 border-white hover:bg-white hover:text-primary-900 inline-flex items-center justify-center space-x-2">
                  <BookOpen size={20} />
                  <span>Schedule a Visit</span>
                </Link>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20"
              >
                <div>
                  <div className="text-4xl font-display font-bold text-accent">20+</div>
                  <div className="text-sm text-gray-300 mt-1">Years Excellence</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-bold text-accent">1500+</div>
                  <div className="text-sm text-gray-300 mt-1">Students</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-bold text-accent">95%</div>
                  <div className="text-sm text-gray-300 mt-1">Success Rate</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Image/Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block relative"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent z-10"></div>
                {/* Placeholder for school image */}
                <img
  src='assets/images/campus-hero.jpg'
  alt="International School Campus"
  className="w-full h-full object-cover"
/>

              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-white text-gray-900 rounded-xl p-6 shadow-2xl max-w-xs"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen size={24} className="text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Cambridge Curriculum</div>
                    <div className="text-sm text-gray-600">Internationally recognized education pathway</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto">
          <path
            fill="#ffffff"
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  )
}

export default HeroSection
