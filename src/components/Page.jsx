import { motion } from 'framer-motion'

// Parent: fade from black, then stagger children. Exit: fade to black.
export const pageV = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, delayChildren: 0.15, staggerChildren: 0.14 } },
  exit: { opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }
}
export const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
}
export const panelV = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, staggerChildren: 0.07 } }
}
export const rowV = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}
export const lineV = {
  hidden: { scaleX: 0, opacity: 0 },
  show: { scaleX: 1, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } }
}

export default function Page({ className = '', children, ...rest }) {
  return (
    <motion.main className={`page ${className}`} variants={pageV} initial="hidden" animate="show" exit="exit" {...rest}>
      {children}
    </motion.main>
  )
}
