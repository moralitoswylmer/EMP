import { Camera } from 'lucide-react'
import { siteConfig } from '../config/site'
import { scrollToSection } from '../hooks/useScrollTo'
import NovaLogo from './NovaLogo'

const socialIcons = [
  { icon: Camera, href: siteConfig.social.instagram, label: 'Instagram' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="inline-block shrink-0"
          >
            <NovaLogo className="h-9 w-auto" />
          </button>

          <div className="space-y-1">
            <p className="max-w-sm text-sm text-gray-500">
              Desarrollo de software para empresas que quieren escalar.
            </p>
            <p className="text-xs text-gray-600 sm:text-sm">
              © {year} {siteConfig.name}. Todos los derechos reservados.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-3">
          {socialIcons.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all hover:border-electric/50 hover:bg-electric/10 hover:text-electric"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
