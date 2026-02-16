import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Globe, Users, Target } from 'lucide-react'

const WelcomeSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Globe,
      title: 'Global Curriculum',
      description: 'International standards with Cambridge certification',
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Highly qualified educators dedicated to excellence',
    },
    {
      icon: Award,
      title: 'Academic Excellence',
      description: 'Proven track record of outstanding results',
    },
    {
      icon: Target,
      title: 'Holistic Development',
      description: 'Beyond academics - building character and skills',
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-28 bg-gray-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
  src='assets/images/banner.jpg'
  alt="International School Campus"
  className="w-full h-full object-cover"
/>
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-2xl -z-10"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Welcome to ISS
            </div>
            
            <h2 className="section-heading mb-6">
              Where Excellence Meets Innovation
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              For over two decades, International School of Studies has been at the forefront of educational excellence, 
              nurturing young minds to become confident, compassionate, and capable global citizens.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our commitment to academic rigor, combined with a focus on character development and holistic growth, 
              ensures that every student receives an education that prepares them not just for exams, but for life.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WelcomeSection
