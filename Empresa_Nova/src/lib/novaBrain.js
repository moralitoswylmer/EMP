import { siteConfig } from '../config/site'

const { pricing, timelines, country, whatsappDisplay } = siteConfig
const WHATSAPP_LINK = `https://wa.me/${siteConfig.whatsapp}`

function fixTypos(text) {
  return text
    .replace(/titrmpo|tiempoo|tiemp/gi, 'tiempo')
    .replace(/demioran|demoran|demora/gi, 'demoran')
    .replace(/landin\b|landign|landig\b/gi, 'landing')
    .replace(/pagna|pagina web/gi, 'pagina')
    .replace(/cunto/gi, 'cuanto')
    .replace(/haciendo|hacer|crear|desarrollar/gi, 'hacer')
}

function normalize(text) {
  return fixTypos(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^\w\s?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokenize(text) {
  return normalize(text).split(' ').filter((w) => w.length > 2)
}

const TIME_SIGNALS = [
  'tiempo', 'demoran', 'demora', 'tardan', 'tarda', 'plazo', 'plazos',
  'semanas', 'semana', 'dias', 'dia', 'duracion', 'rapido', 'tarda', 'entrega', 'entregan',
]

const PRICE_SIGNALS = [
  'precio', 'precios', 'costo', 'costos', 'cuesta', 'cobran', 'valor',
  'pesos', 'cop', 'presupuesto', 'cotizacion', 'inversion', 'barato', 'caro', 'pagar',
]

const LANDING_SIGNALS = ['landing', 'pagina web', 'one page', 'sitio web', 'pagina']
const BUSINESS_SIGNALS = [
  'negocio', 'empresa', 'emprendimiento', 'emprendedor', 'tienda', 'restaurante',
  'ventas', 'clientes', 'marca', 'pyme', 'comercio', 'local', 'servicio',
]

const SYNONYMS = {
  precio: ['costo', 'costos', 'valor', 'tarifa', 'presupuesto', 'cotizacion', 'cobran', 'pago', 'pesos'],
  servicio: ['servicios', 'ofrecen', 'hacen', 'desarrollan', 'trabajan', 'soluciones'],
  contacto: ['contactar', 'escribir', 'hablar', 'llamar', 'whatsapp', 'wsp', 'telefono', 'numero'],
  tiempo: ['plazo', 'entrega', 'demora', 'duracion', 'tardan', 'semanas', 'meses', 'demoran'],
  app: ['aplicacion', 'aplicaciones', 'software', 'sistema', 'plataforma', 'programa'],
  web: ['pagina', 'sitio', 'website', 'landing', 'portafolio'],
  empresa: ['negocio', 'startup', 'pyme', 'corporativo', 'empresarial'],
  ia: ['inteligencia', 'artificial', 'chatbot', 'gpt', 'openai', 'automatizar'],
  equipo: ['wilmer', 'desarrollador', 'freelance', 'nova', 'quienes'],
}

function hasAny(text, signals) {
  return signals.some((s) => text.includes(s))
}

function detectIntent(normalizedMsg) {
  const hasTime = hasAny(normalizedMsg, TIME_SIGNALS)
  const hasPrice = hasAny(normalizedMsg, PRICE_SIGNALS)
  const hasCuanto = /\bcuanto\b|\bcuanta\b/.test(normalizedMsg)
  const hasLanding = hasAny(normalizedMsg, LANDING_SIGNALS)
  const hasBusiness = hasAny(normalizedMsg, BUSINESS_SIGNALS)

  let primary = null

  if (hasCuanto && hasTime) primary = 'timeline'
  else if (hasCuanto && hasPrice) primary = 'pricing'
  else if (hasCuanto && hasLanding && !hasPrice) primary = 'timeline'
  else if (hasTime && !hasPrice) primary = 'timeline'
  else if (hasPrice || (hasCuanto && !hasTime)) primary = 'pricing'
  else if (hasBusiness) primary = 'business'

  return {
    primary,
    hasLanding,
    hasBusiness,
    hasTime,
    hasPrice,
  }
}

function replyLandingTimeline() {
  return `Para una landing page en ${siteConfig.name} el tiempo de entrega suele ser de ${timelines.landing}, dependiendo del diseño, animaciones e integraciones (formulario, WhatsApp, chat, etc.).

El proceso incluye: reunión inicial, diseño, desarrollo, ajustes y publicación. Si necesitas algo más urgente, lo evaluamos contigo.

¿Te gustaría una cotización? Escríbenos al WhatsApp ${whatsappDisplay}.`
}

function replyLandingPricing() {
  return `Una landing page en ${country} con ${siteConfig.name} está alrededor de ${pricing.landing} (${pricing.landingShort}).

Incluye diseño moderno, responsive, animaciones, formulario de contacto e integración con WhatsApp. El valor final puede variar según secciones extra, copywriting o integraciones adicionales.

¿Quieres cotización sin compromiso? WhatsApp: ${whatsappDisplay}.`
}

function replyLandingGeneral() {
  return `Creamos landing pages premium en ${country}: diseño moderno, animaciones, 100% responsive, formulario + WhatsApp y optimización de velocidad.

• Precio orientativo: ${pricing.landing}
• Tiempo de entrega: ${timelines.landing}

Ideales para captar clientes y dar imagen profesional a tu negocio.`
}

const KNOWLEDGE = [
  {
    id: 'greeting',
    weight: 3,
    terms: ['hola', 'buenas', 'hey', 'saludos', 'buenos dias', 'buenas tardes', 'que tal'],
    reply: () =>
      `¡Hola! Soy Nova AI de ${siteConfig.name}, desde ${country}. Puedo ayudarte con servicios, precios en pesos colombianos, plazos de entrega, tecnologías o cómo contactarnos. ¿Qué necesitas para tu negocio?`,
  },
  {
    id: 'services',
    weight: 2,
    terms: ['servicio', 'servicios', 'ofrecen', 'hacen', 'desarrollan', 'que venden'],
    reply: () =>
      `En ${siteConfig.name} desarrollamos para empresas en ${country}:\n\n• Aplicaciones y sitios web (React, APIs)\n• Sistemas empresariales (ERP, CRM, inventarios)\n• Landing pages premium\n• Integración de APIs y pasarelas de pago\n• Automatización de procesos\n• Soluciones con IA\n\n¿Cuál se acerca más a tu negocio?`,
  },
  {
    id: 'pricing',
    weight: 2,
    terms: ['precio', 'precios', 'costo', 'presupuesto', 'cotizacion', 'barato', 'caro', 'valor', 'pesos', 'cop'],
    reply: () =>
      `Referencias en pesos colombianos (cotización personalizada sin compromiso):\n\n• Landing page: ${pricing.landing}\n• App web / sistema mediano: ${pricing.appWeb}\n• Sistemas empresariales: ${pricing.enterprise}\n\nEl valor final depende de funcionalidades, diseño e integraciones. WhatsApp: ${whatsappDisplay}.`,
  },
  {
    id: 'contact',
    weight: 2,
    terms: ['contacto', 'contactar', 'whatsapp', 'telefono', 'numero', 'correo', 'email', 'ubicacion'],
    reply: () =>
      `Contáctanos desde ${country}:\n\n📱 WhatsApp: ${whatsappDisplay}\n📧 Email: ${siteConfig.email}\n📝 Formulario en la sección Contacto\n\nRespondemos en menos de 24 horas.`,
  },
  {
    id: 'timeline',
    weight: 2,
    terms: ['tiempo', 'plazo', 'entrega', 'demoran', 'demora', 'tardan', 'semanas', 'rapido', 'duracion'],
    reply: () =>
      `Plazos orientativos en ${siteConfig.name}:\n\n• Landing page: ${timelines.landing}\n• App web estándar: ${timelines.appWeb}\n• Sistema empresarial: ${timelines.enterprise}\n\nSi tienes fecha límite, lo planificamos contigo desde la primera reunión.`,
  },
  {
    id: 'business',
    weight: 2,
    terms: ['negocio', 'empresa', 'emprendimiento', 'tienda', 'restaurante', 'pyme', 'comercio', 'marca'],
    reply: () =>
      `En ${siteConfig.name} ayudamos a negocios en ${country} a crecer con tecnología:\n\n• Tiendas y e-commerce online\n• Sistemas de reservas, inventarios o facturación\n• Landings para captar clientes\n• Automatización de procesos repetitivos\n• Chatbots para atención al cliente\n\nCuéntame qué tipo de negocio tienes y te oriento con la mejor solución.`,
  },
  {
    id: 'tech',
    weight: 2,
    terms: ['react', 'laravel', 'net', 'node', 'tecnologia', 'stack', 'lenguaje', 'base datos'],
    reply: () =>
      `Trabajamos con React, Laravel, .NET, Node.js, TypeScript, PostgreSQL, SQL Server y despliegue en AWS/Vercel. Elegimos la mejor tecnología según tu proyecto y presupuesto en ${country}.`,
  },
  {
    id: 'ai',
    weight: 2,
    terms: ['ia', 'inteligencia artificial', 'chatbot', 'gpt', 'openai', 'automatizar', 'asistente'],
    reply: () =>
      `Integramos IA en productos reales: chatbots como este, asistentes con base de conocimiento, automatización y APIs de OpenAI. Ideal para negocios que quieren atender clientes 24/7 o agilizar procesos internos.`,
  },
  {
    id: 'landing',
    weight: 2,
    terms: ['landing', 'pagina web', 'sitio web', 'one page', 'marketing'],
    reply: replyLandingGeneral,
  },
  {
    id: 'erp',
    weight: 2,
    terms: ['erp', 'crm', 'inventario', 'empresarial', 'facturacion', 'nomina'],
    reply: () =>
      `Desarrollamos sistemas empresariales a medida para empresas en ${country}: inventarios, ventas, reportes, roles de usuario y dashboards. El sistema se adapta a tu operación, no al revés.`,
  },
  {
    id: 'process',
    weight: 2,
    terms: ['proceso', 'como trabajan', 'metodologia', 'pasos', 'empezar', 'contratar'],
    reply: () =>
      `Así trabajamos:\n\n1. Reunión inicial gratis\n2. Propuesta y cotización en COP\n3. Diseño / prototipo\n4. Desarrollo con avances\n5. Pruebas y despliegue\n6. Soporte post-lanzamiento\n\n¿Agendamos por WhatsApp ${whatsappDisplay}?`,
  },
  {
    id: 'support',
    weight: 2,
    terms: ['soporte', 'mantenimiento', 'garantia', 'bug', 'error', 'post'],
    reply: () =>
      `Ofrecemos soporte y mantenimiento después del lanzamiento: corrección de bugs, actualizaciones y mejoras. Lo acordamos según tu necesidad.`,
  },
  {
    id: 'thanks',
    weight: 3,
    terms: ['gracias', 'thank', 'genial', 'perfecto', 'excelente', 'buenisimo'],
    reply: () =>
      `¡Con gusto! Si tienes más dudas sobre tu proyecto, aquí estaré. También puedes escribirnos al WhatsApp ${whatsappDisplay}.`,
  },
  {
    id: 'bye',
    weight: 3,
    terms: ['adios', 'chao', 'hasta luego', 'nos vemos', 'bye'],
    reply: () =>
      `¡Hasta pronto! Cuando quieras retomar tu proyecto, escríbenos al ${whatsappDisplay}. ¡Éxitos con tu negocio!`,
  },
  {
    id: 'who',
    weight: 2,
    terms: ['quien', 'wilmer', 'nova', 'empresa', 'ustedes', 'equipo', 'desarrollador'],
    reply: () =>
      `${siteConfig.name} es un estudio de desarrollo de software en ${country}, liderado por ${siteConfig.developer.name} (${siteConfig.developer.role}). Entregamos productos digitales con calidad profesional.`,
  },
  {
    id: 'mobile',
    weight: 2,
    terms: ['movil', 'android', 'ios', 'app movil', 'celular'],
    reply: () =>
      `Nos enfocamos en aplicaciones web responsive y PWA (instalables en móvil). Si necesitas app nativa Android/iOS, evaluamos tu caso y te recomendamos la mejor opción.`,
  },
  {
    id: 'payment',
    weight: 2,
    terms: ['pago', 'pagos', 'forma de pago', 'cuotas', 'anticipo', 'contrato'],
    reply: () =>
      `Trabajamos con anticipo para iniciar (30–50%), hitos durante el desarrollo y saldo al entregar. Aceptamos transferencia bancaria en ${country}. Todo queda acordado por escrito.`,
  },
]

function expandTerms(terms) {
  const expanded = new Set(terms)
  for (const term of terms) {
    const base = term.split(' ')[0]
    if (SYNONYMS[base]) SYNONYMS[base].forEach((s) => expanded.add(s))
  }
  return [...expanded]
}

function scoreEntry(normalizedMsg, tokens, entry) {
  let score = 0
  const allTerms = expandTerms(entry.terms)

  for (const term of allTerms) {
    if (normalizedMsg.includes(term)) {
      score += term.includes(' ') ? 4 : 2
    }
  }

  for (const token of tokens) {
    if (allTerms.some((t) => t === token || t.includes(token) || token.includes(t.slice(0, 4)))) {
      score += 1
    }
  }

  return score * (entry.weight / 2)
}

function getLastTopic(history) {
  const lastAssistant = [...history].reverse().find((m) => m.role === 'assistant')
  if (!lastAssistant) return null
  const n = normalize(lastAssistant.content)
  if (n.includes('semanas') || n.includes('plazo') || n.includes('entrega')) return 'timeline'
  if (n.includes('cop') || n.includes('pesos') || n.includes('800')) return 'pricing'
  if (n.includes('servicio') || n.includes('desarrollamos')) return 'services'
  if (n.includes('whatsapp') || n.includes('contact')) return 'contact'
  return null
}

function contextualFollowUp(normalizedMsg, lastTopic) {
  const yes = ['si', 'claro', 'ok', 'dale', 'por favor', 'quiero', 'me interesa', 'agendar']
  const no = ['no', 'todavia no', 'luego', 'despues']

  if (yes.some((w) => normalizedMsg === w || normalizedMsg.startsWith(w + ' '))) {
    if (lastTopic === 'pricing' || lastTopic === 'contact' || lastTopic === 'timeline') {
      return `¡Perfecto! Escríbenos al WhatsApp ${whatsappDisplay} o usa el formulario de contacto. Cuéntanos tu idea y te respondemos pronto.`
    }
    if (lastTopic === 'services') {
      return `Cuéntanos tu tipo de negocio, qué quieres lograr y si tienes plazo. Con eso preparamos cotización en pesos colombianos sin compromiso. WhatsApp: ${whatsappDisplay}.`
    }
  }

  if (no.some((w) => normalizedMsg.includes(w))) {
    return `Sin problema. Cuando quieras retomar, aquí estaré o escríbenos al ${whatsappDisplay}.`
  }

  return null
}

function smartDefault(normalizedMsg, tokens) {
  const hasProject = tokens.some((t) =>
    ['proyecto', 'idea', 'negocio', 'empresa', 'tienda', 'app', 'sistema', 'pagina'].includes(t),
  )

  if (hasProject) {
    return `Suena a un buen proyecto para ${siteConfig.name}. Cuéntame:\n• ¿Qué tipo de solución necesitas?\n• ¿Tienes plazo o presupuesto estimado?\n\nO escríbenos al WhatsApp ${whatsappDisplay} con los detalles.`
  }

  return `En ${siteConfig.name} ayudamos negocios en ${country} con software a medida.\n\nPuedo contarte sobre:\n• Servicios\n• Precios en pesos colombianos\n• Tiempos de entrega\n• Tecnologías\n• Contacto: ${whatsappDisplay}\n\n¿Sobre qué te gustaría saber?`
}

export function getIntelligentReply(message, history = []) {
  const normalizedMsg = normalize(message)
  if (!normalizedMsg) {
    return 'Escribe tu pregunta y con gusto te ayudo sobre NOVA y nuestros servicios en Colombia.'
  }

  const tokens = tokenize(message)
  const intent = detectIntent(normalizedMsg)
  const lastTopic = getLastTopic(history)

  const followUp = contextualFollowUp(normalizedMsg, lastTopic)
  if (followUp) return followUp

  if (intent.primary === 'timeline' && intent.hasLanding) return replyLandingTimeline()
  if (intent.primary === 'pricing' && intent.hasLanding) return replyLandingPricing()
  if (intent.primary === 'timeline') {
    const entry = KNOWLEDGE.find((k) => k.id === 'timeline')
    return entry.reply()
  }
  if (intent.primary === 'pricing') {
    const entry = KNOWLEDGE.find((k) => k.id === 'pricing')
    return entry.reply()
  }
  if (intent.primary === 'business') {
    const entry = KNOWLEDGE.find((k) => k.id === 'business')
    return entry.reply()
  }

  const scored = KNOWLEDGE.map((entry) => ({
    entry,
    score: scoreEntry(normalizedMsg, tokens, entry),
  })).sort((a, b) => b.score - a.score)

  const best = scored[0]

  if (best && best.score >= 2) {
    if (best.entry.id === 'landing' && intent.hasTime) return replyLandingTimeline()
    if (best.entry.id === 'landing' && intent.hasPrice) return replyLandingPricing()
    return best.entry.reply()
  }

  if (intent.hasLanding) return replyLandingGeneral()

  if (lastTopic) {
    const topicEntry = KNOWLEDGE.find((k) => k.id === lastTopic)
    if (topicEntry) return topicEntry.reply()
  }

  return smartDefault(normalizedMsg, tokens)
}
