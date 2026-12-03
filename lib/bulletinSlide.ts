export type BulletinSlide = {
  src: string;
  alt: string;
  width: number;
  height: number;
  imageClassName?: string;
  media?: "image" | "video";
  poster?: string;
};