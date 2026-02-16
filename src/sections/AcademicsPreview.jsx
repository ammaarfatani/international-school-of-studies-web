import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Microscope, GraduationCap } from 'lucide-react'

const AcademicsPreview = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const programs = [
    {
      icon: BookOpen,
      title: 'Primary Years',
      age: 'Ages 5-11',
      description: 'Foundation stage focusing on creativity, exploration, and building strong fundamentals through play-based and structured learning.',
      highlights: ['Creative Learning', 'Foundation Skills', 'Character Building'],
      color: 'from-blue-500 to-blue-600',
      image: 'primary',
    },
    {
      icon: Microscope,
      title: 'Middle Years',
      age: 'Ages 11-16',
      description: 'Comprehensive curriculum developing critical thinking, independence, and preparing students for advanced academic challenges.',
      highlights: ['Critical Thinking', 'STEM Focus', 'Leadership Skills'],
      color: 'from-purple-500 to-purple-600',
      image: 'middle',
    },
    {
      icon: GraduationCap,
      title: 'O/A Levels',
      age: 'Ages 16-18',
      description: 'Cambridge International curriculum preparing students for university and beyond with globally recognized qualifications.',
      highlights: ['Cambridge Certified', 'University Prep', 'Global Recognition'],
      color: 'from-green-500 to-green-600',
      image: 'senior',
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-28 bg-gradient-to-br from-primary-50 to-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Academic Programs
          </div>
          <h2 className="section-heading mb-4">
            Journey of Learning Excellence
          </h2>
          <p className="section-subheading mx-auto">
            From foundation to university preparation, our comprehensive programs nurture every stage of your child's educational journey
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="card overflow-hidden h-full flex flex-col">
                {/* Image Header */}
                <div className={`relative h-48 bg-gradient-to-br ${program.color} overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <program.icon size={64} className="mx-auto mb-2 opacity-90" />
                      <p className="text-sm opacity-75">Program Image Placeholder</p>
                    </div>
                  </div>
                  
                  {/* Age Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-sm font-semibold text-gray-900">{program.age}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    {program.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {program.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link
                    to="/academics"
                    className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 group-hover:translate-x-1 transition-all"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link to="/academics" className="btn-primary inline-flex items-center space-x-2">
            <span>Explore All Programs</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default AcademicsPreview
