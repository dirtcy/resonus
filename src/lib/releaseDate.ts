/** When a record came out, to the day, for the lists that put the newest first. */
import type { Album } from '@/api/subsonic';

/**
 * The release date as one comparable number (YYYYMMDD), or -Infinity when the
 * record does not say.
 *
 * A record released this March and one released this November are the same
 * `year`, which is the only thing `getAlbumList2` sorts by: the server breaks
 * that tie with the album name, so "New releases" came out as a slice of the
 * alphabet. The day is in the answer already (OpenSubsonic), and this is what
 * reads it.
 *
 * Navidrome answers a date it does not have with `{}`, not by leaving it out,
 * so it is the year inside that says whether there is one.
 */
export function releaseValue(album: Album): number {
  const d = album.originalReleaseDate?.year ? album.originalReleaseDate : album.releaseDate;
  if (d?.year) return d.year * 10000 + (d.month ?? 0) * 100 + (d.day ?? 0);
  return album.year != null ? album.year * 10000 : -Infinity;
}

/** Newest first. Two with no date at all tie, where the subtraction is NaN. */
export function newestFirst(a: Album, b: Album): number {
  return releaseValue(b) - releaseValue(a) || 0;
}
