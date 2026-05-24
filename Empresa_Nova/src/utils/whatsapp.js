import { siteConfig } from '../config/site'

/** Abre WhatsApp con un mensaje prellenado */
export function openWhatsApp(text) {
  const url = buildWhatsAppUrl(text)
  window.open(url, '_blank', 'noopener,noreferrer')
}

/** URL de WhatsApp (wa.me) con código de país Colombia */
export function buildWhatsAppUrl(text = siteConfig.whatsappMessage) {
  const phone = siteConfig.whatsapp
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}

/** Mensaje formateado desde el formulario de contacto */
export function buildContactWhatsAppMessage({ name, email, message }) {
  return `Hola NOVA, soy ${name.trim()}.

📧 Email: ${email.trim()}

💬 Mensaje:
${message.trim()}`
}
