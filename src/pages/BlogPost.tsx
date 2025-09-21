import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Calendar, User, Tag, ArrowLeft, MessageCircle, Send } from 'lucide-react';
import { getPostBySlug, type Post } from '../services/posts';
import DOMPurify from 'dompurify';
import { cloudinaryHero } from '../utils/cdn';
import { listCommentsForPost, type CommentItem } from '../services/comments';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../firebase';
import type { QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [commentsCursor, setCommentsCursor] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [loadingComments, setLoadingComments] = useState(false);
  const [author, setAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isContentInView = useInView(contentRef, { once: true });

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!slug) return;
      setLoading(true);
      const p = await getPostBySlug(slug);
      if (!active) return;
      if (!p || p.status !== 'Published') {
        setNotFound(true);
        setPost(null);
      } else {
        setPost(p);
        setNotFound(false);
      }
      setLoading(false);
    };
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    // Load approved comments for this post
    const loadComments = async () => {
      if (!post?.id) return;
      setLoadingComments(true);
      try {
        const { items, nextCursor } = await listCommentsForPost({ postId: post.id, pageSize: 10 });
        setComments(items);
        setCommentsCursor(nextCursor);
      } catch {
        setComments([]);
        setCommentsCursor(null);
      } finally {
        setLoadingComments(false);
      }
    };
    loadComments();
  }, [post?.id]);

  return (
    <div className="pt-16">
      {/* Hero Section */}
  <section ref={heroRef} className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Link to="/blog">
              <motion.button
                className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium mb-8 hover:gap-3 transition-all duration-300"
                whileHover={{ x: -5 }}
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </motion.button>
            </Link>

            {loading && (
              <p className="text-gray-600 dark:text-gray-300">Loading...</p>
            )}
            {notFound && !loading && (
              <p className="text-gray-600 dark:text-gray-300">Post not found.</p>
            )}
            {post && (
              <>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
                  {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    <span>Admin</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>{post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ''}</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* Featured image if available */}
      {post?.imageUrl && (
        <section className="py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src={cloudinaryHero(post.imageUrl, 1600)}
                alt={post.title}
                className="w-full h-96 object-cover"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = post.imageUrl!; }}
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* Content */}
      <section ref={contentRef} className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {post && (
            <motion.article
              className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-a:text-blue-600 dark:prose-a:text-blue-400"
              initial={{ opacity: 0, y: 50 }}
              animate={isContentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }} />
            </motion.article>
          )}

          {/* Tags */}
          <motion.div
            className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, y: 50 }}
            animate={isContentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {post && (
              <>
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {(post.tags ?? []).map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </motion.div>

          {/* Author bio removed (optional) */}
        </div>
      </section>

      {/* Comments Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-950/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Comments</h3>
          </div>
          <div className="space-y-6">
            {/* List */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
              {loadingComments ? (
                <p className="text-gray-600 dark:text-gray-300">Loading comments...</p>) : comments.length === 0 ? (
                <p className="text-gray-600 dark:text-gray-300">No comments yet. Be the first to comment.</p>
              ) : (
                <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                  {comments.map((c) => (
                    <li key={c.id} className="py-3">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-900 dark:text-white">{c.author}</p>
                        <span className="text-xs text-gray-500">{c.createdAt ? new Date(c.createdAt).toLocaleString() : ''}</span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mt-1 whitespace-pre-wrap">{c.content}</p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex justify-end">
                <button
                  className="px-4 py-2 rounded-md bg-gray-100 dark:bg-gray-700 disabled:opacity-50"
                  disabled={!commentsCursor}
                  onClick={async () => {
                    if (!post?.id || !commentsCursor) return;
                    const { items, nextCursor } = await listCommentsForPost({ postId: post.id, pageSize: 10, cursor: commentsCursor });
                    setComments((prev) => [...prev, ...items]);
                    setCommentsCursor(nextCursor);
                  }}
                >Load More</button>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4">
              <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">Leave a comment</h4>
              <div className="grid gap-3">
                <input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700"
                />
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Your comment"
                  rows={4}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700"
                />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">Comments are moderated. Your comment will appear once approved.</p>
                  <button
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                    onClick={async () => {
                      if (!post?.id) return;
                      const name = author.trim();
                      const text = commentText.trim();
                      if (!name || !text) { window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: 'Please provide your name and a comment.' } })); return; }
                      try {
                        const submit = httpsCallable(functions, 'submitComment');
                        await submit({ postId: post.id, author: name, content: text });
                        setAuthor('');
                        setCommentText('');
                        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'success', message: 'Thanks! Your comment is awaiting moderation.' } }));
                      } catch {
                        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: 'Failed to submit comment. Please try again later.' } }));
                      }
                    }}
                  >
                    <Send className="w-4 h-4" /> Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Related posts removed to keep scope focused */}
    </div>
  );
};

export default BlogPost;