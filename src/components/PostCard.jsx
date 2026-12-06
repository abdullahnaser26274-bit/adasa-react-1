import { Link } from "react-router-dom";
import { Clock, ChevronLeft, ArrowLeft, Star } from "lucide-react";

function PostCard({ post, isList = false }) {
  const date = new Date(post.date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      to={`/blog/${post.id}`}
      className={`group flex overflow-hidden rounded-3xl border border-line bg-surface transition hover:border-brand/60 ${
        isList ? "flex-col md:flex-row-reverse" : "flex-col"
      }`}
    >
      <div className={`relative overflow-hidden ${isList ? "md:w-1/2" : ""}`}>
        <img
          src={post.image}
          alt={post.title}
          className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
            isList ? "h-60 md:h-full md:min-h-72" : "h-60"
          }`}
        />
        {isList ? (
          post.featured && (
            <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
              <Star size={12} className="fill-white" />
              مميز
            </span>
          )
        ) : (
          <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {post.category}
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col gap-3 ${isList ? "p-6 md:p-8" : "p-6"}`}>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          {isList && (
            <span className="rounded-full bg-brand/15 px-3 py-1 font-medium text-brand">
              {post.category}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            {post.readTime}
          </span>
          {!isList && (
            <>
              <span>•</span>
              <span>{date}</span>
            </>
          )}
        </div>

        <h3 className={`font-bold leading-snug ${isList ? "text-2xl md:text-3xl" : "text-xl"}`}>
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-gray-400">{post.excerpt}</p>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <div className="flex items-center gap-3">
                        <div className="relative">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-10 w-10 rounded-full object-cover"
              />
              {isList && (
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-surface bg-brand" />
              )}
            </div>
            <div>
              <div className="text-sm font-semibold">{post.author.name}</div>
              <div className="text-xs text-gray-500">{isList ? date : post.author.role}</div>
            </div>
          </div>

          {isList ? (
            <span className="flex items-center gap-2 text-sm font-semibold text-brand">
              اقرأ المقال
              <ArrowLeft size={16} className="transition group-hover:-translate-x-1" />
            </span>
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand/50 text-brand transition group-hover:bg-brand group-hover:text-white">
              <ChevronLeft size={18} />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default PostCard;