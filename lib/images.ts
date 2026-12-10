import manifest from './image-manifest.json';

export type PhotoKey = keyof typeof manifest;

export type Picture =
  | {
      /** File name (without extension) of a photo in assets/photos */
      src: PhotoKey;
      alt: string;
      /** CSS object-position, used to choose the crop */
      position?: string;
    }
  | {
      /** Clearly replaceable placeholder shown until a real photo is added */
      placeholder: string;
      alt?: undefined;
      position?: undefined;
    };

export function photo(key: PhotoKey) {
  return manifest[key];
}

export function isPhoto(p: Picture): p is Extract<Picture, { src: PhotoKey }> {
  return 'src' in p;
}
