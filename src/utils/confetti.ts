export const triggerConfetti = async () => {
  if (typeof window === 'undefined') return;
  // Respeito a usuários com preferência de movimento reduzido
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  try {
    const confetti = (await import('canvas-confetti')).default;
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#b6ff28', '#d5ff8c', '#f5f5f3', '#7da628', '#b7b7ae'],
    });
  } catch {
    // Graceful fallback if confetti fails to load
  }
};
