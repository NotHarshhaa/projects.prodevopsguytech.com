'use client';

import Image from './Image'
import Link from './Link'
import { motion } from 'framer-motion'

const Card = ({ title, description, imgSrc, href }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      }
    },
    hover: {
      y: -5,
      transition: {
        duration: 0.2,
        ease: 'easeInOut'
      }
    }
  }

  const imageVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    }
  }

  return (
    <motion.div 
      className="md max-w-[544px] p-4 md:w-1/2"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover="hover"
      variants={cardVariants}
    >
    <div
      className={`${
        imgSrc && 'h-full'
        } group relative overflow-hidden rounded-3xl border border-ash bg-parchment transition-all duration-300 dark:border-[#3d3a38] dark:bg-[#242220]`}
    >
        {imgSrc && (
          <div className="aspect-video overflow-hidden">
            {href ? (
              <Link href={href} aria-label={`Link to ${title}`} className="overflow-hidden">
                <motion.div variants={imageVariants}>
            <Image
              alt={title}
              src={imgSrc}
                    className="object-cover object-center transition-all"
              width={544}
              height={306}
            />
                </motion.div>
          </Link>
        ) : (
              <motion.div variants={imageVariants}>
          <Image
            alt={title}
            src={imgSrc}
                  className="object-cover object-center transition-all"
            width={544}
            height={306}
          />
              </motion.div>
            )}
          </div>
        )}
      <div className="p-6">
          <div className="flex flex-col space-y-3">
            <h2 className="text-2xl font-serif font-normal tracking-tight text-off-black dark:text-[#e8e4e2]">
          {href ? (
                <Link 
                  href={href} 
                  aria-label={`Link to ${title}`}
                  className="hover:text-lake-blue transition-colors"
                >
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
            <p className="prose line-clamp-3 text-sm text-graphite dark:text-[#a09a96]">{description}</p>
        {href && (
          <Link
            href={href}
                className="inline-flex items-center text-sm font-medium text-lake-blue transition-colors hover:text-lake-blue/80"
            aria-label={`Link to ${title}`}
          >
                Learn more
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-1 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
          </Link>
        )}
      </div>
    </div>
  </div>
    </motion.div>
)
}

export default Card
