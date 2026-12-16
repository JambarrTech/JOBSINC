export const cardTokens = {
  color: {
    bg: '#FFFFFF',
    border: '#E7E5E4',
    borderHover: 'rgba(255, 106, 0, 0.4)',
    text: '#2A2522',
    muted: '#5F5750',
    tint: '#FFF1E6',
    accent: '#FF6A00',
    accentText: '#B04400',
  },
  radius: {
    card: 16,
    logo: 12,
    pill: 999,
  },
  space: {
    card: 24,
    cardMobile: 20,
    gap: 12,
  },
  motion: {
    hoverMs: 180,
    favMs: 180,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  touch: 44,
} as const;
