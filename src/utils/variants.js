// Shared Framer Motion variants used across the sections.

export const fadeInRight = (delay = 0) => ({
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, delay, ease: "easeOut" },
  },
});

export const fadeInLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, delay, ease: "easeOut" },
  },
});
