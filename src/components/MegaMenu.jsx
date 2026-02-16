import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const MegaMenu = ({ items, isActive }) => {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-2xl border border-gray-100 overflow-hidden min-w-[200px] z-50"
        >
          <div className="py-2">
            {items.map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="block px-6 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MegaMenu
