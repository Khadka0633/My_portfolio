import { motion } from 'framer-motion'
import { FiDownload, FiAward, FiBookOpen, FiBriefcase } from 'react-icons/fi'
import PageTransition from '../components/PageTransition'
import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'

const skills = [
  { name: 'React / Next.js',  level: 95 },
  { name: 'TypeScript',       level: 88 },
  { name: 'Node.js / Express',level: 85 },
  { name: 'UI/UX Design',     level: 80 },
  { name: 'MongoDB / SQL',    level: 78 },
  { name: 'DevOps / CI-CD',   level: 70 },
]

const timeline = [
  {
    icon: FiBriefcase,
    year: '2023 – Present',
    title: 'Senior Frontend Developer',
    place: 'TechVentures Inc.',
    desc: 'Leading the frontend architecture for a SaaS platform serving 200k+ users.',
  },
  {
    icon: FiBriefcase,
    year: '2021 – 2023',
    title: 'Full-Stack Developer',
    place: 'Digital Agency',
    desc: 'Delivered 20+ client projects ranging from e-commerce to fintech dashboards.',
  },
  {
    icon: FiBookOpen,
    year: '2019 – 2021',
    title: 'Computer Science, B.Sc.',
    place: 'State University',
    desc: 'Graduated with First Class Honours. Specialised in Software Engineering.',
  },
  {
    icon: FiAward,
    year: '2019',
    title: 'Hackathon Winner',
    place: 'HackNation 2019',
    desc: 'First place out of 300 teams for an AI-powered health monitoring app.',
  },
]

function SkillBar({ name, level, delay }) {
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{name}</span>
        <span className="text-xs text-gray-400">{level}%</span>
      </div>
      <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
        />
      </div>
    </div>
  )
}

export default function About() {
  return (
    <PageTransition>
      <SEO title="About" description="Learn about my background, skills, and experience in web development and design." />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-primary-500">
              About Me
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Passionate about <span className="gradient-text">great software</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              Hi! I'm Alex — a full-stack developer with 5+ years of experience building
              digital products that are fast, accessible, and beautiful. I care deeply about
              the intersection of design and engineering.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
              Outside of code I enjoy photography, hiking, and contributing to open-source
              projects. I believe the best products come from empathy, curiosity, and
              relentless attention to detail.
            </p>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary-500/25"
            >
              <FiDownload size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-400 to-accent-500 rotate-6 opacity-30" />
              <img
                src="https://i.pravatar.cc/400?img=12"
                alt="Alex — developer portrait"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="Skills" title="What I Work With" />
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-6 max-w-4xl">
            {skills.map(({ name, level }, i) => (
              <SkillBar key={name} name={name} level={level} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <SectionTitle eyebrow="Journey" title="Experience & Education" />
          <div className="relative max-w-2xl">
            {/* Line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-700" />
            <div className="space-y-10">
              {timeline.map(({ icon: Icon, year, title, place, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-16"
                >
                  <div className="absolute left-0 w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-md shadow-primary-500/20">
                    <Icon size={18} className="text-white" />
                  </div>
                  <p className="text-xs font-medium text-primary-500 dark:text-primary-400 mb-1">{year}</p>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
                  <p className="text-sm text-gray-400 mb-1">{place}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
