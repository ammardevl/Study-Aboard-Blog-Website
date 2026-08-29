import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock } from 'lucide-react';

export default function BlogCard({ post, priority = false }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden border border-ink-100 bg-white hover:shadow-xl hover:shadow-ink-100/60 hover:border-ink-800 transition-all duration-300"
    >
      <div className="relative h-[220px] w-full overflow-hidden bg-ink-100">
        <Image
          src={`/${post.flag}`}
          alt={`Study in ${post.country}`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 mb-2">
          {post.country}
        </span>
        <h3 className="font-display text-lg font-bold text-ink-800 mb-2 leading-snug">
          {post.title}
        </h3>
        <p className="text-sm text-ink-500 leading-relaxed mb-5 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between text-xs text-ink-400 pt-4 border-t border-ink-50">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
          <ArrowUpRight className="w-4 h-4 text-ink-300 group-hover:text-ink-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
      </div>
    </Link>
  );
}
