'use client'

import { Libre_Baskerville } from 'next/font/google';
import { motion } from 'framer-motion'
import SectionContainer from './SectionContainer'
import Footer from './Footer'
import { ReactNode } from 'react'
import Header from './Header'
import { Separator } from '@/components/components/ui/separator'

interface Props {
  children: ReactNode
}

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      when: "beforeChildren"
    }
  }
}

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
}

const LayoutWrapper = ({ children }: Props) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-parchment dark:bg-[#1a1918]"
    >
      <SectionContainer>
        <div className={`${libreBaskerville.className} relative flex min-h-screen flex-col justify-between`}>
          <motion.div variants={childVariants}>
            <Header />
            <Separator className="my-8 border-ash" />
          </motion.div>
          
          <motion.main 
            variants={childVariants}
            className="mb-auto flex-grow py-12"
          >
            {children}
          </motion.main>

          <motion.div 
            variants={childVariants}
            className="relative z-10"
          >
            <div className="absolute inset-x-0 -top-16 h-32 bg-gradient-to-b from-transparent to-parchment/80 dark:to-[#1a1918]/80 backdrop-blur-[1px]" />
            <Separator className="mb-8 border-ash" />
            <Footer />
          </motion.div>
        </div>
      </SectionContainer>
    </motion.div>
  )
}

export default LayoutWrapper