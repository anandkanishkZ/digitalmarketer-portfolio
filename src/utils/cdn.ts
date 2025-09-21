// Helpers for transforming Cloudinary delivery URLs for optimized rendering
// Safe no-op for non-Cloudinary URLs

export function transformCloudinary(url: string, transformation: string): string {
  if (!url) return url;
  try {
    const u = new URL(url);
    if (!/cloudinary\.com$/.test(u.hostname) && !/res\.cloudinary\.com$/.test(u.hostname)) {
      return url;
    }
    // Insert transformation right after '/upload/' segment
    const marker = '/upload/';
    const idx = url.indexOf(marker);
    if (idx === -1) return url;
    // Avoid duplicating if already transformed
    if (url.slice(idx + marker.length).startsWith(transformation)) return url;
    return `${url.slice(0, idx + marker.length)}${transformation}/${url.slice(idx + marker.length)}`;
  } catch {
    return url;
  }
}

export function cloudinaryThumb(url: string, width = 800): string {
  return transformCloudinary(url, `f_auto,q_auto,c_fill,g_auto,w_${width}`);
}

export function cloudinaryHero(url: string, width = 1600): string {
  return transformCloudinary(url, `f_auto,q_auto,c_fill,g_auto,w_${width}`);
}
