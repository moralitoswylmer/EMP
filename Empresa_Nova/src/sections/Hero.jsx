import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { siteConfig } from '../config/site'
import Button from '../components/Button'
import { scrollToSection } from '../hooks/useScrollTo'

const HeroScene = lazy(() => import('../components/three/HeroScene'))

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0f0f0f] pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.15)_0%,_transparent_60%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f0f0f] to-transparent" />

      <Suspense fallback={<div className="absolute inset-0 bg-[#0f0f0f]" />}>
        <HeroScene />
      </Suspense>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-4 py-2 text-sm text-electric"
          >
            <Sparkles size={16} />
            Software que impulsa tu negocio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {siteConfig.tagline.split(' ').map((word, i, arr) => {
              const highlight = ['digitales', 'escalan'].includes(word.replace(/[.,]/g, ''))
              return (
                <span key={i}>
                  {highlight ? (
                    <span className="bg-gradient-to-r from-electric via-blue-400 to-violet-400 bg-clip-text text-transparent">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                  {i < arr.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-xl text-lg text-gray-400 sm:text-xl"
          >
            {siteConfig.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button variant="primary" onClick={() => scrollToSection('services')}>
              Ver servicios
              <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" onClick={() => scrollToSection('contact')}>
              Contactar
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 flex flex-wrap gap-8 border-t border-white/10 pt-8"
          >
            {[
              { value: '5+', label: 'Proyectos' },
              { value: '1+', label: 'Años exp.' },
              { value: '100%', label: 'Compromiso' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
