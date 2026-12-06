import { useParams, Link } from "react-router-dom";
import data from "../data/posts.json";

function BlogDetails() {
  const { id } = useParams();
  const post = data.posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <h2 className="mb-6 text-3xl font-bold">المقال مش موجود</h2>
        <Link
          to="/blog"
          className="inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark"
        >
          رجوع للمدونة
        </Link>
      </div>
    );
  }

  const blocks = post.content.split("\n\n");

  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <Link to="/blog" className="mb-8 inline-block text-sm text-gray-400 transition hover:text-brand">
        → رجوع للمدونة
      </Link>

      <span className="mb-4 block w-fit rounded-full bg-brand/15 px-3 py-1 text-xs font-medium text-brand">
        {post.category}
      </span>
      <h1 className="mb-6 text-3xl font-extrabold leading-tight md:text-5xl">{post.title}</h1>

      <div className="mb-8 flex items-center gap-3">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold">{post.author.name}</div>
          <div className="text-sm text-gray-400">
            {post.author.role} • {post.date} • {post.readTime}
          </div>
        </div>
      </div>

      <img
        src={post.image}
        alt={post.title}
        className="mb-10 aspect-video w-full rounded-2xl object-cover"
      />

      <div className="space-y-5 text-lg leading-loose text-gray-300">
        {blocks.map((block, index) =>
          block.startsWith("## ") ? (
            <h2 key={index} className="pt-4 text-2xl font-bold text-white">
              {block.replace("## ", "")}
            </h2>
          ) : (
            <p key={index}>{block}</p>
          )
        )}
      </div>

      <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-6">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-line px-3 py-1 text-sm text-gray-400"
          >
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default BlogDetails;