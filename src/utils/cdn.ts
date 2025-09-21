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

// Optimized transformations for different use cases
export function cloudinaryThumb(url: string, width = 400): string {
  return transformCloudinary(url, `f_auto,q_auto:low,c_fill,g_auto,w_${width},h_${Math.round(width * 0.75)}`);
}

export function cloudinaryHero(url: string, width = 1920): string {
  return transformCloudinary(url, `f_auto,q_auto:good,c_fill,g_auto,w_${width},h_${Math.round(width * 0.5625)}`);
}

export function cloudinaryAvatar(url: string, size = 200): string {
  return transformCloudinary(url, `f_auto,q_auto,c_fill,g_face,w_${size},h_${size},r_max`);
}

export function cloudinaryCard(url: string, width = 600): string {
  return transformCloudinary(url, `f_auto,q_auto,c_fill,g_auto,w_${width},h_${Math.round(width * 0.6667)}`);
}

// Responsive image transformations
export function cloudinaryResponsive(url: string, sizes: number[] = [400, 800, 1200, 1600]): string {
  const baseTransform = 'f_auto,q_auto,c_fill,g_auto';
  const srcSet = sizes.map(size => 
    `${transformCloudinary(url, `${baseTransform},w_${size}`)} ${size}w`
  ).join(', ');
  
  return srcSet;
}

// WebP format with fallback
export function cloudinaryWebP(url: string, width = 800): string {
  return transformCloudinary(url, `f_webp,q_auto,c_fill,g_auto,w_${width}`);
}

// Ultra-low quality placeholder for lazy loading
export function cloudinaryPlaceholder(url: string, width = 50): string {
  return transformCloudinary(url, `f_auto,q_auto:low,c_fill,g_auto,w_${width},e_blur:300`);
}
