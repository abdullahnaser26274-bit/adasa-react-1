import { useState } from "react";
import { Newspaper , Search , LayoutGrid , List , ChevronRight , ChevronLeft } from "lucide-react";
import data from "../data/posts.json";
import PostCard from "../components/PostCard";

const POSTS_PER_PAGE = 6;

function Blog() {
  const { posts, categories } = data;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  const filteredPosts = posts.filter((post) => {
    const matchCategory = category === "الكل" || post.category === category;
    const text = search.trim().toLowerCase();
    const matchSearch =
      post.title.toLowerCase().includes(text) ||
      post.excerpt.toLowerCase().includes(text) ||
      post.tags.some((tag) => tag.toLowerCase().includes(text));
    return matchCategory && matchSearch;
  });

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const start = (page - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

    const pill = (active) =>
    `rounded-xl border px-5 py-2.5 text-sm font-medium transition ${
      active
        ? "border-brand bg-brand text-white"
        : "border-line bg-surface text-gray-400 hover:border-brand hover:text-white"
    }`;

      const pageBtn = (active) =>
    `flex h-12 w-12 items-center justify-center rounded-xl border text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
      active
        ? "border-brand bg-brand text-white"
        : "border-line bg-surface text-gray-400 enabled:hover:border-brand enabled:hover:text-white"
    }`;

  return (
    <>
      <section className="bg-grid relative overflow-hidden border-b border-line bg-gradient-to-b from-brand/10 to-transparent py-20 text-center md:py-24">
        <div className="relative mx-auto max-w-4xl px-5">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/5 px-4 py-1.5 text-sm text-brand">
            مدونتنا
            <Newspaper size={14} />
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>

          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            استكشف{" "}
            <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
              مقالاتنا
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-400 md:text-xl">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

           <section className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:w-96">
            <Search
              size={18}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="text"
              placeholder="ابحث في المقالات..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-line bg-surface py-3 pl-4 pr-11 text-sm outline-none transition focus:border-brand"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["الكل", ...categories.map((c) => c.name)].map((name) => (
              <button
                key={name}
                onClick={() => {
                  setCategory(name);
                  setPage(1);
                }}
                className={pill(category === name)}
              >
                {name === "الكل" ? "جميع المقالات" : name}
              </button>
            ))}
          </div>
        </div>
      </section>

                   <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-gray-400">
            عرض <span className="font-bold text-white">{filteredPosts.length}</span> مقالات
          </p>

          <div className="hidden gap-1 rounded-xl border border-line bg-surface p-1 md:flex">
            <button
              onClick={() => setView("grid")}
              aria-label="عرض شبكة"
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition ${
                view === "grid" ? "bg-brand text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setView("list")}
              aria-label="عرض قائمة"
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition ${
                view === "list" ? "bg-brand text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>   
        
        {currentPosts.length === 0 ? (
          <p className="py-20 text-center text-gray-400">مفيش مقالات مطابقة للبحث.</p>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-6"
            }
          >
            {currentPosts.map((post) => (
              <PostCard key={post.id} post={post} isList={view === "list"} />
            ))}
          </div>
        )}

               {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                aria-label="الصفحة السابقة"
                className={pageBtn(false)}
              >
                <ChevronRight size={20} />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  onClick={() => setPage(num)}
                  className={pageBtn(page === num)}
                >
                  {num}
                </button>
              ))}

              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                aria-label="الصفحة التالية"
                className={pageBtn(false)}
              >
                <ChevronLeft size={20} />
              </button>
            </div>

            <p className="text-sm text-gray-500">
              صفحة {page} من {totalPages}
            </p>
          </div>
        )}
      </div>   
    </>
  );
}

export default Blog;