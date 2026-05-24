import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageCircle, MapPin, CheckCircle, AlertCircle } from 'lucide-react'
import { siteConfig } from '../config/site'
import {
  openWhatsApp,
  buildWhatsAppUrl,
  buildContactWhatsAppMessage,
} from '../utils/whatsapp'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'

const initialForm = { name: '', email: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Ingresa tu nombre (mínimo 2 caracteres).'
  }
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Ingresa un email válido.'
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres.'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const whatsappUrl = buildWhatsAppUrl()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setStatus(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const text = buildContactWhatsAppMessage(form)
    openWhatsApp(text)
    setStatus('success')
    setForm(initialForm)
  }

  return (
    <section id="contact" className="relative bg-[#0a0a0a] py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.1)_0%,_transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contacto"
          title="Hablemos de tu próximo proyecto"
          subtitle="Cuéntanos tu idea y te respondemos en menos de 24 horas."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <ScrollReveal className="lg:col-span-2">
            <div className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: siteConfig.email },
                {
                  icon: MessageCircle,
                  label: 'WhatsApp',
                  value: siteConfig.whatsappDisplay,
                },
                { icon: MapPin, label: 'Ubicación', value: 'Colombia · Remoto worldwide' },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                      {label}
                    </p>
                    <p className="mt-1 font-medium text-white">{value}</p>
                  </div>
                </div>
              ))}

              <Button
                variant="primary"
                href={whatsappUrl}
                className="w-full !justify-center"
              >
                <MessageCircle size={18} />
                WhatsApp {siteConfig.whatsappDisplay}
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
              noValidate
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-300">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-white outline-none transition-colors focus:ring-1 ${
                      errors.name
                        ? 'border-red-500/50 focus:ring-red-500/30'
                        : 'border-white/10 focus:border-electric/50 focus:ring-electric/30'
                    }`}
                    placeholder="Tu nombre"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-white outline-none transition-colors focus:ring-1 ${
                      errors.email
                        ? 'border-red-500/50 focus:ring-red-500/30'
                        : 'border-white/10 focus:border-electric/50 focus:ring-electric/30'
                    }`}
                    placeholder="tu@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={`w-full resize-none rounded-xl border bg-white/[0.03] px-4 py-3 text-white outline-none transition-colors focus:ring-1 ${
                      errors.message
                        ? 'border-red-500/50 focus:ring-red-500/30'
                        : 'border-white/10 focus:border-electric/50 focus:ring-electric/30'
                    }`}
                    placeholder="Cuéntanos sobre tu proyecto..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} />
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-2 text-sm text-emerald-400"
                >
                  <CheckCircle size={16} />
                  ¡Listo! Se abrió WhatsApp con tu mensaje al {siteConfig.whatsappDisplay}.
                </motion.p>
              )}

              <p className="mt-4 text-xs text-gray-500">
                Al enviar, se abre WhatsApp con tu mensaje listo para enviar a{' '}
                {siteConfig.whatsappDisplay}.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button type="submit" variant="primary">
                  <MessageCircle size={18} />
                  Enviar por WhatsApp
                </Button>
                <Button variant="secondary" href={`mailto:${siteConfig.email}`}>
                  <Mail size={18} />
                  Enviar email
                </Button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
