export const fadeIn = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};

export const float = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
  }
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 10px rgba(255,200,255,0.12)',
      '0 0 22px rgba(200,220,255,0.18)',
      '0 0 10px rgba(255,200,255,0.12)'
    ],
    transition: { duration: 3, repeat: Infinity }
  }
};

export const slideUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }
};

export const staggerChildren = {
  show: {
    transition: {
      staggerChildren: 0.1
    }
  }
};
