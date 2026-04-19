import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import SEO from '../components/SEO'
import GalleryItem from '../components/GalleryItem'

const categories = ['All', 'Web', 'Mobile', 'Design', 'Branding']

const projects = [
  { id: 1, src: 'https://picsum.photos/seed/proj1/600/600', alt: 'E-Commerce Platform',   category: 'Web',     tags: ['React', 'Node'] },
  { id: 2, src: 'https://picsum.photos/seed/proj2/600/600', alt: 'Fitness Tracking App',  category: 'Mobile',  tags: ['React Native'] },
  { id: 3, src: 'https://picsum.photos/seed/proj3/600/600', alt: 'SaaS Dashboard',         category: 'Web',     tags: ['Next.js', 'D3'] },
  { id: 4, src: 'https://picsum.photos/seed/proj4/600/600', alt: 'Brand Identity System', category: 'Branding',tags: ['Figma'] },
  { id: 5, src: 'https://picsum.photos/seed/proj5/600/600', alt: 'Finance Mobile App',    category: 'Mobile',  tags: ['Flutter'] },
  { id: 6, src: 'https://picsum.photos/seed/proj6/600/600', alt: 'Portfolio Website',     category: 'Web',     tags: ['React', 'Tailwind'] },
  { id: 7, src: 'https://picsum.photos/seed/proj7/600/600', alt: 'Design System',         category: 'Design',  tags: ['Figma', 'Storybook'] },
  { id: 8, src: 'https://picsum.photos/seed/proj8/600/600', alt: 'Restaurant Website',    category: 'Web',     tags: ['Next.js'] },
  { id: 9, src: 'https://picsum.photos/seed/proj9/600/600', alt: 'Crypto Dashboard',      category: 'Design',  tags: ['React', 'Chart.js'] },
]

export default function Gallery() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter((p) => p.category === active)

  return (
    <PageTransition>
      <SEO title="Gallery" description="A showcase of my web, mobile, and design projects." />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gray-50 dark:bg-gray-900 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-primary-500"
          >
            Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight"
          >
            My <span className="gradient-text">Creative Work</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 dark:text-gray-400"
          >
            A curated selection of projects across web, mobile, and design disciplines.
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === cat
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((item, i) => (
              <GalleryItem
                key={item.id}
                src={item.src}
                alt={item.alt}
                category={item.category}
                delay={i * 0.05}
              />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-20">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
