'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ANIMATIONS } from '@/lib/design-constants'

interface StaggeredContainerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  initialDelay?: number
}

export default function StaggeredContainer({
  children,
  className = '',
  staggerDelay = 0.1,
  initialDelay = 0
}: StaggeredContainerProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: initialDelay,
        staggerChildren: staggerDelay
      }
    }
  }

  const itemVariants = {
    hidden: ANIMATIONS.fadeIn.initial,
    visible: {
      ...ANIMATIONS.fadeIn.animate,
      transition: {
        duration: ANIMATIONS.fadeIn.transition.duration,
        ease: ANIMATIONS.fadeIn.transition.ease as any
      }
    }
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {Array.isArray(children) 
        ? children.map((child, index) => (
            <motion.div key={index} variants={itemVariants}>
              {child}
            </motion.div>
          ))
        : <motion.div variants={itemVariants}>{children}</motion.div>
      }
    </motion.div>
  )
}