import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, ArrowRight, Image } from 'lucide-react'
import scienceImg from '../../public/assets/images/event-science.jpg'
import sportsImg from '../../public/assets/images/event-sports.jpg'
import nationalImg from '../../public/assets/images/event-national.jpg'


const NewsEventsPreview = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const events = [
    {
      title: 'Annual Science Fair 2026',
      date: 'March 15, 2026',
      category: 'Academic',
      description: 'Students showcase innovative projects and scientific discoveries in our annual celebration of STEM excellence.',
      image: scienceImg,
    },
    {
      title: 'Spring Sports Day',
      date: 'March 22, 2026',
      category: 'Sports',
      description: 'A day of athletic competition, teamwork, and school spirit across all age groups.',
      image: sportsImg,
    },
    {
      title: 'International Cultural Festival',
      date: 'April 5, 2026',
      category: 'Cultural',
      description: 'Celebrating diversity with performances, food, and activities from around the world.',
      image: nationalImg,
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-28 bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Upcoming Events
            </div>
            <h2 className="section-heading mb-4">
              What's Happening at ISS
            </h2>
            <p className="section-subheading">
              Stay connected with our vibrant school community
            </p>
          </div>
          <Link
            to="/media-events"
            className="hidden md:inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700"
          >
            <span>View All Events</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
  <img
    src={event.image}
    alt={event.title}
    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
  />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar size={16} className="mr-2" />
                  <span>{event.date}</span>
                </div>

                <h3 className="font-display font-bold text-xl text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {event.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {event.description}
                </p>

                <div className="flex items-center text-primary-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  <span>Read More</span>
                  <ArrowRight size={16} className="ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8 md:hidden"
        >
          <Link to="/media-events" className="btn-primary inline-flex items-center space-x-2">
            <span>View All Events</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default NewsEventsPreview
