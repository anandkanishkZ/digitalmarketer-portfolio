import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image, Plus, ExternalLink, Copy, Trash2, RefreshCw } from 'lucide-react';
import { uploadImageToCloudinary } from '../utils/cloudinary';
import { addMedia, listMediaPage, deleteMediaIndex, type MediaItem } from '../services/media';
import { cloudinaryThumb } from '../utils/cdn';
import { MediaGridSkeleton } from './SkeletonLoader';
import type { QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';

interface MediaLibraryProps {
  onImageSelect?: (imageUrl: string) => void;
  selectionMode?: boolean;
}

const MediaLibrary: React.FC<MediaLibraryProps> = ({ onImageSelect, selectionMode = false }) => {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [mediaCursor, setMediaCursor] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [uploadingImages, setUploadingImages] = useState<Set<string>>(new Set());

  // Load media from Firestore
  const refreshMedia = async () => {
    setLoadingMedia(true);
    try {
      const { items, nextCursor } = await listMediaPage({ pageSize: 24 });
      setMedia(items);
      setMediaCursor(nextCursor);
    } catch (err) {
      console.warn('Failed to load media:', err);
      setMedia([]);
      setMediaCursor(null);
    } finally {
      setLoadingMedia(false);
    }
  };

  // Handle file upload
  const handleFileUpload = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const uploadIds = fileArray.map(() => Math.random().toString(36));
    
    // Add upload IDs to tracking set
    setUploadingImages(prev => new Set([...prev, ...uploadIds]));
    
    try {
      const uploadPromises = fileArray.map(async (file, index) => {
        try {
          // Upload to Cloudinary
          const imageUrl = await uploadImageToCloudinary(file);
          
          // Add to Firestore media collection
          const mediaItem = {
            url: imageUrl,
            publicId: imageUrl.split('/').pop()?.split('.')[0] || file.name,
            format: file.type.split('/')[1],
            bytes: file.size,
            folder: 'portfolio',
            resourceType: 'image',
          };
          
          const id = await addMedia(mediaItem);
          return { ...mediaItem, id };
        } finally {
          // Remove upload ID from tracking set
          setUploadingImages(prev => {
            const newSet = new Set(prev);
            newSet.delete(uploadIds[index]);
            return newSet;
          });
        }
      });
      
      const uploadedItems = await Promise.all(uploadPromises);
      
      // Add uploaded items to the beginning of the media list
      setMedia(prev => [...uploadedItems, ...prev]);
      
    } catch (error) {
      console.error('Upload failed:', error);
      alert(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  // Load more media
  const loadMoreMedia = async () => {
    if (!mediaCursor || loadingMedia) return;
    
    setLoadingMedia(true);
    try {
      const { items, nextCursor } = await listMediaPage({ 
        pageSize: 24, 
        cursor: mediaCursor 
      });
      setMedia(prev => [...prev, ...items]);
      setMediaCursor(nextCursor);
    } catch (err) {
      console.warn('Failed to load more media:', err);
    } finally {
      setLoadingMedia(false);
    }
  };

  // Delete media item
  const deleteMedia = async (item: MediaItem) => {
    if (!item.id) return;
    
    if (!confirm('Remove this image from the library? (This won\'t delete it from Cloudinary)')) {
      return;
    }
    
    try {
      await deleteMediaIndex(item.id);
      setMedia(prev => prev.filter(x => x.id !== item.id));
    } catch (error) {
      console.error('Failed to delete media:', error);
      alert('Failed to remove image from library');
    }
  };

  // Copy URL to clipboard
  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      // You could add a toast notification here
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
    }
  };

  // Load media on component mount
  useEffect(() => {
    refreshMedia();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Media Library</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage your images and media assets
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Upload Button */}
          <label className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer">
            <Plus className="w-4 h-4" />
            Upload Images
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  handleFileUpload(e.target.files);
                }
              }}
            />
          </label>
          
          {/* Refresh Button */}
          <button
            onClick={refreshMedia}
            disabled={loadingMedia}
            className="px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"
          >
            {loadingMedia ? (
              <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Upload Progress */}
      {uploadingImages.size > 0 && (
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm font-medium">
              Uploading {uploadingImages.size} image{uploadingImages.size > 1 ? 's' : ''}...
            </span>
          </div>
        </div>
      )}

      {/* Media Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Media Library ({media.length})
            </h3>
          </div>
          
          {loadingMedia && media.length === 0 ? (
            <MediaGridSkeleton />
          ) : media.length === 0 ? (
            <div className="text-center py-12">
              <Image className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">No media files in library</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                Upload images to get started
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {media.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`relative group border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow ${
                      selectionMode ? 'cursor-pointer hover:border-blue-500' : ''
                    }`}
                    onClick={() => {
                      if (selectionMode && onImageSelect) {
                        onImageSelect(item.url);
                      }
                    }}
                  >
                    <img
                      src={cloudinaryThumb(item.url, 300)}
                      alt={item.publicId}
                      className="w-full h-32 object-cover"
                      loading="lazy"
                    />
                    <div className="p-2">
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate" title={item.publicId}>
                        {item.publicId.split('/').pop()}
                      </p>
                      <div className="flex items-center justify-between mt-1">
                        {item.width && item.height && (
                          <span className="text-xs text-gray-500">
                            {item.width}×{item.height}
                          </span>
                        )}
                        {item.bytes && (
                          <span className="text-xs text-gray-500">
                            {(item.bytes / 1024).toFixed(0)}KB
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Hover Actions */}
                    {!selectionMode && (
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            copyToClipboard(item.url);
                          }}
                          className="px-2 py-1 text-xs bg-gray-600 text-white rounded hover:bg-gray-700"
                          title="Copy URL"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        {item.id && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteMedia(item);
                            }}
                            className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              
              {/* Load More Button */}
              {mediaCursor && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={loadMoreMedia}
                    disabled={loadingMedia}
                    className="px-4 py-2 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"
                  >
                    {loadingMedia ? 'Loading...' : 'Load More'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MediaLibrary;
