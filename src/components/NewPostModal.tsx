import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Eye, Upload, Tag, Calendar, Hash } from 'lucide-react';
import RichTextEditor from './RichTextEditor';
import { Post } from '../services/posts';
import { Category } from '../services/categories';

interface NewPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (post: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  categories: Category[];
  isLoading?: boolean;
}

interface PostFormData {
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  status: 'Draft' | 'Published';
  tags: string[];
  categoryId?: string;
  excerpt?: string;
}

const NewPostModal: React.FC<NewPostModalProps> = ({ isOpen, onClose, onSubmit, categories, isLoading = false }) => {
  const [formData, setFormData] = useState<PostFormData>({
    title: '',
    slug: '',
    content: '',
    imageUrl: '',
    status: 'Draft',
    tags: [],
    categoryId: '',
    excerpt: '',
  });

  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isDragOver, setIsDragOver] = useState(false);

  // Auto-generate slug from title
  useEffect(() => {
    if (formData.title) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.title]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    }
    
    if (!formData.slug.trim()) {
      newErrors.slug = 'Slug is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Body scroll lock while open
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  const submitWithStatus = async (status: 'Draft' | 'Published') => {
    const prev = formData.status;
    setFormData((p) => ({ ...p, status }));
    await handleSubmit(status);
    setFormData((p) => ({ ...p, status: prev }));
  };

  const handleSubmit = async (_statusOverride?: 'Draft' | 'Published') => {
    if (!validateForm()) return;
    try {
      await onSubmit({
        title: formData.title,
        slug: formData.slug,
        content: formData.content,
        imageUrl: formData.imageUrl,
        status: _statusOverride ?? formData.status,
        tags: formData.tags,
        categoryId: formData.categoryId,
      });
      // Reset form on success
      setFormData({ title: '', slug: '', content: '', imageUrl: '', status: 'Draft', tags: [], categoryId: '', excerpt: '' });
      onClose();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

      if (!isOpen) return null;

      return (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="h-screen w-screen bg-white dark:bg-gray-900 flex flex-col shadow-2xl"
            >
              {/* Top toolbar */}
              <div className="sticky top-0 z-[101] border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-gray-900/70">
                <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Posts</div>
                    <span className="text-gray-300">/</span>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">Add New Post</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => submitWithStatus('Draft')}
                      disabled={isLoading}
                      className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50"
                    >
                      Save draft
                    </button>
                    <button
                      onClick={() => formData.slug && window.open(`/blog/${formData.slug}`, '_blank')}
                      className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-1"
                    >
                      <Eye className="w-4 h-4" /> Preview
                    </button>
                    <button
                      onClick={() => submitWithStatus('Published')}
                      disabled={isLoading}
                      className="px-4 py-2 text-sm rounded-md bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" /> Publish
                    </button>
                    <button onClick={onClose} aria-label="Close editor" className="ml-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Editor body */}
              <div className="flex-1 overflow-hidden">
                <div className="h-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px]">
                  {/* Main editor */}
                  <div className="overflow-y-auto">
                    <div className="mx-auto max-w-3xl px-4 py-6 space-y-6">
                      {/* Title */}
                      <div>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="Add title"
                          className={`w-full bg-transparent text-3xl md:text-4xl font-bold outline-none placeholder:text-gray-400 dark:placeholder:text-gray-600 border-b pb-2 ${
                            errors.title ? 'border-red-500' : 'border-transparent hover:border-gray-200 dark:hover:border-gray-800 focus:border-gray-300 dark:focus:border-gray-700'
                          }`}
                        />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                      </div>

                      {/* Slug */}
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Hash className="w-4 h-4" />
                        <span>/blog/</span>
                        <input
                          type="text"
                          value={formData.slug}
                          onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                          placeholder="your-post-slug"
                          className={`flex-1 bg-transparent px-2 py-1 rounded-md border ${
                            errors.slug ? 'border-red-500' : 'border-gray-200 dark:border-gray-800'
                          }`}
                        />
                        {errors.slug && <span className="text-red-500 text-xs ml-2">{errors.slug}</span>}
                      </div>

                      {/* Editor */}
                      <div>
                        <div className={`rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden ${errors.content ? 'ring-1 ring-red-500' : ''}`}>
                          <RichTextEditor
                            value={formData.content}
                            onChange={(content) => setFormData({ ...formData, content })}
                            placeholder="Start writing..."
                            editorHeight="60vh"
                          />
                        </div>
                        {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Settings sidebar */}
                  <aside className="border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-800 overflow-y-auto bg-gray-50 dark:bg-gray-950">
                    <div className="px-4 py-6 space-y-6">
                      {/* Status & visibility */}
                      <section className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4 space-y-3">
                        <div className="text-sm font-semibold">Status & visibility</div>
                        <div className="grid grid-cols-1 gap-3">
                          <label className="text-sm text-gray-600 dark:text-gray-400">Status</label>
                          <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Draft' | 'Published' })}
                            className="w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                          >
                            <option value="Draft">Draft</option>
                            <option value="Published">Published</option>
                          </select>
                          <label className="text-sm text-gray-600 dark:text-gray-400">Publish</label>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">Now</span>
                          </div>
                        </div>
                        <div className="pt-2 flex gap-2">
                          <button onClick={() => submitWithStatus('Draft')} className="flex-1 px-3 py-2 text-sm border rounded-md">Save draft</button>
                          <button onClick={() => submitWithStatus('Published')} className="flex-1 px-3 py-2 text-sm rounded-md bg-blue-600 text-white">Publish</button>
                        </div>
                      </section>

                      {/* Category */}
                      <section className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4 space-y-3">
                        <div className="text-sm font-semibold">Category</div>
                        <select
                          value={formData.categoryId}
                          onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                          className="w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                        >
                          <option value="">Select a category</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                          ))}
                        </select>
                      </section>

                      {/* Tags */}
                      <section className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4 space-y-3">
                        <div className="text-sm font-semibold">Tags</div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={handleKeyPress}
                            placeholder="Add tag and press Enter"
                            className="flex-1 px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                          />
                          <button onClick={addTag} disabled={!tagInput.trim()} className="px-3 py-2 text-sm rounded-md bg-gray-100 dark:bg-gray-800 disabled:opacity-50">
                            Add
                          </button>
                        </div>
                        {formData.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {formData.tags.map((tag) => (
                              <span key={tag} className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                <Tag className="w-3 h-3" /> {tag}
                                <button onClick={() => removeTag(tag)} className="ml-1 hover:text-red-600">×</button>
                              </span>
                            ))}
                          </div>
                        )}
                      </section>

                      {/* Featured Image */}
                      <section className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4 space-y-3">
                        <div className="text-sm font-semibold">Featured image</div>
                        <div
                          className={`relative border-2 border-dashed rounded-md p-4 transition ${
                            isDragOver ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-800'
                          }`}
                          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                          onDragLeave={() => setIsDragOver(false)}
                          onDrop={(e) => { e.preventDefault(); setIsDragOver(false); /* handle file */ }}
                        >
                          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                            <Upload className="w-6 h-6 mx-auto mb-2" />
                            Drag & drop or paste image URL
                          </div>
                          <input
                            type="url"
                            value={formData.imageUrl}
                            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                            placeholder="https://example.com/image.jpg"
                            className="mt-3 w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                          />
                        </div>
                      </section>

                      {/* Excerpt */}
                      <section className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-4 space-y-2">
                        <div className="text-sm font-semibold">Excerpt</div>
                        <textarea
                          value={formData.excerpt}
                          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                          rows={3}
                          placeholder="Write a short summary for this post..."
                          className="w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                        />
                      </section>
                    </div>
                  </aside>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      );
    };

  export default NewPostModal;
