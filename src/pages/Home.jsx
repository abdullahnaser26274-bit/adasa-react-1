import { Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, Info, FileText, Users, Folder, PenLine, Settings, User, Mountain, SlidersHorizontal , Mail } from "lucide-react";
import data from "../data/posts.json";
import PostCard from "../components/PostCard";

const heroStats = [
  { icon: FileText, value: "50+", label: "مقالة" },
  { icon: Users, value: "10+ ألف", label: "قارئ" },
  { icon: Folder, value: "4", label: "تصنيفات" },
  { icon: PenLine, value: "6", label: "كاتب" },
];

const categoryIcons = {
  "إضاءة": Settings,
  "بورتريه": User,
  "مناظر طبيعية": Mountain,
  "تقنيات": SlidersHorizontal,
  "معدات": Settings,
};

function SectionHeader({ badge, title, subtitle, linkText, linkVariant = "button" }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/5 px-3 py-1 text-xs text-brand">
          {badge}
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </span>
        <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
        <p className="mt-2 text-gray-400">{subtitle}</p>
      </div>
      {linkText && (
        <Link
          to="/blog"
          className={
            linkVariant === "button"
              ? "inline-flex w-fit items-center gap-1 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
              : "inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand transition hover:text-brand-light"
          }
        >
          {linkText}
          {linkVariant === "button" ? <ChevronLeft size={16} /> : <ArrowLeft size={16} />}
        </Link>
      )}
    </div>
  );
}

function Home() {
  const { posts, categories, siteInfo } = data;

  const featuredPosts = posts.filter((post) => post.featured);
   const latestPosts = posts
    .filter((post) => !post.featured)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);


  return (
    <>
      <section className=" bg-grid relative overflow-hidden border-b border-line bg-gradient-to-b from-brand/10 to-transparent py-24 text-center">
          <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div className=" relative mx-auto max-w-4xl px-5">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/5 px-4 py-1.5 text-sm text-brand">
  مرحباً بك في {siteInfo.name}
  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
</span>
          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            اكتشف <span className="text-brand">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-400">
  انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير
</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
  <Link
    to="/blog"
    className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
  >
    استكشف المقالات
    <ArrowLeft size={18} />
  </Link>
  <Link
    to="/about"
    className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3 font-semibold text-gray-300 transition hover:border-brand hover:text-white"
  >
    اعرف المزيد
    <Info size={18} />
  </Link>
</div>
         <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
  {heroStats.map(({ icon: Icon, value, label }) => (
    <div
      key={label}
      className="flex flex-col items-center gap-1 rounded-2xl border border-line bg-surface/80 py-5"
    >
      <Icon size={20} className="mb-1 text-brand" />
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  ))}
</div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeader
          badge="مميز"
          title="مقالات مختارة"
          subtitle="محتوى منتقى لبدء رحلة تعلمك"
          linkText="عرض جميع المقالات"
          linkVariant="text"
        />
        <div className="flex flex-col gap-6">
          {featuredPosts.map((post) => (
            <PostCard key={post.id} post={post} isList />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeader
            badge="التصنيفات"
            title="استكشف حسب الموضوع"
            subtitle="اعثر على محتوى مصمم حسب اهتماماتك"
          />
                   <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.name] || Folder;
              return (
                <div
                  key={cat.name}
                  className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-6 transition hover:border-brand"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{cat.name}</h3>
                    <p className="text-sm text-gray-500">{cat.count} مقالة</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeader
          badge="الأحدث"
          title="أحدث المقالات"
          subtitle="محتوى جديد طازج من المطبعة"
          linkText="عرض جميع المقالات"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-line bg-gradient-to-b from-surface to-page px-6 py-14 text-center md:px-12">
          <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15 text-brand">
            <Mail size={26} />
          </span>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            اشترك في{" "}
            <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
              نشرتنا الإخبارية
            </span>
          </h2>
          <p className="mt-4 text-gray-400">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="flex-1 rounded-xl border border-line bg-page px-5 py-3 text-sm outline-none transition focus:border-brand"
            />
            <button
              type="submit"
              className="rounded-xl bg-brand px-7 py-3 font-semibold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
            >
              اشترك الآن
            </button>
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <span className="flex -space-x-2 space-x-reverse">
                {posts.slice(0, 3).map((p) => (
                  <img
                    key={p.id}
                    src={p.author.avatar}
                    alt=""
                    className="h-7 w-7 rounded-full border-2 border-surface object-cover"
                  />
                ))}
              </span>
              انضم +10,000 مصور
            </span>
            <span>بدون إزعاج</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;