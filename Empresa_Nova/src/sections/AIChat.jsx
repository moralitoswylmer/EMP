import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Trash2, User, MessageCircle } from 'lucide-react'
import { useChat } from '../hooks/useChat'
import { siteConfig } from '../config/site'
import { openWhatsApp } from '../utils/whatsapp'
import SectionHeading from '../components/SectionHeading'
import ScrollReveal from '../components/ScrollReveal'
import ChatBotAvatar from '../components/ChatBotAvatar'

const suggestions = [
  '¿Qué servicios ofrecen?',
  '¿Cuánto tarda una landing?',
  '¿Cuánto cuesta en pesos colombianos?',
  'Tengo un negocio y necesito una app',
]

function formatMessage(text) {
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <span key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </span>
  ))
}

export default function AIChat() {
  const {
    messages,
    input,
    setInput,
    isLoading,
    error,
    sendMessage,
    clearChat,
  } = useChat()
  const messagesRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const el = messagesRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, isLoading])

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleSuggestion = (text) => {
    sendMessage(text)
    inputRef.current?.focus()
  }

  return (
    <section id="chat" className="relative bg-[#0f0f0f] py-24 sm:py-32">
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.08)_0%,_transparent_65%)]"
        aria-hidden
      />
      <motion.div
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading
          badge="Nova AI"
          title="Pregúntale a nuestro asistente"
          subtitle="Responde sobre servicios, precios en Colombia, plazos y tu negocio — incluso con errores de escritura."
        />

        <ScrollReveal>
          <motion.div
            className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0c0c12] to-[#0a0a0f] shadow-2xl shadow-electric/10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <motion.div
              className="grid lg:grid-cols-[280px_1fr]"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="relative hidden border-r border-white/10 bg-gradient-to-b from-electric/10 via-violet-600/5 to-transparent p-6 lg:flex lg:flex-col">
                <motion.div
                  className="relative mx-auto w-full max-w-[200px]"
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.div
                    className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-electric to-violet-600 opacity-50 blur-md"
                    animate={{ opacity: [0.4, 0.6, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-[#0a0a0f] p-4 ring-2 ring-white/20">
                    <img
                      src={siteConfig.logo}
                      alt={siteConfig.name}
                      className="h-full w-full object-contain"
                      draggable={false}
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-[#0c0c12]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  </span>
                </motion.div>

                <div className="mt-4 text-center">
                  <p className="font-display text-base font-bold text-white">Nova AI</p>
                  <p className="mt-1 text-xs text-gray-400">Asistente · {siteConfig.country}</p>
                </div>

                <p className="mt-5 flex-1 text-center text-xs leading-relaxed text-gray-500">
                  Precios en pesos colombianos. Entiende preguntas sobre tiempo, costos y negocios.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp('Hola NOVA, vengo del chat de la web y quiero más información.')
                  }
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-xs font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20"
                >
                  <MessageCircle size={14} />
                  WhatsApp {siteConfig.whatsappDisplay}
                </button>
              </div>

              <div className="flex min-h-[520px] flex-col">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-3 sm:px-5">
                  <motion.div
                    className="flex items-center gap-3 lg:hidden"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <ChatBotAvatar className="h-10 w-10" />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.15 }}
                    >
                      <p className="text-sm font-medium text-white">Nova AI</p>
                      <p className="text-xs text-emerald-400">En línea · {siteConfig.country}</p>
                    </motion.div>
                  </motion.div>
                  <motion.p
                    className="hidden text-sm text-gray-500 lg:block"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    Pregunta por tiempo, precios o tu negocio
                  </motion.p>
                  <button
                    type="button"
                    onClick={clearChat}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-gray-500 transition-colors hover:bg-white/5 hover:text-gray-300"
                  >
                    <Trash2 size={14} />
                    Limpiar
                  </button>
                </div>

                <div
                  ref={messagesRef}
                  className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5 scrollbar-thin"
                >
                  <AnimatePresence initial={false}>
                    {messages.map((msg, index) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.35, delay: index === messages.length - 1 ? 0.05 : 0 }}
                        className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                      >
                        {msg.role === 'assistant' ? (
                          <ChatBotAvatar />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gray-300">
                            <User size={16} />
                          </div>
                        )}
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                            msg.role === 'user'
                              ? 'rounded-tr-md bg-gradient-to-br from-electric to-violet-600 text-white shadow-lg shadow-electric/20'
                              : 'rounded-tl-md border border-white/10 bg-white/[0.06] text-gray-200'
                          }`}
                        >
                          {formatMessage(msg.content)}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-3"
                    >
                      <ChatBotAvatar className="opacity-80" />
                      <div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.06] px-4 py-3">
                        <span className="flex gap-1">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-electric [animation-delay:0ms]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-electric [animation-delay:150ms]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-electric [animation-delay:300ms]" />
                        </span>
                      </div>
                    </motion.div>
                  )}
                </div>

                {error && (
                  <p className="px-5 pb-1 text-center text-xs text-amber-400">{error}</p>
                )}

                <motion.div
                  className="border-t border-white/10 bg-black/20 p-4"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="mb-3 flex flex-wrap gap-2">
                    {suggestions.map((s, i) => (
                      <motion.button
                        key={s}
                        type="button"
                        onClick={() => handleSuggestion(s)}
                        disabled={isLoading}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-400 transition-all hover:border-electric/40 hover:bg-electric/10 hover:text-electric disabled:opacity-50"
                      >
                        {s}
                      </motion.button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ej: ¿cuánto tardan en hacer una landing?"
                      disabled={isLoading}
                      className="flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-electric/50 focus:ring-2 focus:ring-electric/20 disabled:opacity-50"
                    />
                    <motion.button
                      type="submit"
                      disabled={isLoading || !input.trim()}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-electric to-violet-600 text-white shadow-lg shadow-electric/25 disabled:scale-100 disabled:opacity-40"
                    >
                      <Send size={18} />
                    </motion.button>
                  </form>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </ScrollReveal>
      </motion.div>
    </section>
  )
}
