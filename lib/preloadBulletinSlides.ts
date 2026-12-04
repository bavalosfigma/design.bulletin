import type { BulletinSlide } from "@/lib/bulletinSlide";
import { withBasePath } from "@/lib/withBasePath";

function preloadImage(src: string): Promise<void> {
  const url = withBasePath(src);
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => {
      void img.decode().then(resolve).catch(() => resolve());
    };
    img.onerror = () => reject(new Error(url));
    img.src = url;
  });
}

function preloadVideo(src: string, poster?: string): Promise<void> {
  const tasks: Promise<void>[] = [];
  if (poster) {
    tasks.push(preloadImage(poster).catch(() => undefined));
  }
  tasks.push(
    new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "auto";
      video.muted = true;
      video.playsInline = true;

      const finish = () => {
        video.removeEventListener("loadeddata", finish);
        video.removeEventListener("error", onError);
        resolve();
      };
      const onError = () => {
        video.removeEventListener("loadeddata", finish);
        video.removeEventListener("error", onError);
        reject(new Error(withBasePath(src)));
      };

      video.addEventListener("loadeddata", finish);
      video.addEventListener("error", onError);
      video.src = withBasePath(src);
      video.load();
    }),
  );
  return Promise.all(tasks).then(() => undefined);
}

function preloadSlide(slide: BulletinSlide): Promise<void> {
  if (slide.media === "video") {
    return preloadVideo(slide.src, slide.poster).catch(() => undefined);
  }
  return preloadImage(slide.src).catch(() => undefined);
}

/** Waits for every slide asset (images, video, posters) before resolving. */
export async function preloadBulletinSlides(
  slides: BulletinSlide[],
): Promise<void> {
  if (slides.length === 0) {
    return;
  }
  await Promise.all(slides.map((slide) => preloadSlide(slide)));
}