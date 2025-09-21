import { addMedia, type MediaItem } from './media';

// Cloudinary configuration
const getCloudinaryConfig = () => {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;
  
  if (!cloudName || !uploadPreset) {
    throw new Error('Cloudinary configuration missing. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.');
  }
  
  return { cloudName, uploadPreset };
};

// Upload image to Cloudinary
export async function uploadImageToCloudinary(file: File, folder = 'portfolio'): Promise<CloudinaryUploadResponse> {
  const { cloudName, uploadPreset } = getCloudinaryConfig();
  
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);
  formData.append('folder', folder);
  
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data?.error?.message || 'Image upload failed');
  }
  
  return data;
}

// Cloudinary response interface
export interface CloudinaryUploadResponse {
  public_id: string;
  version: number;
  signature: string;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  tags: string[];
  bytes: number;
  type: string;
  etag: string;
  placeholder: boolean;
  url: string;
  secure_url: string;
  folder: string;
  original_filename: string;
}

// Cloudinary API resource interface
export interface CloudinaryResource {
  public_id: string;
  format: string;
  version: number;
  resource_type: string;
  type: string;
  created_at: string;
  bytes: number;
  width: number;
  height: number;
  folder: string;
  url: string;
  secure_url: string;
  tags?: string[];
  context?: Record<string, string>;
}

// Interface for raw API response
interface CloudinaryApiResource {
  public_id: string;
  format: string;
  version: number;
  resource_type: string;
  type: string;
  created_at: string;
  bytes: number;
  width: number;
  height: number;
  folder: string;
  url: string;
  secure_url: string;
  tags?: string[];
  context?: Record<string, string>;
}

// Fetch images from Cloudinary Admin API
export async function fetchCloudinaryImages(
  options: {
    folder?: string;
    maxResults?: number;
    nextCursor?: string;
    resourceType?: 'image' | 'video' | 'raw' | 'auto';
  } = {}
): Promise<{
  resources: CloudinaryResource[];
  nextCursor?: string;
  totalCount: number;
}> {
  const { cloudName } = getCloudinaryConfig();
  const { folder = 'portfolio' } = options;

  // Note: This requires server-side proxy or signed requests for production
  // For now, we'll use the unsigned search which has limitations
  const url = `https://res.cloudinary.com/${cloudName}/image/list/${folder}.json`;
  
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Cloudinary API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Transform the response to match our expected format
    const resources: CloudinaryResource[] = (data.resources || []).map((resource: CloudinaryApiResource) => ({
      public_id: resource.public_id,
      format: resource.format,
      version: resource.version,
      resource_type: resource.resource_type,
      type: resource.type,
      created_at: resource.created_at,
      bytes: resource.bytes,
      width: resource.width,
      height: resource.height,
      folder: resource.folder || folder,
      url: resource.url,
      secure_url: resource.secure_url,
      tags: resource.tags || [],
      context: resource.context || {},
    }));

    return {
      resources,
      nextCursor: data.next_cursor,
      totalCount: data.total_count || resources.length,
    };
  } catch (error) {
    console.error('Error fetching Cloudinary images:', error);
    
    // Fallback: Return empty results
    return {
      resources: [],
      totalCount: 0,
    };
  }
}

// Convert Cloudinary resource to MediaItem
export function cloudinaryResourceToMediaItem(resource: CloudinaryResource): Omit<MediaItem, 'id'> {
  return {
    url: resource.secure_url || resource.url,
    publicId: resource.public_id,
    format: resource.format,
    width: resource.width,
    height: resource.height,
    bytes: resource.bytes,
    folder: resource.folder,
    resourceType: resource.resource_type,
    uploadedAt: new Date(resource.created_at),
  };
}

// Sync Cloudinary images to Firestore media collection
export async function syncCloudinaryToFirestore(
  folder = 'portfolio',
  maxResults = 100
): Promise<{
  synced: number;
  errors: string[];
}> {
  const errors: string[] = [];
  let synced = 0;
  let nextCursor: string | undefined;

  try {
    do {
      const { resources, nextCursor: cursor } = await fetchCloudinaryImages({
        folder,
        maxResults: Math.min(maxResults - synced, 30),
        nextCursor,
      });

      for (const resource of resources) {
        try {
          const mediaItem = cloudinaryResourceToMediaItem(resource);
          await addMedia(mediaItem);
          synced++;
        } catch (error) {
          errors.push(`Failed to sync ${resource.public_id}: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }

      nextCursor = cursor;
    } while (nextCursor && synced < maxResults);

  } catch (error) {
    errors.push(`Sync operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }

  return { synced, errors };
}

// Upload and automatically add to Firestore
export async function uploadAndAddToLibrary(
  file: File,
  folder = 'portfolio'
): Promise<MediaItem> {
  try {
    // Upload to Cloudinary
    const uploadResult = await uploadImageToCloudinary(file, folder);
    
    // Create media item
    const mediaItem: Omit<MediaItem, 'id'> = {
      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      format: uploadResult.format,
      width: uploadResult.width,
      height: uploadResult.height,
      bytes: uploadResult.bytes,
      folder: uploadResult.folder,
      resourceType: uploadResult.resource_type,
    };
    
    // Add to Firestore
    const id = await addMedia(mediaItem);
    
    return { ...mediaItem, id };
  } catch (error) {
    throw new Error(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Delete from Cloudinary (requires signed request in production)
export async function deleteFromCloudinary(publicId: string): Promise<void> {
  // Note: This requires API key and signature for production
  // For now, we'll just remove from Firestore
  console.warn('Cloudinary deletion requires server-side implementation with API key/signature');
  console.log('Would delete:', publicId);
  
  // In production, you would make a signed request like:
  // const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     public_id: publicId,
  //     api_key: API_KEY,
  //     timestamp: Math.floor(Date.now() / 1000),
  //     signature: generateSignature(...)
  //   })
  // });
}

// Generate optimized image URLs
export function getOptimizedImageUrl(
  publicId: string,
  options: {
    width?: number;
    height?: number;
    quality?: 'auto' | number;
    format?: 'auto' | 'webp' | 'jpg' | 'png';
    crop?: 'fill' | 'fit' | 'scale' | 'crop';
    gravity?: 'auto' | 'center' | 'face';
  } = {}
): string {
  const { cloudName } = getCloudinaryConfig();
  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'fill',
    gravity = 'auto',
  } = options;

  const transformations: string[] = [];
  
  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  if (crop) transformations.push(`c_${crop}`);
  if (gravity) transformations.push(`g_${gravity}`);
  if (quality) transformations.push(`q_${quality}`);
  if (format) transformations.push(`f_${format}`);

  const transformationString = transformations.join(',');
  
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformationString}/${publicId}`;
}

// Get thumbnail URL
export function getThumbnailUrl(publicId: string, size = 300): string {
  return getOptimizedImageUrl(publicId, {
    width: size,
    height: size,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto',
    format: 'auto',
  });
}

// Get responsive image URLs
export function getResponsiveImageUrls(publicId: string): {
  thumbnail: string;
  small: string;
  medium: string;
  large: string;
  original: string;
} {
  const { cloudName } = getCloudinaryConfig();
  
  return {
    thumbnail: getThumbnailUrl(publicId, 150),
    small: getOptimizedImageUrl(publicId, { width: 400 }),
    medium: getOptimizedImageUrl(publicId, { width: 800 }),
    large: getOptimizedImageUrl(publicId, { width: 1200 }),
    original: `https://res.cloudinary.com/${cloudName}/image/upload/${publicId}`,
  };
}
