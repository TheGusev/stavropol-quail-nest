/** One cover per breed; other photographs remain available in its lightbox. */
export function birdGalleryCovers(photos: Record<string, string[]>) {
  return Object.entries(photos).flatMap(([breed, images]) => {
    const src = images[0];
    return src ? [{ breed, src, idx: 0 }] : [];
  });
}