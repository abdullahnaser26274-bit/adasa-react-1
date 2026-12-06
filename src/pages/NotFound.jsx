import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-8xl font-extrabold text-brand md:text-9xl">404</h1>
      <h2 className="mt-4 text-2xl font-bold">الصفحة مش موجودة</h2>
      <p className="mt-2 mb-8 text-gray-400">
        الرابط اللي كتبته غلط أو الصفحة اتنقلت.
      </p>

      <div className="flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark"
        >
          الرئيسية
        </Link>
        <Link
          to="/blog"
          className="rounded-full border border-line px-6 py-3 font-semibold text-gray-300 transition hover:border-brand hover:text-white"
        >
          المدونة
        </Link>
      </div>
    </div>
  );
}

export default NotFound;