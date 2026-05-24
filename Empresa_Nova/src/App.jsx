import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import AIChat from './sections/AIChat'
import Contact from './sections/Contact'

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

export default function App() {
  const [loading, setLoading] = useState(true)

  const handleLoaderComplete = useCallback(() => {
    scrollToTop()
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      scrollToTop()
      const t = setTimeout(scrollToTop, 100)
      return () => clearTimeout(t)
    }
  }, [loading])

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} />}

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <AIChat />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </>
  )
}
