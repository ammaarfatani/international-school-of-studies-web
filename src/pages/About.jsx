import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SEO from '../components/SEO'
import { Target, Eye, Award, Users, BookOpen, Globe } from 'lucide-react'
import aboutHero from '../../public/assets/images/about-hero.png'
import principalImg from '../../public/assets/images/principal.jpg'


const About = () => {
  const missionRef = useRef(null)
  const isMissionInView = useInView(missionRef, { once: true, margin: "-100px" })

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'Striving for the highest standards in everything we do',
    },
    {
      icon: Users,
      title: 'Respect',
      description: 'Valuing diversity and treating everyone with dignity',
    },
    {
      icon: BookOpen,
      title: 'Integrity',
      description: 'Acting with honesty and strong moral principles',
    },
    {
      icon: Globe,
      title: 'Innovation',
      description: 'Embracing creativity and forward-thinking approaches',
    },
  ]

  const timeline = [
    { year: '2005', event: 'School Founded', description: 'ISS established with a vision for excellence' },
    { year: '2008', event: 'Cambridge Affiliation', description: 'Became authorized Cambridge examination center' },
    { year: '2012', event: 'New Campus', description: 'Expanded to state-of-the-art facilities' },
    { year: '2018', event: 'Award of Excellence', description: 'Recognized as top international school' },
    { year: '2023', event: '1500+ Students', description: 'Community grew to over 1500 students' },
    { year: '2026', event: 'Digital Innovation', description: 'Launched advanced learning platforms' },
  ]

  return (
    <>
      <SEO 
        title="About Us - International School of Studies"
        description="Learn about ISS's mission, vision, values, and our commitment to providing world-class education for over 20 years."
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28" >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              About ISS
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              For over two decades, we've been nurturing minds, building character, and preparing students for global success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section ref={missionRef} id="mission" className="py-20 md:py-28 bg-white" >
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="card p-8 md:p-10"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Target size={32} className="text-primary-600" />
              </div>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                To provide a world-class education that empowers students to become compassionate, confident, and capable global citizens who contribute positively to society.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are committed to academic excellence, character development, and fostering a lifelong love of learning in a safe and nurturing environment.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isMissionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card p-8 md:p-10"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Eye size={32} className="text-accent-dark" />
              </div>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                To be the leading international school recognized for excellence in education, innovation in teaching, and producing graduates who make meaningful contributions to the world.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We envision a future where every student discovers their potential and emerges as a leader equipped with the skills, knowledge, and values to thrive in an interconnected world.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Message */}
      <section id="leadership" className="py-20 md:py-28 bg-gray-50" >
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                <img
  src={principalImg}
  alt="Principal"
  className="w-full h-full object-cover"
/>

              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Message from the Principal
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Welcome to Our School Community
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Dear Parents and Students,
                </p>
                <p>
                  It is my privilege to welcome you to International School of Studies. As an institution committed to excellence, we believe that education extends far beyond textbooks and examinations. Our approach focuses on nurturing well-rounded individuals who are academically strong, emotionally intelligent, and socially responsible.
                </p>
                <p>
                  Our dedicated faculty, modern facilities, and comprehensive curriculum create an environment where students can explore their passions, challenge themselves, and grow into confident young adults ready to make their mark on the world.
                </p>
                <p>
                  We look forward to partnering with you in your child's educational journey.
                </p>
                <div className="pt-4">
                  <p className="font-semibold text-gray-900">Dr. Sarah Williams</p>
                  <p className="text-sm text-gray-500">Principal, International School of Studies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="values" className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-block bg-accent/10 text-accent-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Our Values
            </div>
            <h2 className="section-heading mb-4">
              Guiding Principles
            </h2>
            <p className="section-subheading mx-auto">
              The values that shape our community and guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-6 transform hover:scale-110 transition-transform">
                  <value.icon size={36} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="history" className="py-20 md:py-28 bg-gradient-to-br from-primary-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">
              Our Journey
            </h2>
            <p className="section-subheading mx-auto">
              Two decades of educational excellence and continuous growth
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 pb-12 border-l-2 border-primary-200 last:pb-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-primary-600 rounded-full -translate-x-[9px]"></div>
                <div className="card p-6">
                  <div className="text-2xl font-display font-bold text-accent mb-2">{item.year}</div>
                  <h3 className="font-semibold text-xl text-gray-900 mb-2">{item.event}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default About
