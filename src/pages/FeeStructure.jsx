import { motion } from 'framer-motion'
import { useState } from 'react'
import SEO from '../components/SEO'
import { Check } from 'lucide-react'

const FeeStructure = () => {
  const [viewMode, setViewMode] = useState('annual')

  const feeData = [
    {
      level: 'Primary (Grades 1-6)',
      annual: 180000,
      term: 60000,
      includes: ['Books & Supplies', 'Activity Fee', 'Lunch Program'],
    },
    {
      level: 'Middle Years (Grades 7-9)',
      annual: 220000,
      term: 73000,
      includes: ['Books & Supplies', 'Lab Access', 'Activity Fee', 'Sports Program'],
    },
    {
      level: 'O Levels (Grades 10-11)',
      annual: 280000,
      term: 93000,
      includes: ['Cambridge Exam Fees', 'Books & Supplies', 'Lab Access', 'Career Counseling'],
    },
    {
      level: 'A Levels (Grades 12-13)',
      annual: 320000,
      term: 107000,
      includes: ['Cambridge Exam Fees', 'Books & Supplies', 'University Counseling', 'Research Labs'],
    },
  ]

  const formatCurrency = (amount) => {
    return `PKR ${amount.toLocaleString()}`
  }

  return (
    <>
      <SEO title="Fee Structure - International School of Studies" />
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Fee Structure</h1>
            <p className="text-xl text-gray-200">Transparent pricing for world-class education</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('annual')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  viewMode === 'annual' ? 'bg-primary-600 text-white' : 'text-gray-700'
                }`}
              >
                Annual Fees
              </button>
              <button
                onClick={() => setViewMode('term')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  viewMode === 'term' ? 'bg-primary-600 text-white' : 'text-gray-700'
                }`}
              >
                Per Term
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {feeData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card p-8"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">{item.level}</h3>
                    <p className="text-gray-600">Academic Year 2026</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <div className="text-4xl font-display font-bold text-primary-600">
                      {formatCurrency(viewMode === 'annual' ? item.annual : item.term)}
                    </div>
                    <p className="text-sm text-gray-500">{viewMode === 'annual' ? 'per year' : 'per term'}</p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Fee Includes:</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {item.includes.map((feature, i) => (
                      <li key={i} className="flex items-center space-x-2 text-gray-600">
                        <Check size={18} className="text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-xl p-8">
            <h3 className="font-display text-xl font-bold text-gray-900 mb-4">Payment Information</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Payment can be made in 3 installments per year</li>
              <li>• 10% sibling discount available for second child onwards</li>
              <li>• Financial aid available for deserving students</li>
              <li>• One-time admission fee: PKR 25,000 (non-refundable)</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default FeeStructure
