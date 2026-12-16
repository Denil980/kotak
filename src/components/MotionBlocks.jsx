import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export const EASE_OUT = [0.22, 1, 0.36, 1];
export const VIEWPORT_ONCE = { once: true, amount: 0.08 };

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export const staggerContainerVariants = (staggerDelay = 0.12, delayChildren = 0.05) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren
    }
  }
});

export const fadeUpVariants = (distance = 20, duration = 0.55) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: EASE_OUT }
  }
});

export const fadeInVariants = (duration = 0.55) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration, ease: EASE_OUT }
  }
});

export const slideVariants = (direction = 'left', distance = 28, duration = 0.65) => ({
  hidden: { opacity: 0, x: direction === 'left' ? -distance : distance },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration, ease: EASE_OUT }
  }
});

export function FadeUp({ children, delay = 0, duration = 0.55, distance = 20, className = '', style = {}, onLoad = false }) {
  if (onLoad) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0, y: distance }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({ children, delay = 0, duration = 0.55, className = '', style = {}, onLoad = false }) {
  if (onLoad) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function SlideLeft({ children, delay = 0, duration = 0.65, className = '', style = {}, onLoad = false }) {
  const props = onLoad
    ? { initial: { opacity: 0, x: -28 }, animate: { opacity: 1, x: 0 } }
    : { initial: { opacity: 0, x: -28 }, whileInView: { opacity: 1, x: 0 }, viewport: VIEWPORT_ONCE };

  return (
    <motion.div className={className} style={style} {...props} transition={{ duration, delay, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

export function SlideRight({ children, delay = 0, duration = 0.65, className = '', style = {}, onLoad = false }) {
  const props = onLoad
    ? { initial: { opacity: 0, x: 28 }, animate: { opacity: 1, x: 0 } }
    : { initial: { opacity: 0, x: 28 }, whileInView: { opacity: 1, x: 0 }, viewport: VIEWPORT_ONCE };

  return (
    <motion.div className={className} style={style} {...props} transition={{ duration, delay, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

export function ImageReveal({ children, delay = 0, duration = 0.75, className = '', style = {}, onLoad = false }) {
  const props = onLoad
    ? { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } }
    : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_ONCE };

  return (
    <motion.div className={className} style={style} {...props} transition={{ duration, delay, ease: EASE_OUT }}>
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, staggerDelay = 0.12, delayChildren = 0.05, className = '', style = {}, onLoad = false }) {
  const props = onLoad
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: VIEWPORT_ONCE };

  return (
    <motion.div
      className={className}
      style={style}
      variants={staggerContainerVariants(staggerDelay, delayChildren)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', style = {}, variants = fadeUpVariants(28, 0.6) }) {
  return (
    <motion.div className={className} style={style} variants={variants}>
      {children}
    </motion.div>
  );
}

export function AccordionTransition({ isOpen, children }) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          style={{ overflow: 'hidden' }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
