import { motion } from 'framer-motion'
import { useState } from 'react'
import SEO from '../components/SEO'
import { Search, Mail, User } from 'lucide-react'

const Faculty = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const departments = ['all', 'Primary', 'Middle School', 'O/A Levels', 'Administration']

  const facultyMembers = [
    {
      name: 'Dr. Sarah Williams',
      role: 'Principal',
      department: 'Administration',
      email: 'sarah.williams@iss.edu.pk',
      qualifications: 'PhD in Education, M.Ed',
    },
    {
      name: 'Mr. Ahmed Hassan',
      role: 'Head of Sciences',
      department: 'O/A Levels',
      email: 'ahmed.hassan@iss.edu.pk',
      qualifications: 'M.Sc Physics, B.Ed',
    },
    {
      name: 'Ms. Ayesha Khan',
      role: 'English Teacher',
      department: 'Middle School',
      email: 'ayesha.khan@iss.edu.pk',
      qualifications: 'M.A English Literature',
    },
    {
      name: 'Mr. John Smith',
      role: 'Mathematics Coordinator',
      department: 'O/A Levels',
      email: 'john.smith@iss.edu.pk',
      qualifications: 'M.Sc Mathematics',
    },
    {
      name: 'Ms. Fatima Ali',
      role: 'Primary Teacher',
      department: 'Primary',
      email: 'fatima.ali@iss.edu.pk',
      qualifications: 'B.Ed, Montessori Certified',
    },
    {
      name: 'Dr. Michael Brown',
      role: 'Science Teacher',
      department: 'Middle School',
      email: 'michael.brown@iss.edu.pk',
      qualifications: 'PhD Chemistry',
    },
    {
      name: 'Ms. Zainab Ahmed',
      role: 'Art Teacher',
      department: 'Primary',
      email: 'zainab.ahmed@iss.edu.pk',
      qualifications: 'BFA, M.A Education',
    },
    {
      name: 'Mr. David Lee',
      role: 'Computer Science',
      department: 'O/A Levels',
      email: 'david.lee@iss.edu.pk',
      qualifications: 'M.S Computer Science',
    },
  ]

  const filteredFaculty = facultyMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === 'all' || member.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  return (
    <>
      <SEO 
        title="Faculty Directory - International School of Studies"
        description="Meet our dedicated team of educators committed to excellence in teaching and student development."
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
              Our Faculty
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Meet our team of dedicated educators who bring passion, expertise, and commitment to every classroom.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50 sticky top-0 z-30 border-b border-gray-200">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-grow relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search faculty by name or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12 w-full"
              />
            </div>

            {/* Department Filter */}
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="input-field md:w-64"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          {filteredFaculty.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No faculty members found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFaculty.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="card group hover:scale-105"
                >
                  {/* Photo Placeholder */}
                  <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                    <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center">
                      <User size={48} className="text-primary-600" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="font-display font-bold text-lg text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary-600 font-medium text-sm mb-1">{member.role}</p>
                    <p className="text-gray-500 text-xs mb-3">{member.department}</p>
                    <p className="text-gray-600 text-xs mb-4">{member.qualifications}</p>
                    
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center space-x-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      <Mail size={16} />
                      <span>Contact</span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Faculty
