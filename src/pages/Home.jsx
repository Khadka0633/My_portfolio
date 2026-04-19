import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiArrowRight, FiDownload, FiCode, FiLayout, FiSmartphone,
  FiServer, FiZap, FiShield,
} from 'react-icons/fi'
import { FaReact, FaNodeJs, FaFigma } from 'react-icons/fa'
import { SiTailwindcss, SiTypescript, SiMongodb } from 'react-icons/si'

import PageTransition from '../components/PageTransition'
import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'

const services = [
  { icon: FiCode,        title: 'Web Development',  description: 'Building fast, scalable web apps with React, Next.js, and modern tooling.', gradient: 'from-primary-400 to-primary-600',  delay: 0 },
  { icon: FiLayout,      title: 'UI/UX Design',      description: 'Crafting pixel-perfect interfaces that users love to interact with.',         gradient: 'from-accent-400 to-accent-600',   delay: 0.1 },
  { icon: FiSmartphone,  title: 'Proteus',       description: 'Cross-platform mobile experiences using React Native and Expo.',               gradient: 'from-pink-400 to-rose-600',       delay: 0.2 },
  { icon: FiServer,      title: 'CISCO',      description: 'RESTful and GraphQL APIs with Node.js, Express, and cloud deployments.',       gradient: 'from-emerald-400 to-teal-600',    delay: 0.3 },
  { icon: FiZap,         title: 'Performance',       description: 'Optimising Core Web Vitals, Lighthouse scores, and load times.',               gradient: 'from-amber-400 to-orange-500',    delay: 0.4 },
  { icon: FiShield,      title: 'Consulting',        description: 'Tech strategy, code reviews, and architecture guidance for your team.',        gradient: 'from-sky-400 to-cyan-500',        delay: 0.5 },
]

const techStack = [
  { icon: FaReact,        name: 'React',       color: 'text-sky-400' },
  { icon: SiTypescript,   name: 'TypeScript',  color: 'text-blue-500' },
  { icon: SiTailwindcss,  name: 'Tailwind',    color: 'text-teal-400' },
  { icon: FaNodeJs,       name: 'HFSS',     color: 'text-green-500' },
  { icon: SiMongodb,      name: 'CISCO',     color: 'text-emerald-500' },
  { icon: FaFigma,        name: 'Proteus',       color: 'text-pink-500' },
   { icon: FaFigma,        name: 'ArduinoIDE',       color: 'text-pink-500' },
]

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+',  label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'Acme Corp',
    text: 'Absolutely exceptional work. The website exceeded every expectation and was delivered ahead of schedule. Highly recommended!',
    avatar: 'https://i.pravatar.cc/150?img=47',
    delay: 0,
  },
  {
    name: 'David Chen',
    role: 'CTO',
    company: 'StartupXYZ',
    text: "Top-tier developer with great communication. The app performance improvements were remarkable — load time cut in half.",
    avatar: 'https://i.pravatar.cc/150?img=68',
    delay: 0.1,
  },
  {
    name: 'Priya Sharma',
    role: 'Founder',
    company: 'DesignStudio',
    text: 'Turned our complex design specs into flawless, pixel-perfect code. A true professional who cares about quality.',
    avatar: 'https://i.pravatar.cc/150?img=45',
    delay: 0.2,
  },
]

export default function Home() {
  return (
    <PageTransition>
      <SEO
        title="Portfolio"
        description="Professional portfolio — web developer & designer crafting fast, beautiful digital experiences."
      />

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-gray-950 pt-20">
        {/* Background blobs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-400/20 dark:bg-primary-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-400/20 dark:bg-accent-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              <span className="text-xs font-medium text-primary-600 dark:text-primary-400">Available for freelance work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-gray-900 dark:text-white mb-6"
            >
              I Build{' '}
              <span className="gradient-text">Digital</span>
              <br />
              Experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-8 max-w-lg"
            >
              Full-stack developer and UI designer who turns ideas into polished,
              high-performance products. Let's create something extraordinary.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary-500/25"
              >
                Let's Talk <FiArrowRight size={16} />
              </Link>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <FiDownload size={16} /> Download CV
              </a>
            </motion.div>
          </div>

          {/* Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-3xl bg-gradient-to-br from-primary-400 to-accent-500 p-1 shadow-2xl shadow-primary-500/30 animate-float">
                <img
                  src="https://i.pravatar.cc/400?img=12"
                  alt="Developer portrait"
                  className="w-full h-full object-cover rounded-3xl"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-900 rounded-2xl px-4 py-3 shadow-xl border border-gray-100 dark:border-gray-800">
                <p className="text-xs text-gray-400 mb-0.5">Projects</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">50+</p>
              </div>
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-900 rounded-2xl px-4 py-3 shadow-xl border border-gray-100 dark:border-gray-800">
                <p className="text-xs text-gray-400 mb-0.5">Experience</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">5 yrs</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold gradient-text mb-1">{value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            eyebrow="What I Do"
            title="Services I Offer"
            subtitle="End-to-end solutions from concept to deployment, designed to grow your business."
            center
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium hover:gap-3 transition-all duration-200"
            >
              View all services <FiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            eyebrow="Tech Stack"
            title="Tools & Technologies"
            subtitle="A curated set of modern tools I use to build fast, maintainable products."
            center
          />
          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map(({ icon: Icon, name, color }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                whileHover={{ y: -4, scale: 1.05 }}
                className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <Icon size={22} className={color} />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            eyebrow="Testimonials"
            title="What Clients Say"
            subtitle="Trusted by startups and established businesses alike."
            center
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Ready to start your next project?
          </motion.h2>
          <p className="text-white/80 text-lg mb-8">
            Let's collaborate to build something your users will love.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-600 font-semibold hover:bg-white/90 transition-colors shadow-xl"
          >
            Get In Touch <FiArrowRight size={18} />
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
