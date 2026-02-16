import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Trophy, 
  Globe2, 
  Heart,
  Laptop,
  Shield
} from 'lucide-react'

const WhyChooseUs = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const reasons = [
    {
      icon: GraduationCap,
      title: 'Academic Excellence',
      description: 'Rigorous curriculum aligned with international standards',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Users,
      title: 'Small Class Sizes',
      description: 'Personalized attention with optimal teacher-student ratios',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Globe2,
      title: 'Global Perspective',
      description: 'Prepare students for an interconnected world',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Laptop,
      title: 'Modern Facilities',
      description: 'State-of-the-art labs, libraries, and technology',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Trophy,
      title: 'Co-Curricular Activities',
      description: 'Sports, arts, and clubs for well-rounded development',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: BookOpen,
      title: 'Cambridge Curriculum',
      description: 'Internationally recognized qualifications',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Heart,
      title: 'Pastoral Care',
      description: 'Supportive environment focused on student wellbeing',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: Shield,
      title: 'Safe Environment',
      description: 'Secure campus with comprehensive safety measures',
      color: 'bg-indigo-100 text-indigo-600',
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-accent/10 text-accent-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Why Choose ISS
          </div>
          <h2 className="section-heading mb-4">
            Excellence in Every Aspect
          </h2>
          <p className="section-subheading mx-auto">
            Discover what makes International School of Studies the preferred choice for families seeking world-class education
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-6 hover:scale-105 cursor-pointer group"
            >
              <div className={`w-14 h-14 ${reason.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <reason.icon size={28} />
              </div>
              <h3 className="font-display font-semibold text-xl text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
