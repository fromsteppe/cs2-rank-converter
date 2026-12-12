import {
  ELO_RANGE,
  FACEIT_LEVELS,
  PREMIER_PERCENTILE,
  PREMIER_RANGE,
  PREMIER_TIERS,
  PREMIER_TO_ELO,
} from './data/rankMapping.ts';
import type { Curve, FaceitLevel, PremierTier } from './data/rankMapping.ts';

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function interpolate(curve: Curve, x: number, inverse = false): number {
  const from = inverse ? 1 : 0;
  const to = inverse ? 0 : 1;
  const first = curve[0];
  const last = curve[curve.length - 1];
  if (x <= first[from]) return first[to];
  if (x >= last[from]) return last[to];
  for (let i = 1; i < curve.length; i++) {
    const a = curve[i - 1];
    const b = curve[i];
    if (x <= b[from]) {
      const t = (x - a[from]) / (b[from] - a[from]);
      return a[to] + t * (b[to] - a[to]);
    }
  }
  return last[to];
}

export const premierToElo = (rating: number) =>
  Math.round(interpolate(PREMIER_TO_ELO, clamp(rating, PREMIER_RANGE.min, PREMIER_RANGE.max)));

export const eloToPremier = (elo: number) =>
  Math.round(interpolate(PREMIER_TO_ELO, clamp(elo, ELO_RANGE.min, ELO_RANGE.max), true) / 10) * 10;

export const premierTier = (rating: number): PremierTier =>
  PREMIER_TIERS.findLast((tier) => rating >= tier.min) ?? PREMIER_TIERS[0];

export const faceitLevel = (elo: number): FaceitLevel =>
  FACEIT_LEVELS.findLast((level) => elo >= level.min) ?? FACEIT_LEVELS[0];

export const percentileBelow = (rating: number) => interpolate(PREMIER_PERCENTILE, rating);

export function formatTopShare(below: number): string {
  const top = 100 - below;
  if (top < 0.1) return 'Top 0.1%';
  return `Top ${top < 1 ? top.toFixed(2) : top.toFixed(1)}%`;
}
