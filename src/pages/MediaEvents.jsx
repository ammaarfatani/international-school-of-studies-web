import { motion } from 'framer-motion'
import { useState } from 'react'
import SEO from '../components/SEO'
import { Image, Video, Calendar } from 'lucide-react'

const MediaEvents = () => {
  const [activeTab, setActiveTab] = useState('photos')

  const photos = Array(12).fill(null).map((_, i) => ({
  title: `Event Photo ${i + 1}`,
  category: i % 3 === 0 ? 'Academic' : i % 3 === 1 ? 'Sports' : 'Cultural',
  date: '2026-01-15',
  image: `/assets/images/gallery/photo${i + 1}.jpg`
}))



  return (
    <>
      <SEO title="Media & Events - International School of Studies" />
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Media & Events</h1>
            <p className="text-xl text-gray-200">Capturing moments and memories from our vibrant school community</p>
          </motion.div>
        </div>
      </section>

    

      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {photos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="card group overflow-hidden cursor-pointer"
              >
                <div className="aspect-square overflow-hidden cursor-pointer">
  <img
    src={photo.image}
    alt={photo.title}
    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
  />
</div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{photo.title}</h3>
                  <p className="text-sm text-gray-600">{photo.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default MediaEvents
