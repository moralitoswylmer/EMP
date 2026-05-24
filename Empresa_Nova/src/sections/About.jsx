import { motion } from 'framer-motion'
import { Briefcase, Code2, User } from 'lucide-react'
import { siteConfig } from '../config/site'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'


export default function About() {
  const { developer } = siteConfig

  return (
    <section id="about" className="relative bg-[#0a0a0a] py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.08)_0%,_transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Sobre mí"
          title="La persona detrás de NOVA"
          subtitle="Freelance con visión empresarial y experiencia construyendo productos reales."
        />

        <ScrollReveal>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="grid gap-0 md:grid-cols-5">
              <div className="relative flex items-center justify-center bg-gradient-to-br from-electric/20 via-violet-600/10 to-transparent p-10 md:col-span-2">
                {developer.photo ? (
                  <img
                    src={developer.photo}
                    alt={developer.name}
                    className="h-48 w-48 rounded-2xl object-cover shadow-xl ring-2 ring-white/20"
                  />
                ) : (
                  <div className="flex h-48 w-48 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-violet-600 shadow-xl ring-2 ring-white/20">
                    <User size={64} className="text-white/90" />
                    <span className="mt-2 text-xs text-white/60">Tu foto aquí</span>
                  </div>
                )}
              </div>

              <div className="p-8 md:col-span-3 md:p-10">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {developer.name}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-electric">
                  <Briefcase size={16} />
                  {developer.role}
                </p>
                <p className="mt-5 leading-relaxed text-gray-400">{developer.bio}</p>

                <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
                  <Code2 size={16} className="text-electric" />
                  <span>{developer.experience} de experiencia</span>
                </div>

                <div className="mt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Tecnologías
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {developer.technologies.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-gray-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
