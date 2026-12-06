import { Link } from "react-router-dom";
import { Users, FileText, PenLine, Folder, Target, Zap, Handshake, RefreshCw, Check, Mail } from "lucide-react";
import data from "../data/posts.json";
import { SocialIcon } from "../components/Footer";

const stats = [
  { icon: Users, value: "+2 مليون", label: "قارئ شهرياً" },
  { icon: FileText, value: "500+", label: "مقالة منشورة" },
  { icon: PenLine, value: "50+", label: "كاتب خبير" },
  { icon: Folder, value: "15+", label: "تصنيف" },
];

const values = [
  { icon: Target, title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
  { icon: Zap, title: "تركيز عملي", text: "أمثلة واقعية يمكنك تطبيقها فوراً" },
  { icon: Handshake, title: "المجتمع", text: "تعلم مع آلاف المصورين" },
  { icon: RefreshCw, title: "دائماً محدث", text: "أحدث الاتجاهات وأفضل الممارسات" },
];

const authors = data.posts.map((post) => post.author);
const socialLinks = ["LinkedIn", "GitHub", "X"];

function About() {
  return (
<>
    <section className="bg-grid relative overflow-hidden border-b border-line bg-gradient-to-b from-brand/10 to-transparent py-24 text-center">
      <div className="relative mx-auto max-w-5xl px-5">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/5 px-4 py-1.5 text-sm text-brand">
          من نحن
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </span>

        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
          مهمتنا هي{" "}
          <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
            الإعلام والإلهام
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-gray-400">
          مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار ونصائح عملية
          لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية
          مهاراتهم من خلال محتوى عالي الجودة.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 rounded-2xl border border-line bg-surface/80 py-6"
            >
              <Icon size={20} className="mb-1 text-brand" />
              <div dir="ltr" className="text-2xl font-bold">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-12 text-center">
        <h2 className="flex items-center justify-center gap-3 text-3xl font-bold md:text-4xl">
          <span className="h-8 w-1 rounded-full bg-brand" />
          قيمنا
          <span className="h-8 w-1 rounded-full bg-brand" />
        </h2>
        <p className="mt-4 text-gray-400">المبادئ التي توجه كل ما نقوم بإنشائه</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface p-8 text-center transition hover:border-brand"
          >
            <Icon size={32} className="text-brand" />
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="text-sm text-gray-400">{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="border-t border-line bg-surface/40 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/5 px-4 py-1.5 text-sm text-brand">
            فريقنا
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">تعرف على كتابنا</h2>
          <p className="mt-4 text-gray-400">
            فريق من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <div
              key={author.name}
              className="flex flex-col items-center rounded-2xl border border-line bg-surface p-6 text-center transition hover:border-brand/60"
            >
              <div className="relative mb-4">
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="h-24 w-24 rounded-full border-2 border-line object-cover"
                />
                <span className="absolute bottom-0 right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-brand text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
              </div>

              <h3 className="font-bold">{author.name}</h3>
              <p className="mt-1 text-sm text-brand">{author.role}</p>

              <div className="mt-4 flex gap-2">
                {socialLinks.map((label) => (
                  <a
                    key={label}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    aria-label={`${label} - ${author.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-page text-gray-400 transition hover:border-brand hover:text-brand [&>svg]:h-4 [&>svg]:w-4"
                  >
                    <SocialIcon name={label} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

     <section className="bg-gradient-to-br from-brand to-brand-light py-20 text-center">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-3xl font-extrabold text-white md:text-5xl">
          لديك أسئلة؟ دعنا نتحدث!
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
          نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو
          تريد فقط إلقاء التحية، لا تتردد في التواصل.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${data.siteInfo.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-black px-7 py-3 font-semibold text-white transition hover:bg-black/80"
          >
            تواصل معنا
            <Mail size={18} />
          </a>
          <Link
            to="/blog"
            className="rounded-xl border border-white/40 bg-white/10 px-7 py-3 font-semibold text-white transition hover:bg-white/20"
          >
            تصفح المقالات
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}

export default About;