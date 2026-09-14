'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react';

const ScrollTopAndComment = () => {
  const [show, setShow] = useState(false)
  const [scrollPercentage, setScrollPercentage] = useState(0)

  useEffect(() => {
    const handleWindowScroll = () => {
      const scrollTop = window.scrollY
      const windowHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      const totalScroll = docHeight - windowHeight

      if (scrollTop > 100) {
        setShow(true)
      } else {
        setShow(false)
      }

      if (totalScroll > 0) {
        const percentage = Math.min(100, Math.max(0, (scrollTop / totalScroll) * 100))
        setScrollPercentage(percentage)
      }
    }

    window.addEventListener('scroll', handleWindowScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleWindowScroll)
  }, [])

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40"
        >
          <button
            type="button"
            aria-label="Scroll to top"
            onClick={handleScrollTop}
            className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-ash bg-parchment shadow-sm backdrop-blur-sm transition-all hover:scale-110 hover:shadow-md hover:shadow-lake-blue/10 active:scale-95"
          >
            {/* SVG Progress Ring */}
            <svg className="absolute inset-0 h-full w-full -rotate-90 p-0.5" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                className="stroke-ash/50"
                strokeWidth="2.5"
              />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                className="stroke-lake-blue transition-all duration-150"
                strokeWidth="2.5"
                strokeDasharray="97.4"
                strokeDashoffset={97.4 - (scrollPercentage / 100) * 97.4}
                strokeLinecap="round"
              />
            </svg>

            {/* Inner Icon & Hover Indicator */}
            <ArrowUp
              className="h-4 w-4 text-graphite transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-lake-blue"
              strokeWidth={2.5}
            />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ScrollTopAndComment