import Link from "next/link";

export default function BlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden border border-ink-100 bg-white hover:shadow-lg hover:shadow-ink-100 transition-all duration-300"
    >
      <img
        src={post.flag}
        alt="Countries Images"
        className="h-[250px] flex items-center justify-center object-cover w-full"
      />
      <div className="p-6 flex flex-col flex-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-gold-700 mb-2">
          {post.country}
        </span>
        <h3 className="font-display text-lg font-semibold text-ink-700 mb-2 leading-snug group-hover:text-gold-700 transition-colors">
          {post.title}
        </h3>
        <p className="text-sm text-ash leading-relaxed mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between text-xs text-ink-400">
          <span>{post.readTime}</span>
          <span>
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>
    </Link>
  );
}
