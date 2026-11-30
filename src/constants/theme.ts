/**
 * ============================================================================
 * DESIGN THEME TOKENS: MIDNIGHT BLUE
 * ============================================================================
 * Centralized color palette configuration.
 * All UI components reference these tokens or their corresponding CSS classes.
 */
export const theme = {
  primary: '#142B4A',     // Midnight Navy (buttons, wordmark, focal accents)
  secondary: '#496783',   // Steel Blue (subtitles, secondary tags, icons)
  accent: '#5B91C5',      // Slate / Sky Accent (hover states, active indicators)
  background: '#F5F7FA',  // Cool Off-White (page canvas)
  surface: '#FFFFFF',     // Pure White (card surfaces, modal backgrounds)
  heading: '#172334',     // Deep Midnight (h1-h4 headings, high-contrast text)
  body: '#66758A',        // Slate Gray (body copy, descriptions, details)
  border: '#DCE3EC',      // Soft Slate Border (dividers, card outlines)
  dark: '#0E1B2B'         // Dark Navy (deep contrast elements)
} as const;

export type ThemeColors = typeof theme;
