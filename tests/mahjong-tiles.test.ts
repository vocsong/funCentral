import { describe, expect, it } from 'vitest';
// @ts-expect-error The browser module has no type declarations.
import { tile, tileName } from '../static/mahjong/tile-art.js';

const kinds = Array.from({ length: 46 }, (_, k) => k);
const count = (text: string, part: string) => text.split(part).length - 1;
const label = (k: number) => tile(k).match(/<text[^>]*>(.*?)<\/text>/)?.[1] ?? '';

describe('Mahjong tile faces', () => {
  it('draws as many sticks and rings as the tile is worth', () => {
    // 1 Bamboo is a bird and 1 Circles a single large flower.
    for (let n = 2; n <= 9; n++) {
      expect(count(tile(8 + n), 'M-1.8 0H1.8'), tileName(8 + n)).toBe(n);
      const rings = [...tile(17 + n).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="#faf5dc"/g)]
        .map(m => [+m[1], +m[2], +m[3] / 0.62]);
      expect(rings, tileName(17 + n)).toHaveLength(n);
      rings.forEach(([x, y, r], i) => rings.slice(i + 1).forEach(([x2, y2]) =>
        expect(Math.hypot(x - x2, y - y2), `${tileName(17 + n)} rings overlap`).toBeGreaterThanOrEqual(2 * r)));
    }
  });

  it('labels each tile and keeps every face distinct', () => {
    const suit = '123456789';
    expect(kinds.map(label).join('')).toBe(suit + suit + suit + 'ESWNCFP' + '1234' + '1234');
    expect(new Set(kinds.map(k => tile(k).replace(/<text.*<\/text>|(aria-label|title)="[^"]*"/g, ''))).size).toBe(46);
    for (const k of kinds) expect(tile(k)).toContain(`aria-label="${tileName(k)}"`);
  });

  it('shows the same anonymous back for anything that is not a tile', () => {
    for (const k of [null, undefined, -1, 46, 1.5]) expect(tile(k)).toBe(tile(null));
    expect(tile(null)).toContain('aria-label="Face down"');
    expect(tile(null)).not.toContain('<text');
  });
});
