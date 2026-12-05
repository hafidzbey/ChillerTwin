/**
 * ChillerTwin · Domain configuration
 *
 * Single source of truth for the ChillerTwin central chilled-water plant
 * digital-twin product identity, its Material 3 accent mapping, and the
 * feature surface it exposes. Display-only constants — never mutate
 * business/API/DB logic.
 */
export const domainConfig = {
  appName: 'ChillerTwin',
  tagline: 'Interactive 3D Central Chiller Plant Digital Twin',
  domain: 'chiller-plant-twin',
  accent: 'var(--m3-primary)',
  accentContainer: 'var(--m3-primary-container)',
  surface: 'var(--m3-surface-container-low)',
  outline: 'var(--m3-outline-variant)',
  features: ['3D plant scene', 'HVAC telemetry', 'Layer visibility', 'Vitest tests'],
  radius: {
    button: 'rounded-md',
    card: 'rounded-2xl',
  },
} as const;
