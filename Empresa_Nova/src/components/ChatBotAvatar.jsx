import { siteConfig } from '../config/site'

/** Avatar del asistente: logo NOVA ocupando todo el cuadro */
export default function ChatBotAvatar({ className = 'h-9 w-9', rounded = 'rounded-xl' }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden bg-[#0a0a0f] ring-1 ring-electric/30 ${rounded} ${className}`}
    >
      <img
        src={siteConfig.logo}
        alt={siteConfig.name}
        className="h-[88%] w-[88%] object-contain"
        draggable={false}
      />
    </div>
  )
}
