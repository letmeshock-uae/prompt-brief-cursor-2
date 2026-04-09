export const fadeUp = {
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0 },
  exit:       { opacity: 0, y: -12 },
  transition: { duration: 0.55, ease: [0.19, 1, 0.22, 1] as const },
}

export const fadeIn = {
  initial:    { opacity: 0 },
  animate:    { opacity: 1 },
  transition: { duration: 0.35 },
}

export const spring = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 26,
}

export const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
}

export const scaleIn = {
  initial:    { opacity: 0, scale: 0.94 },
  animate:    { opacity: 1, scale: 1 },
  transition: { duration: 0.45, ease: [0.19, 1, 0.22, 1] as const },
}

export const pageTransition = {
  initial:    { opacity: 0, y: 16 },
  animate:    { opacity: 1, y: 0 },
  exit:       { opacity: 0 },
  transition: { duration: 0.4, ease: [0.19, 1, 0.22, 1] as const },
}
