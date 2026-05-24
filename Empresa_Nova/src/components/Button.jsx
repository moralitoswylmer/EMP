import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-gradient-to-r from-electric to-violet-600 text-white shadow-lg shadow-electric/25 hover:shadow-electric/40',
  secondary:
    'border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10 hover:border-electric/50',
  ghost: 'text-gray-300 hover:text-white hover:bg-white/5',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  href,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
