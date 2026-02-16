import { motion } from 'framer-motion'
import { useState } from 'react'
import SEO from '../components/SEO'
import { Trophy, Award, Star, Filter } from 'lucide-react'

const Achievements = () => {
  const [selectedYear, setSelectedYear] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const years = ['all', '2026', '2025', '2024', '2023']
  const categories = ['all', 'Academic', 'Sports', 'Arts', 'Leadership']

  const achievements = [
  {
    studentName: 'Aisha Khan',
    achievement: 'Perfect Score in Cambridge A Levels',
    category: 'Academic',
    year: '2025',
    description: '4 A*s in Mathematics, Physics, Chemistry, and Economics',
    image: '/assets/images/achievements/aisha.jpg'
  },
  {
    studentName: 'Hamza Ahmed',
    achievement: 'National Science Olympiad Gold Medal',
    category: 'Academic',
    year: '2026',
    description: 'First place in national competition',
    image: '/assets/images/achievements/hamza.jpg'
  },
  {
    studentName: 'Sara Ali',
    achievement: 'Inter-School Football Champion',
    category: 'Sports',
    year: '2025',
    description: 'MVP of championship tournament',
    image: '/assets/images/achievements/sara.jpg'
  },
  {
    studentName: 'Ali Hassan',
    achievement: 'International Art Competition Winner',
    category: 'Arts',
    year: '2024',
    description: 'First prize in global youth art showcase',
    image: '/assets/images/achievements/ali.jpg'
  },
  {
    studentName: 'Maryam Sheikh',
    achievement: 'Young Leader Award',
    category: 'Leadership',
    year: '2026',
    description: 'Outstanding contribution to student council',
    image: '/assets/images/achievements/maryam.jpg'
  },
  {
    studentName: 'Usman Raza',
    achievement: 'Mathematics Competition Winner',
    category: 'Academic',
    year: '2025',
    description: 'Regional mathematics olympiad champion',
    image: '/assets/images/achievements/usman.jpg'
  },
]


  const filteredAchievements = achievements.filter(item => {
    const matchesYear = selectedYear === 'all' || item.year === selectedYear
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesYear && matchesCategory
  })

  const categoryColors = {
    Academic: 'bg-blue-100 text-blue-700',
    Sports: 'bg-green-100 text-green-700',
    Arts: 'bg-purple-100 text-purple-700',
    Leadership: 'bg-orange-100 text-orange-700',
  }

  return (
    <>
      <SEO 
        title="Student Achievements - International School of Studies"
        description="Celebrating excellence - discover the remarkable achievements of our students in academics, sports, arts, and leadership."
      />

      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Student Achievements
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Celebrating the excellence, dedication, and remarkable accomplishments of our students.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex items-center space-x-2 text-gray-600">
              <Filter size={20} />
              <span className="font-medium">Filter by:</span>
            </div>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="input-field sm:w-48"
            >
              {years.map(year => (
                <option key={year} value={year}>{year === 'all' ? 'All Years' : year}</option>
              ))}
            </select>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field sm:w-48"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAchievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="card group hover:scale-105"
              >
               <div className="aspect-square overflow-hidden">
  <img
    src={item.image}
    alt={item.studentName}
    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
  />
</div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${categoryColors[item.category]}`}>
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-500">{item.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-2">
                    {item.studentName}
                  </h3>
                  <p className="text-primary-600 font-semibold mb-2">{item.achievement}</p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Achievements
