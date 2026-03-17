import { motion } from 'framer-motion'

export function MotionPage({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="container-page py-8"
    >
      {children}
    </motion.main>
  )
}

