/** Albums ordered by the day they came out, not only the year. */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import type { Album } from '@/api/subsonic';
import { splitArtistAlbums } from '@/lib/artistAlbums';
import { releaseValue } from '@/lib/releaseDate';

const march = { year: 2026, month: 3, day: 14 };
const november = { year: 2026, month: 11, day: 2 };

describe('releaseValue', () => {
  it('falls back to releaseDate when the original one is empty', () => {
    const album: Album = { id: '1', name: 'A', year: 2026, originalReleaseDate: {}, releaseDate: march };
    assert.equal(releaseValue(album), 20260314);
  });

  it('prefers the original date, then the bare year, then nothing', () => {
    assert.equal(releaseValue({ id: '1', name: 'A', originalReleaseDate: march, releaseDate: november }), 20260314);
    assert.equal(releaseValue({ id: '1', name: 'A', year: 2026, originalReleaseDate: {}, releaseDate: {} }), 20260000);
    assert.equal(releaseValue({ id: '1', name: 'A' }), -Infinity);
  });
});

describe('splitArtistAlbums', () => {
  it('puts the newest first within a year, undated ones last', () => {
    const albums: Album[] = [
      { id: 'none', name: 'None' },
      { id: 'mar', name: 'Mar', year: 2026, releaseDate: march },
      { id: 'none2', name: 'None 2' },
      { id: 'nov', name: 'Nov', year: 2026, releaseDate: november },
      { id: 'old', name: 'Old', year: 2025 },
    ];
    assert.deepEqual(
      splitArtistAlbums(albums, []).own.map((a) => a.id),
      ['nov', 'mar', 'old', 'none', 'none2'],
    );
  });
});
