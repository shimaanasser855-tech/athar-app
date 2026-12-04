// Every photo must be licensed. Add one entry per image with its source and license; never ship an image without credit info.
export type Img = { src: string; alt: { ar: string; en: string }; credit: string; license: string }
export const images: Record<string, Img> = {
  // 'sewing-workshop': { src: '/images/sewing-workshop.jpg', alt: { ar: 'ورشة خياطة', en: 'Sewing workshop' }, credit: 'Photographer / source URL', license: 'e.g. Unsplash License' },
}
