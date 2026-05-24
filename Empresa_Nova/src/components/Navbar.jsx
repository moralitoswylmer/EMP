import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollPosition } from '../hooks/useScrollPosition'
import { scrollToSection } from '../hooks/useScrollTo'
import Button from './Button'
import NovaLogo from './NovaLogo'

const links = [
  { label: 'Inicio', id: 'hero' },
  { label: 'Sobre mí', id: 'about' },
  { label: 'Servicios', id: 'services' },
  { label: 'Proyectos', id: 'portfolio' },
  { label: 'IA Chat', id: 'chat' },
  { label: 'Contacto', id: 'contact' },
]

export default function Navbar() {
  const scrolled = useScrollPosition(40)
  const [open, setOpen] = useState(false)

  const handleNav = (id) => {
    scrollToSection(id)
    setOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0f0f0f]/90 shadow-lg shadow-black/20 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="group flex items-center"
        >
          <NovaLogo className="h-9 w-auto sm:h-10" />
        </button>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => handleNav(link.id)}
                className="text-sm font-medium text-gray-400 transition-colors hover:text-white"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button variant="primary" onClick={() => handleNav('contact')} className="!px-5 !py-2.5">
            Contactar
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-white/10 bg-[#0f0f0f]/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="w-full rounded-lg px-4 py-3 text-left text-gray-300 hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  variant="primary"
                  onClick={() => handleNav('contact')}
                  className="w-full"
                >
                  Contactar
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
