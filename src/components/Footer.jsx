import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import data from "../data/posts.json";

export function SocialIcon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-5 w-5 fill-current",
    "aria-hidden": true,
  };

  switch (name) {
    case "YouTube":
      return (
        <svg {...common}>
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg {...common}>
          <path d="M20.45 2H3.55C2.7 2 2 2.67 2 3.5v17c0 .83.7 1.5 1.55 1.5h16.9c.86 0 1.55-.67 1.55-1.5v-17c0-.83-.69-1.5-1.55-1.5ZM7.93 18.7H4.99V9.25h2.94v9.45ZM6.46 7.96a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19.01 18.7h-2.93v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.83V9.25h2.81v1.29h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.55 1.96 3.55 4.5v5.18Z" />
        </svg>
      );
    case "GitHub":
      return (
        <svg {...common}>
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.64-1.24-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1 1.92-.72 2.26-1.1-.64-.07-1.31-.33-1.88-.75-2.37-.37-4.86-1.16-4.86-5.18 0-1.14.41-2.08 1.09-2.81-.11-.27-.47-1.34.1-2.79 0 0 .89-.28 2.91 1.07a10.1 10.1 0 0 1 5.29 0c2.02-1.35 2.91-1.07 2.91-1.07.57 1.45.21 2.52.1 2.79.68.73 1.09 1.67 1.09 2.81 0 4.03-2.5 4.81-4.88 5.07.38.33.72.98.72 1.98V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );
    case "X":
      return (
        <svg {...common}>
          <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.43L5.55 22H2.4l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 17.9h1.73L7.27 3.98H5.41L17.8 19.9Z" />
        </svg>
      );
    default:
      return null;
  }
}

function Heading({ children }) {
  return (
    <h3 className="mb-1 flex items-center gap-3 text-base font-semibold">
      {children}
      <span className="h-0.5 w-6 rounded-full bg-brand" />
    </h3>
  );
}

function Footer() {
  const { name, description, social } = data.siteInfo;
  const categories = data.categories.slice(0, 4);

  const socials = [
    { href: social.youtube, label: "YouTube" },
    { href: social.linkedin, label: "LinkedIn" },
    { href: social.github, label: "GitHub" },
    { href: social.twitter, label: "X" },
  ];

  const linkClass = "block text-sm text-gray-400 transition hover:text-brand";

  return (
    <footer className="mt-10 border-t border-line bg-gradient-to-b from-transparent to-brand/5 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-xl font-bold text-white">
              ع
            </span>
            <span className="text-xl font-bold">{name}</span>
          </div>
          <p className="mb-5 max-w-xs text-sm leading-relaxed text-gray-400">{description}</p>
          <div className="flex gap-3">
            {socials.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-gray-400 transition hover:border-brand hover:text-brand"
              >
                <SocialIcon name={label} />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Heading>استكشف</Heading>
          <Link to="/" className={linkClass}>الرئيسية</Link>
          <Link to="/blog" className={linkClass}>المدونة</Link>
          <Link to="/about" className={linkClass}>من نحن</Link>
        </div>

        <div className="space-y-3">
          <Heading>التصنيفات</Heading>
          {categories.map((cat) => (
            <Link key={cat.name} to="/blog" className={linkClass}>
              {cat.name}
            </Link>
          ))}
        </div>

        <div>
          <Heading>ابقَ على اطلاع</Heading>
          <p className="mb-4 text-sm text-gray-400">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition focus:border-brand"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-brand py-3 font-semibold text-white transition hover:bg-brand-dark"
            >
              اشترك
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-line px-5 py-6 text-sm text-gray-500 md:flex-row">
        <p className="flex items-center gap-1">
          © 2026 {name}. صُنع بكل <Heart size={14} className="fill-brand text-brand" /> جميع الحقوق محفوظة.
        </p>
        <div className="flex gap-6">
          <a href="#" className="transition hover:text-brand">سياسة الخصوصية</a>
          <a href="#" className="transition hover:text-brand">شروط الخدمة</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
