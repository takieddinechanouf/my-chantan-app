import { motion, useReducedMotion } from 'framer-motion'

/** Headline that rises in word by word. */
export default function WordStagger({ text, className = '' }: { text: string; className?: string }) {
  const reduced = useReducedMotion()
  const words = text.split(' ')
  return (
    <h1 className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden align-bottom pb-1">
            <motion.span
              className="inline-block"
              initial={reduced ? false : { y: '115%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.07 }}
            >
              {w}
            </motion.span>
          </span>{' '}
        </span>
      ))}
    </h1>
  )
}
