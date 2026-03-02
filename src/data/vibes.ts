import type { VibeOption } from '../types/index.ts';

export const moodVibes: VibeOption[] = [
  { id: 'romantic', label: 'Romantic', emoji: '\u{1F56F}\uFE0F', description: 'Candlelit, intimate, cozy' },
  { id: 'chill', label: 'Chill', emoji: '\u2615', description: 'Laid-back, relaxed, easy' },
  { id: 'fancy', label: 'Fancy', emoji: '\u2728', description: 'Upscale, elegant, impressive' },
  { id: 'adventurous', label: 'Adventurous', emoji: '\u{1F5FA}\uFE0F', description: 'Unique, unexpected, memorable' },
  { id: 'fun', label: 'Fun & Lively', emoji: '\u{1F389}', description: 'Energetic, social, exciting' },
  { id: 'cozy', label: 'Cozy', emoji: '\u{1F6CB}\uFE0F', description: 'Warm, snug, homey' },
  { id: 'classy', label: 'Classy', emoji: '\u{1F3A9}', description: 'Sophisticated, polished, refined' },
  { id: 'hidden-gem', label: 'Hidden Gem', emoji: '\u{1F48E}', description: 'Off the beaten path, local favorites' },
];

export const activityVibes: VibeOption[] = [
  { id: 'cafe', label: 'Cafe', emoji: '\u2615', description: 'Coffee, pastries, casual conversation' },
  { id: 'restaurant', label: 'Restaurant', emoji: '\u{1F37D}\uFE0F', description: 'Sit-down dining, good food' },
  { id: 'drinks', label: 'Drinks', emoji: '\u{1F378}', description: 'Cocktails, wine bar, craft beer' },
  { id: 'speakeasy', label: 'Speakeasy', emoji: '\u{1F943}', description: 'Hidden bars, craft cocktails' },
  { id: 'outdoors', label: 'Outdoors', emoji: '\u{1F33F}', description: 'Parks, patios, fresh air' },
  { id: 'walk-talk', label: 'Walk & Talk', emoji: '\u{1F6B6}', description: 'Scenic strolls, exploring the area' },
  { id: 'rooftop', label: 'Rooftop', emoji: '\u{1F306}', description: 'Views, open air, skyline' },
  { id: 'games', label: 'Games', emoji: '\u{1F3AE}', description: 'Arcade, board games, mini golf' },
  { id: 'live-music', label: 'Live Music', emoji: '\u{1F3B5}', description: 'Concerts, jazz bars, open mic' },
  { id: 'art-culture', label: 'Art & Culture', emoji: '\u{1F3A8}', description: 'Museums, galleries, theater' },
];

export const allVibes: VibeOption[] = [...moodVibes, ...activityVibes];
