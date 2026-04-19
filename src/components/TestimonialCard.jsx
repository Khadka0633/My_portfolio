import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

export default function TestimonialCard({ name, role, company, text, avatar, rating = 5, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow duration-300"
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <FiStar key={i} size={14} className="fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5 italic">
        "{text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-100 dark:ring-primary-900"
        />
        <div>
          <p className="font-semibold text-gray-900 dark:text-white text-sm">{name}</p>
          <p className="text-xs text-gray-400">
            {role} · {company}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
