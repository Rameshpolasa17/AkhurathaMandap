/**
 * THIS YEAR'S PHOTOS — the Ganesh idol and the Ganga Harathi, 2026.
 *
 * Every file here is a real photograph in  src/assets/images/  (already
 * resized by  tools/optimize-images.ps1 ; the full-size originals are kept in
 *  originals/ ). Near-identical shots were left out so the grids don't repeat
 * themselves — add or reorder entries freely. The first entry of each list is
 * the featured (largest) photo.
 */
export interface FestivalPhoto {
  src: string;
  alt: string;
  /** Short label shown on the tile and in the full-screen preview. */
  caption: string;
  /** Pixel size of the file, so tiles reserve the right shape. */
  width: number;
  height: number;
}

/**
 * The single feature photograph on the home page — change this one line to
 * put a different photo in the spotlight.
 */
export const RAJA_FEATURE_PHOTO: FestivalPhoto = {
  src: 'assets/images/1000285405.jpg',
  alt: 'Siricilla Ka Raja 2026',
  caption: 'Siricilla Ka Raja',
  width: 960,
  height: 1023,
};

export const GANESH_2026_PHOTOS: FestivalPhoto[] = [
  {
    src: 'assets/images/1000284382.jpg',
    alt: 'Ganesh idol at the mandap',
    caption: 'Darshan',
    width: 1200,
    height: 1600,
  },
  {
    src: 'assets/images/1000285411.jpg',
    alt: 'Ganesh idol with sparklers',
    caption: 'Sparklers',
    width: 768,
    height: 1318,
  },
  {
    src: 'assets/images/1000289745.png',
    alt: 'Tiger under the idol',
    caption: 'Tiger',
    width: 1086,
    height: 1448,
  },
  {
    src: 'assets/images/1000286314.jpg',
    alt: 'Mandap decoration',
    caption: 'Mandap',
    width: 1200,
    height: 1600,
  },
  {
    src: 'assets/images/1000289716.png',
    alt: 'Idol holding an axe',
    caption: 'Axe',
    width: 1086,
    height: 1448,
  },
  {
    src: 'assets/images/1000289722.png',
    alt: 'Idol holding beads',
    caption: 'Beads',
    width: 1086,
    height: 1448,
  },
  {
    src: 'assets/images/1000288562.jpg',
    alt: 'Ganesh idol face',
    caption: 'Face',
    width: 1200,
    height: 1600,
  },
  {
    src: 'assets/images/1000291315.jpg',
    alt: 'Idol on the vehicle before the procession',
    caption: 'Procession',
    width: 1200,
    height: 1600,
  },
  {
    src: 'assets/images/1000288618.jpg',
    alt: 'AKM written in flower petals',
    caption: 'AKM in flowers',
    width: 1600,
    height: 1200,
  },
];

export const HARATHI_2026_PHOTOS: FestivalPhoto[] = [
  {
    src: 'assets/images/1000284304.jpg',
    alt: 'Ganga Harathi',
    caption: 'Ganga Harathi',
    width: 1200,
    height: 1600,
  },
  {
    src: 'assets/images/1000284313.jpg',
    alt: 'Harathi in front of the mandap',
    caption: 'Harathi',
    width: 1200,
    height: 1600,
  },
  {
    src: 'assets/images/1000284295.jpg',
    alt: 'Mandap at night',
    caption: 'Evening at the mandap',
    width: 1600,
    height: 900,
  },
];
