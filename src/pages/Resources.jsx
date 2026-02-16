import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { FileText, Download, File } from 'lucide-react'

const Resources = () => {
  const resources = [
    { title: 'Academic Calendar 2026', type: 'PDF', size: '2.3 MB', icon: FileText },
    { title: 'School Prospectus', type: 'PDF', size: '5.1 MB', icon: FileText },
    { title: 'Fee Structure 2026', type: 'PDF', size: '850 KB', icon: File },
    { title: 'Admission Form', type: 'PDF', size: '1.2 MB', icon: FileText },
    { title: 'Parent Handbook', type: 'PDF', size: '3.4 MB', icon: FileText },
    { title: 'School Policies', type: 'PDF', size: '1.8 MB', icon: File },
  ]

  return (
    <>
      <SEO title="Resources - International School of Studies" />
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Resource Center</h1>
            <p className="text-xl text-gray-200">Download important documents, forms, and information</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card p-6 hover:scale-105 group"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <resource.icon size={28} className="text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold text-lg text-gray-900 mb-1">{resource.title}</h3>
                    <p className="text-sm text-gray-500 mb-3">{resource.type} • {resource.size}</p>
                    <button className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium text-sm">
                      <Download size={16} />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Resources
