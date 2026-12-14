export const SITE = {
  name: 'Neststack',
  title: 'Neststack — Home Improvement, Finance & SaaS Engineering',
  description:
    'Premium guides and tools for your home, your money, and your software. Home improvement, personal finance, and SaaS development — under one roof.',
  url: 'https://neststack.io',
  author: 'Neststack',
};

export const CATEGORIES = [
  {
    slug: 'home-improvement',
    label: 'Home Improvement',
    tagline: 'Renovation, repair & DIY guides that actually save money.',
    icon: '🏠',
    accent: 'var(--accent-home)',
  },
  {
    slug: 'finance',
    label: 'Finance',
    tagline: 'Money decisions made simple — save, invest, grow.',
    icon: '💰',
    accent: 'var(--accent-finance)',
  },
  {
    slug: 'saas-dev',
    label: 'SaaS Development',
    tagline: 'Engineering deep-dives for developers building products.',
    icon: '⚡',
    accent: 'var(--accent-dev)',
  },
] as const;

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function readingTime(text: string | undefined) {
  if (!text) return 1;
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
