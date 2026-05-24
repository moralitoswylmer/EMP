import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import loaderVideo from '../img/nova.mp4'
import { siteConfig } from '../config/site'
import NovaLogo from './NovaLogo'

export default function Loader({ onComplete }) {
  const [phase, setPhase] = useState('playing')

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setPhase('exiting'), siteConfig.loaderDuration)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (phase === 'exiting') {
      const timer = setTimeout(() => onComplete?.(), 900)
      return () => clearTimeout(timer)
    }
  }, [phase, onComplete])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          animate={
            phase === 'exiting'
              ? { opacity: 0, filter: 'blur(12px)' }
              : { opacity: 1, filter: 'blur(0px)' }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: 'easeInOut' }}
        >
          <video
            src={loaderVideo}
            autoPlay
            muted
            playsInline
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
          <motion.div
            className="absolute bottom-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <NovaLogo className="mx-auto h-10 w-auto sm:h-12" />
            <div className="mx-auto mt-3 h-0.5 w-24 overflow-hidden rounded-full bg-white/20">
              <motion.div
                className="h-full bg-electric"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: siteConfig.loaderDuration / 1000, ease: 'linear' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
