import { useCallback, useRef, useState } from 'react'
import { getNovaFallbackReply, NOVA_SYSTEM_PROMPT } from '../data/novaKnowledge'
import { createChatCompletion, getAIChatConfig } from '../lib/aiChatClient'

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    '¡Hola! Soy Nova AI, asistente de NOVA. Pregúntame lo que quieras sobre servicios, precios en Colombia, plazos, tecnologías o tu proyecto.',
}

export function useChat() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [usingAI, setUsingAI] = useState(false)
  const abortRef = useRef(null)

  const aiEnabled = getAIChatConfig().hasKey
  const aiProvider = getAIChatConfig().provider

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim()
      if (!trimmed || isLoading) return

      const userMessage = { id: crypto.randomUUID(), role: 'user', content: trimmed }
      const historyForAi = [...messages, userMessage].filter((m) => m.id !== 'welcome')

      setMessages((prev) => [...prev, userMessage])
      setInput('')
      setIsLoading(true)
      setError(null)
      setUsingAI(false)

      const config = getAIChatConfig()

      try {
        let reply

        if (config.hasKey) {
          abortRef.current = new AbortController()

          const history = historyForAi.slice(-14).map((m) => ({
            role: m.role,
            content: m.content,
          }))

          reply = await createChatCompletion({
            messages: [{ role: 'system', content: NOVA_SYSTEM_PROMPT }, ...history],
            model: config.model,
            signal: abortRef.current.signal,
          })

          setUsingAI(true)
        } else {
          await new Promise((r) => setTimeout(r, 400 + Math.random() * 300))
          reply = getNovaFallbackReply(trimmed, historyForAi)
        }

        setMessages((prev) => [
          ...prev,
          { id: crypto.randomUUID(), role: 'assistant', content: reply },
        ])
      } catch (err) {
        if (err.name === 'AbortError') return

        const fallback = getNovaFallbackReply(trimmed, historyForAi)
        setMessages((prev) => [
          ...prev,
          { id: crypto.randomUUID(), role: 'assistant', content: fallback },
        ])

        if (config.hasKey) {
          const isRateLimit = err.status === 429
          setError(
            isRateLimit
              ? `${err.message} (Respuesta del asistente local mientras tanto.)`
              : err.message ||
                  'No se pudo conectar con Groq. Revisa tu .env y reinicia npm run dev.',
          )
        }
      } finally {
        setIsLoading(false)
        abortRef.current = null
      }
    },
    [isLoading, messages],
  )

  const clearChat = useCallback(() => {
    abortRef.current?.abort()
    setMessages([INITIAL_MESSAGE])
    setError(null)
    setIsLoading(false)
    setUsingAI(false)
  }, [])

  return {
    messages,
    input,
    setInput,
    isLoading,
    error,
    sendMessage,
    clearChat,
    aiEnabled,
    aiProvider,
    usingAI,
    openAIEnabled: aiEnabled,
    usingOpenAI: usingAI,
  }
}
