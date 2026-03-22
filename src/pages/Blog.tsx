/**
 * Blog Page
 *
 * Fetches published blog posts from the API.
 * Shows empty state when no posts exist.
 */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Search } from "lucide-react";
import { type CountryConfig } from "../config/countries";

interface BlogProps {
  country: CountryConfig;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  category: string;
  tags: string[];
  status: string;
  authorName: string;
  readTime: string | null;
  publishedAt: string | null;
  createdAt: string;
}

interface CategoryCount {
  name: string;
  count: number;
}

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

export function Blog({ country: _country }: BlogProps) {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<CategoryCount[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(`${API_URL}/blog/published`);
        const data = await res.json();
        if (data.success) {
          setPosts(data.data || []);
          setCategories(data.categories || []);
        }
      } catch {
        // silently fail — empty state will show
      } finally {
        setIsLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const allTags = Array.from(
    new Set(posts.flatMap((p) => p.tags || [])),
  ).slice(0, 12);

  const totalCount = posts.length;
  const categoriesWithAll: CategoryCount[] = [
    { name: "All", count: totalCount },
    ...categories,
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.excerpt || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-[#181611] py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "radial-gradient(circle, #fbbd23 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
              Blog
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5">
              Insights & Updates
            </h1>
            <p className="text-lg text-gray-400">
              Tips, guides, and stories from the world of printing and the
              Printdecore platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#181611]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading */}
          {isLoading && (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              <p className="mt-4 text-gray-500 dark:text-gray-400">
                Loading posts...
              </p>
            </div>
          )}

          {/* Empty State - No posts at all */}
          {!isLoading && posts.length === 0 && (
            <div className="text-center py-24">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-4xl text-primary">
                  article
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#181611] dark:text-white mb-3">
                No blog posts yet
              </h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-8">
                We're working on some great content about printing tips,
                vendor stories, and platform updates. Check back soon!
              </p>
              <a
                href="/"
                className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:underline"
              >
                Back to Home
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Blog Content */}
          {!isLoading && posts.length > 0 && (
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Blog Grid - Left */}
              <div className="flex-1">
                <motion.div
                  ref={ref}
                  className="grid grid-cols-1 md:grid-cols-2 gap-7"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {filteredPosts.map((post, index) => (
                    <motion.article
                      key={post.id}
                      className="group rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1f1a12] overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.06 }}
                    >
                      {/* Image */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-gray-800">
                        {post.coverImage ? (
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600">
                              image
                            </span>
                          </div>
                        )}
                        <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-[#181611]/70 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white">
                          {post.category}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
                          <span>
                            {formatDate(post.publishedAt || post.createdAt)}
                          </span>
                          {post.readTime && (
                            <>
                              <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-600" />
                              <span>{post.readTime}</span>
                            </>
                          )}
                        </div>

                        <h2 className="text-lg font-bold text-[#181611] dark:text-white mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h2>

                        {post.excerpt && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>
                        )}

                        <div className="flex items-center gap-1.5 text-primary font-bold text-sm group-hover:gap-2.5 transition-all">
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>

                {/* Filtered empty state */}
                {filteredPosts.length === 0 && (
                  <div className="text-center py-20">
                    <span className="material-symbols-outlined text-5xl text-gray-300 dark:text-gray-600 mb-4 block">
                      search_off
                    </span>
                    <p className="text-lg font-bold text-[#181611] dark:text-white mb-1">
                      No posts found
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Try a different search term or category.
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar - Right */}
              <div className="w-full lg:w-72 flex-shrink-0 space-y-6">
                {/* Search */}
                <div className="rounded-2xl bg-background-light dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-5">
                  <h3 className="text-sm font-bold text-[#181611] dark:text-white uppercase tracking-wide mb-3">
                    Search
                  </h3>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search articles..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#181611] text-[#181611] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                {/* Categories */}
                {categoriesWithAll.length > 1 && (
                  <div className="rounded-2xl bg-background-light dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-5">
                    <h3 className="text-sm font-bold text-[#181611] dark:text-white uppercase tracking-wide mb-3">
                      Categories
                    </h3>
                    <div className="space-y-1">
                      {categoriesWithAll.map((cat) => (
                        <button
                          key={cat.name}
                          onClick={() => setActiveCategory(cat.name)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                            activeCategory === cat.name
                              ? "bg-primary/10 text-primary font-bold"
                              : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span
                            className={`text-xs ${
                              activeCategory === cat.name
                                ? "text-primary"
                                : "text-gray-400 dark:text-gray-500"
                            }`}
                          >
                            {cat.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags */}
                {allTags.length > 0 && (
                  <div className="rounded-2xl bg-background-light dark:bg-[#1f1a12] border border-gray-100 dark:border-gray-800 p-5">
                    <h3 className="text-sm font-bold text-[#181611] dark:text-white uppercase tracking-wide mb-3">
                      Popular Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setSearchQuery(tag)}
                          className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary/10 hover:text-primary transition-all"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Newsletter CTA */}
                <div className="rounded-2xl bg-[#181611] dark:bg-[#0f0d08] p-6">
                  <h3 className="text-base font-bold text-white mb-2">
                    Stay updated
                  </h3>
                  <p className="text-xs text-gray-400 mb-4">
                    Get printing tips and Printdecore updates delivered to your
                    inbox.
                  </p>
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm mb-3"
                  />
                  <button className="w-full py-2.5 rounded-lg bg-primary text-[#181611] text-sm font-bold hover:shadow-md transition-all">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
