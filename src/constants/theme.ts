/**
 * ============================================================================
 * DESIGN THEME TOKENS: MODERN TECH PALETTE
 * ============================================================================
 * Centralized color palette configuration based on:
 * - Deep Navy: #0B1628
 * - Midnight Blue: #142B4A
 * - Royal Blue: #2456A6
 * - Electric Blue: #3B82F6
 * - Electric Cyan: #22D3EE
 * - Cool White: #F5F7FA
 * - Soft Blue Gray: #DCE6F1
 */
export const theme = {
  deepNavy: '#0B1628',
  midnightBlue: '#142B4A',
  royalBlue: '#2456A6',
  electricBlue: '#3B82F6',
  electricCyan: '#22D3EE',
  coolWhite: '#F5F7FA',
  softBlueGray: '#DCE6F1',

  // Semantic mappings
  primary: '#142B4A',
  secondary: '#2456A6',
  accent: '#3B82F6',
  cyan: '#22D3EE',
  backgroundDark: '#0B1628',
  backgroundLight: '#F5F7FA',
  surfaceDark: '#142B4A',
  surfaceLight: '#FFFFFF',
  textLight: '#F5F7FA',
  textDark: '#0B1628',
  borderDark: '#2456A6',
  borderLight: '#DCE6F1'
} as const;

export type ThemeColors = typeof theme;

