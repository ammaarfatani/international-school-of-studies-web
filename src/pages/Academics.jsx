import { motion } from 'framer-motion'
import { useState } from 'react'
import SEO from '../components/SEO'
import { BookOpen, Microscope, GraduationCap, ChevronDown, Check } from 'lucide-react'

const Academics = () => {
  const [expandedProgram, setExpandedProgram] = useState('primary')

  const programs = [
    {
      id: 'primary',
      icon: BookOpen,
      title: 'Primary Years Programme',
      age: 'Ages 5-11 (Years 1-6)',
      color: 'from-blue-500 to-blue-600',
      overview: 'The Primary Years Programme lays the foundation for lifelong learning through inquiry-based education that nurtures curiosity and creativity.',
      curriculum: [
        'English Language & Literature',
        'Mathematics',
        'Science & Nature Studies',
        'Social Studies',
        'Islamic Studies / Ethics',
        'Urdu',
        'Art & Music',
        'Physical Education',
      ],
      highlights: [
        'Play-based learning for early years',
        'Focus on literacy and numeracy',
        'Character education and values',
        'Creative arts integration',
        'Regular assessments and feedback',
        'Parent-teacher collaboration',
      ],
    },
    {
      id: 'middle',
      icon: Microscope,
      title: 'Middle Years Programme',
      age: 'Ages 11-16 (Years 7-11)',
      color: 'from-purple-500 to-purple-600',
      overview: 'The Middle Years Programme develops critical thinking, independence, and prepares students for the challenges of advanced academic study.',
      curriculum: [
        'English Language & Literature',
        'Mathematics',
        'Sciences (Biology, Chemistry, Physics)',
        'Social Sciences',
        'Islamic Studies',
        'Urdu',
        'Computer Science',
        'Physical Education',
      ],
      highlights: [
        'Subject-specialist teachers',
        'Project-based learning',
        'Development of research skills',
        'Leadership opportunities',
        'STEM education focus',
        'Preparation for O Levels',
      ],
    },
    {
      id: 'oalevels',
      icon: GraduationCap,
      title: 'O & A Levels',
      age: 'Ages 16-18 (Years 12-14)',
      color: 'from-green-500 to-green-600',
      overview: 'Cambridge International O and A Levels provide globally recognized qualifications that open doors to top universities worldwide.',
      curriculum: [
        'Core: English, Mathematics, Sciences',
        'Humanities: Economics, Business, Sociology',
        'Languages: Urdu, Islamiyat',
        'Electives: Psychology, Computer Science, Art',
        'AS & A2 Level specializations',
        'University counseling program',
      ],
      highlights: [
        'Cambridge examination board',
        'Subject specialization',
        'University preparation',
        'Career guidance',
        'International recognition',
        'Advanced research projects',
      ],
    },
  ]

  return (
    <>
      <SEO 
        title="Academic Programs - International School of Studies"
        description="Explore our comprehensive academic programs from Primary Years to O/A Levels, offering Cambridge curriculum and world-class education."
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Academic Excellence
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              A comprehensive educational journey from Primary Years through to Cambridge O and A Levels, designed to unlock every student's potential.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">
              Our Academic Programmes
            </h2>
            <p className="section-subheading mx-auto">
              Choose the educational pathway that best suits your child's stage of learning
            </p>
          </div>

          <div className="space-y-6 max-w-5xl mx-auto">
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                id={program.id}
              >
                <div className="card overflow-hidden">
                  {/* Header */}
                  <button
                    onClick={() => setExpandedProgram(expandedProgram === program.id ? null : program.id)}
                    className="w-full p-6 md:p-8 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4 md:space-x-6">
                      <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${program.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <program.icon size={32} className="text-white" />
                      </div>
                      <div className="text-left">
                        <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 mb-1">
                          {program.title}
                        </h3>
                        <p className="text-gray-600 text-sm md:text-base">{program.age}</p>
                      </div>
                    </div>
                    <ChevronDown
                      size={28}
                      className={`text-gray-400 flex-shrink-0 transition-transform ${
                        expandedProgram === program.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Expanded Content */}
                  {expandedProgram === program.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-100"
                    >
                      <div className="p-6 md:p-8 space-y-8">
                        {/* Overview */}
                        <div>
                          <h4 className="font-semibold text-lg text-gray-900 mb-3">Overview</h4>
                          <p className="text-gray-600 leading-relaxed">{program.overview}</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                          {/* Curriculum */}
                          <div>
                            <h4 className="font-semibold text-lg text-gray-900 mb-4">Curriculum</h4>
                            <ul className="space-y-2">
                              {program.curriculum.map((subject, idx) => (
                                <li key={idx} className="flex items-start space-x-2 text-gray-600">
                                  <Check size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                                  <span>{subject}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Highlights */}
                          <div>
                            <h4 className="font-semibold text-lg text-gray-900 mb-4">Programme Highlights</h4>
                            <ul className="space-y-2">
                              {program.highlights.map((highlight, idx) => (
                                <li key={idx} className="flex items-start space-x-2 text-gray-600">
                                  <Check size={20} className="text-primary-500 flex-shrink-0 mt-0.5" />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-4">
              Beyond the Classroom
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-6">
              <h3 className="font-semibold text-xl text-gray-900 mb-3">Co-Curricular Activities</h3>
              <p className="text-gray-600 mb-4">
                Sports, arts, music, drama, and clubs that develop well-rounded individuals.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-xl text-gray-900 mb-3">Technology Integration</h3>
              <p className="text-gray-600 mb-4">
                Modern learning tools, smart classrooms, and digital resources enhance education.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-xl text-gray-900 mb-3">Assessment & Reporting</h3>
              <p className="text-gray-600 mb-4">
                Regular feedback, progress reports, and parent-teacher consultations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Academics
