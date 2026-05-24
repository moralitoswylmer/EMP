/**
 * Proxy Groq para producción (Vercel). La clave queda solo en el servidor.
 */
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Método no permitido' } })
  }

  const apiKey = (
    process.env.GROQ_API_KEY ||
    process.env.VITE_GROQ_API_KEY ||
    ''
  ).trim()

  if (!apiKey || apiKey === 'gsk-tu-clave-aqui') {
    return res.status(500).json({
      error: {
        message:
          'GROQ_API_KEY no configurada. En Vercel: Settings → Environment Variables → agrega GROQ_API_KEY con tu clave gsk_... → Redeploy.',
      },
    })
  }

  try {
    const {
      messages,
      model = 'llama-3.3-70b-versatile',
      max_tokens = 600,
      temperature = 0.7,
    } = req.body

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model, messages, max_tokens, temperature }),
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json(data)
    }

    return res.status(200).json(data)
  } catch (error) {
    return res.status(500).json({
      error: { message: error.message || 'Error interno del servidor' },
    })
  }
}
