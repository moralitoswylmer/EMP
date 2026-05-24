import {
  Globe,
  Building2,
  Layout,
  Plug,
  Workflow,
  Brain,
} from 'lucide-react'

export const services = [
  {
    id: 'web',
    title: 'Desarrollo Web',
    description:
      'Aplicaciones web modernas, rápidas y escalables con React, APIs REST y arquitectura cloud.',
    icon: Globe,
    color: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    id: 'enterprise',
    title: 'Sistemas Empresariales',
    description:
      'Plataformas internas que optimizan procesos y centralizan la operación de tu empresa.',
    icon: Building2,
    color: 'from-violet-500/20 to-purple-500/10',
  },
  {
    id: 'landing',
    title: 'Landing Pages',
    description:
      'Páginas de alto impacto diseñadas para convertir visitantes en clientes con animaciones premium.',
    icon: Layout,
    color: 'from-fuchsia-500/20 to-pink-500/10',
  },
  {
    id: 'api',
    title: 'Integración de APIs',
    description:
      'Conectamos tus sistemas con servicios de terceros de forma segura.',
    icon: Plug,
    color: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    id: 'automation',
    title: 'Automatización',
    description:
      'Flujos automatizados que eliminan tareas repetitivas y reducen errores operativos.',
    icon: Workflow,
    color: 'from-amber-500/20 to-orange-500/10',
  },
  {
    id: 'ai',
    title: 'Inteligencia Artificial',
    description:
      'Chatbots, asistentes virtuales y soluciones con IA integradas a tu producto o negocio.',
    icon: Brain,
    color: 'from-indigo-500/20 to-blue-500/10',
  },
]
