const PLACEHOLDER_KEY = 'gsk-tu-clave-aqui'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

export function getAIChatConfig() {
  const apiKey =
    import.meta.env.VITE_GROQ_API_KEY?.trim() ||
    import.meta.env.VITE_OPENAI_API_KEY?.trim() ||
    ''

  const model =
    import.meta.env.VITE_GROQ_MODEL ||
    import.meta.env.VITE_OPENAI_MODEL ||
    'llama-3.3-70b-versatile'

  let endpoint
  if (import.meta.env.VITE_AI_API_URL) {
    endpoint = import.meta.env.VITE_AI_API_URL
  } else if (import.meta.env.DEV) {
    endpoint = '/api/groq/openai/v1/chat/completions'
  } else {
    endpoint = '/api/chat'
  }

  const useServerProxy = endpoint === '/api/chat'

  const hasClientKey = Boolean(
    apiKey && apiKey !== PLACEHOLDER_KEY && apiKey !== 'sk-tu-clave-aqui',
  )
  // En Vercel: solo GROQ_API_KEY en el servidor (sin VITE_ en el build)
  const hasKey = hasClientKey || useServerProxy

  return {
    apiKey,
    model,
    hasKey,
    endpoint,
    useServerProxy,
    provider: 'Groq',
  }
}

/** @deprecated usa getAIChatConfig */
export const getOpenAIConfig = getAIChatConfig

function getErrorMessage(data, status) {
  const msg = data?.error?.message || ''

  if (status === 401) {
    return 'Clave de Groq inválida. Genera una nueva en console.groq.com y actualiza tu .env'
  }

  if (status === 429) {
    return 'Límite de Groq alcanzado. Espera un minuto o revisa tu cuota en console.groq.com'
  }

  if (status === 403) {
    return 'Tu cuenta Groq no tiene acceso a este modelo. Prueba otro modelo en .env'
  }

  return msg || `Error de Groq (${status})`
}

async function requestCompletion(config, payload, signal) {
  const headers = { 'Content-Type': 'application/json' }

  if (!config.useServerProxy) {
    headers.Authorization = `Bearer ${config.apiKey}`
  }

  const response = await fetch(config.endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const err = new Error(getErrorMessage(data, response.status))
    err.status = response.status
    err.data = data
    throw err
  }

  const content = data.choices?.[0]?.message?.content
  if (!content) {
    throw new Error('Groq no devolvió una respuesta válida.')
  }

  return content
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function createChatCompletion({ messages, model, signal }) {
  const config = getAIChatConfig()

  if (!config.hasKey && config.useServerProxy) {
    throw new Error('Configura VITE_GROQ_API_KEY en .env o GROQ_API_KEY en el servidor.')
  }

  const payload = {
    model: model || config.model,
    messages,
    max_tokens: 600,
    temperature: 0.7,
  }

  try {
    return await requestCompletion(config, payload, signal)
  } catch (err) {
    if (err.status === 429 && !signal?.aborted) {
      await wait(2000)
      return await requestCompletion(config, payload, signal)
    }
    throw err
  }
}
