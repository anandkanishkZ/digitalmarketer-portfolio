import { useEffect, useRef, useState, useMemo, useCallback, memo } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Search, ChevronRight } from 'lucide-react';
import { listPostsPage, type Post } from '../services/posts';
import DOMPurify from 'dompurify';
import { cloudinaryThumb } from '../utils/cdn';
import LazyImage from '../components/LazyImage';
import type { QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';

const Blog = () => {
  const heroRef = useRef(null);
  const postsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true });
  const isPostsInView = useInView(postsRef, { once: true });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [posts, setPosts] = useState<Post[]>([]);
  const [nextCursor, setNextCursor] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [loading, setLoading] = useState(true);

  // Memoize categories to prevent unnecessary re-renders
  const categories = useMemo(() => [
    'All',
    'SEO',
    'Social Media',
    'PPC',
    'Content Marketing',
    'Email Marketing',
    'Analytics',
  ], []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { items, nextCursor } = await listPostsPage({ pageSize: 9, status: 'Published' });
      setPosts(items);
      setNextCursor(nextCursor);
      setLoading(false);
    };
    load();
  }, []);

  // Memoize filtered posts to prevent unnecessary recalculations
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || (post.tags || []).includes(selectedCategory);
      return matchesSearch && matchesCategory;
    });
  }, [posts, searchTerm, selectedCategory]);

  // Memoize handlers to prevent unnecessary re-renders
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleCategoryChange = useCallback((category: string) => {
    setSelectedCategory(category);
  }, []);

  return (
    <div className="pt-16">
      {/* Hero Section */}
  <section ref={heroRef} className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gray-900 dark:text-white">Digital Marketing</span>
              <br />
              <span className="text-blue-600 dark:text-blue-400">Insights</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Stay updated with the latest digital marketing strategies, tips, and industry insights 
              to help your business thrive in the digital world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

  {/* Featured section removed for dynamic simplicity */}

      {/* Blog Posts Grid */}
      <section ref={postsRef} className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
            {selectedCategory === 'All' ? 'All Articles' : `${selectedCategory} Articles`}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <div className="col-span-full text-gray-600 dark:text-gray-300">Loading...</div>
            ) : filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="group bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                animate={isPostsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative overflow-hidden h-48">
                  {post.imageUrl ? (
                    <LazyImage
                      src={cloudinaryThumb(post.imageUrl, 900)}
                      alt={post.title}
                      className="w-full h-full group-hover:scale-110 transition-transform duration-500"
                      width={900}
                      height={300}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700" />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-purple-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {(post.tags?.[0] ?? 'Article')}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ''}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <div
                    className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed line-clamp-3 prose dark:prose-invert"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
                  />
                  
                  <Link to={`/blog/${post.slug}`}>
                    <motion.button
                      className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:gap-3 transition-all duration-300"
                      whileHover={{ x: 5 }}
                    >
                      Read More
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
          
          {(!loading && filteredPosts.length === 0) && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600 dark:text-gray-300">
                No articles found matching your criteria.
              </p>
            </div>
          )}

          <div className="mt-8 flex justify-center">
            <button onClick={async () => {
              if (!nextCursor) return;
              const res = await listPostsPage({ pageSize: 9, status: 'Published', cursor: nextCursor });
              setPosts(prev => [...prev, ...res.items]);
              setNextCursor(res.nextCursor);
            }} className="px-4 py-2 rounded-md bg-gray-100 dark:bg-gray-700 disabled:opacity-50" disabled={!nextCursor}>Load More</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default memo(Blog);