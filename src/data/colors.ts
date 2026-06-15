export type Category = 'Reaction' | 'Memory' | 'Verbal' | 'Visual';

export const COLORS: Record<Category, string> = {
  Reaction: 'oklch(0.6843 0.2045 24.3)',
  Memory: 'oklch(0.8139 0.1654 75.39)',
  Verbal: 'oklch(0.7085 0.1426 168.5)',
  Visual: 'oklch(0.4208 0.2542 265.77)',
};
