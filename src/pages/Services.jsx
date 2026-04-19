import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FiCode, FiLayout, FiSmartphone, FiServer,
  FiZap, FiShield, FiArrowRight, FiCheck,
} from 'react-icons/fi'
import PageTransition from '../components/PageTransition'
import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'

const services = [
  {
    icon: FiCode,
    title: 'Web Development',
    description: 'Building fast, scalable web applications with React, Next.js, and modern tooling tailored to your needs.',
    gradient: 'from-primary-400 to-primary-600',
    delay: 0,
  },
  {
    icon: FiLayout,
    title: 'UI/UX Design',
    description: 'Crafting pixel-perfect, accessible interfaces that delight users and drive conversions.',
    gradient: 'from-accent-400 to-accent-600',
    delay: 0.1,
  },
  {
    icon: FiSmartphone,
    title: 'Mobile Apps',
    description: 'Cross-platform mobile experiences with React Native that feel native on iOS and Android.',
    gradient: 'from-pink-400 to-rose-600',
    delay: 0.2,
  },
  {
    icon: FiServer,
    title: 'Backend & APIs',
    description: 'Robust REST and GraphQL APIs, database design, and cloud infrastructure on AWS or GCP.',
    gradient: 'from-emerald-400 to-teal-600',
    delay: 0.3,
  },
  {
    icon: FiZap,
    title: 'Performance Optimisation',
    description: 'Improving Core Web Vitals, bundle sizes, and runtime efficiency for measurable business impact.',
    gradient: 'from-amber-400 to-orange-500',
    delay: 0.4,
  },
  {
    icon: FiShield,
    title: 'Technical Consulting',
    description: 'Architecture reviews, code audits, and strategic guidance to help your team move faster.',
    gradient: 'from-sky-400 to-cyan-500',
    delay: 0.5,
  },
]

const packages = [
  {
    name: 'Starter',
    price: '$1,200',
    desc: 'Perfect for landing pages and MVPs.',
    features: [
      '5-page website',
      'Responsive design',
      'Basic SEO setup',
      '2 rounds of revisions',
      '1 month support',
    ],
    highlight: false,
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    price: '$3,500',
    desc: 'For growing businesses and startups.',
    features: [
      'Up to 15 pages',
      'Custom UI/UX design',
      'CMS integration',
      'Performance optimised',
      'SEO & analytics setup',
      '3 months support',
    ],
    highlight: true,
    cta: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'For complex products and platforms.',
    features: [
      'Unlimited pages',
      'Full-stack development',
      'Custom API & backend',
      'CI/CD pipeline setup',
      'Team training',
      '12 months support',
    ],
    highlight: false,
    cta: 'Contact Me',
  },
]

export default function Services() {
  return (
    <PageTransition>
      <SEO title="Services" description="Professional web development, design, and consulting services." />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gray-50 dark:bg-gray-900 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-primary-500"
          >
            Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight"
          >
            What I Can Do <span className="gradient-text">For You</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 dark:text-gray-400"
          >
            End-to-end digital solutions designed to grow your business and delight your users.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            eyebrow="Pricing"
            title="Transparent Packages"
            subtitle="No surprises — pick a plan that fits your project or let's discuss a custom quote."
            center
          />
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {packages.map(({ name, price, desc, features, highlight, cta }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col rounded-2xl p-6 border transition-shadow duration-300 ${
                  highlight
                    ? 'bg-gradient-to-br from-primary-600 to-accent-600 border-transparent text-white shadow-2xl shadow-primary-500/30 scale-105'
                    : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 hover:shadow-lg'
                }`}
              >
                {highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-primary-600 text-xs font-semibold shadow">
                    Most Popular
                  </span>
                )}
                <h3 className={`text-lg font-bold mb-1 ${highlight ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                  {name}
                </h3>
                <p className={`text-sm mb-4 ${highlight ? 'text-white/70' : 'text-gray-400'}`}>{desc}</p>
                <p className={`text-4xl font-bold mb-6 ${highlight ? 'text-white' : 'gradient-text'}`}>{price}</p>
                <ul className="space-y-3 flex-1 mb-6">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <FiCheck size={16} className={`mt-0.5 flex-shrink-0 ${highlight ? 'text-white/80' : 'text-primary-500'}`} />
                      <span className={highlight ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium transition-all duration-200 ${
                    highlight
                      ? 'bg-white text-primary-600 hover:bg-white/90'
                      : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:opacity-90'
                  }`}
                >
                  {cta} <FiArrowRight size={15} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
