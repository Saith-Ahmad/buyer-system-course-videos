const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const base = `https://res.cloudinary.com/${cloud}/video/upload`;

type Asset = { publicId: string; version: number; format: string };

/** Original file, no on-the-fly transformation (works on every Cloudinary plan and file size). */
export function videoSrc(v: Asset) {
  return `${base}/v${v.version}/${v.publicId}.${v.format}`;
}

/** Poster frame grabbed 2 seconds in. */
export function posterSrc(v: Asset, width = 1280) {
  return `${base}/so_2,w_${width},c_fill,ar_16:9,q_auto,f_jpg/v${v.version}/${v.publicId}.jpg`;
}
