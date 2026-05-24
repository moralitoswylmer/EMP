import { siteConfig } from '../config/site'

export default function NovaLogo({ className = 'h-9 w-auto object-contain' }) {
  return (
    <img
      src={siteConfig.logo}
      alt={siteConfig.name}
      className={className}
      draggable={false}
    />
  )
}
