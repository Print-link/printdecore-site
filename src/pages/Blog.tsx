/**
 * Blog Page
 *
 * Fetches published blog posts from the API.
 * Shows empty state when no posts exist.
 */

import { useState, useEffect } from "react";
import { ArrowRight, Loader2, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/brand/PageHero";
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

export function Blog({ country }: BlogProps) {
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
      <PageHero
        title="Notes from the print trade"
        lede="Guides for ordering print, stories from shops on Printdecore and updates on the platform."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="shell">
          {isLoading && (
            <div role="status" className="flex items-center gap-3 py-20 text-ink-muted">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading articles
            </div>
          )}

          {!isLoading && posts.length === 0 && (
            <div className="max-w-xl py-16">
              <h2 className="type-headline text-[clamp(2rem,3.6vw,3rem)]">
                The first articles are on the way
              </h2>
              <p className="type-lede mt-5">
                We're writing about choosing paper, preparing print-ready
                files and running a print shop. Until then, see how ordering
                works.
              </p>
              <Link to={`/${country.locale}/how-it-works`} className="btn btn-ink mt-8">
                See how it works
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          {!isLoading && posts.length > 0 && (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2">
                  {filteredPosts.map((post) => (
                    <article key={post.id} className="group">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-stock">
                        {post.coverImage && (
                          <img
                            src={post.coverImage}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink">
                          {post.category}
                        </span>
                      </div>
                      <p className="mt-5 text-[0.95rem] text-ink-muted">
                        {formatDate(post.publishedAt || post.createdAt)}
                        {post.readTime ? `, ${post.readTime}` : ""}
                      </p>
                      <h2 className="type-title mt-2 text-[1.5rem] group-hover:underline group-hover:decoration-primary group-hover:decoration-[3px] group-hover:underline-offset-4">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="mt-3 line-clamp-3 leading-relaxed text-ink-muted">
                          {post.excerpt}
                        </p>
                      )}
                    </article>
                  ))}
                </div>

                {filteredPosts.length === 0 && (
                  <div className="py-16">
                    <p className="type-title text-2xl">No articles match that search</p>
                    <p className="mt-2 text-ink-muted">Try another word or pick a different category.</p>
                  </div>
                )}
              </div>

              <aside className="space-y-10 lg:col-span-4">
                <div>
                  <label htmlFor="blog-search" className="type-title text-xl">
                    Search articles
                  </label>
                  <div className="relative mt-4">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                      id="blog-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="field !pl-11"
                    />
                  </div>
                </div>

                {categoriesWithAll.length > 1 && (
                  <div>
                    <h3 className="type-title text-xl">Categories</h3>
                    <ul className="mt-4">
                      {categoriesWithAll.map((cat) => (
                        <li key={cat.name}>
                          <button
                            onClick={() => setActiveCategory(cat.name)}
                            aria-pressed={activeCategory === cat.name}
                            className={`flex w-full items-center justify-between border-t border-stock-deep py-3 text-left ${
                              activeCategory === cat.name ? "font-semibold text-ink" : "text-ink-muted hover:text-ink"
                            }`}
                          >
                            <span>{cat.name}</span>
                            <span className="tabular-nums">{cat.count}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {allTags.length > 0 && (
                  <div>
                    <h3 className="type-title text-xl">Topics</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {allTags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => setSearchQuery(tag)}
                          className="rounded-full bg-stock px-3.5 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-ink hover:text-white"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
