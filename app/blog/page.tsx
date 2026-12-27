import type { Metadata } from "next";
import Link from "next/link";
import { formatPostDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from Macdonald Nnadi on the tools and systems he is learning.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main id="content" className="mx-auto max-w-3xl px-6 py-16 md:px-12">
      <h1 className="text-4xl font-bold tracking-tight text-slate-lightest">
        Blog
      </h1>
      <p className="mt-4 max-w-xl">
        Notes on the tools and systems I am learning.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12">Nothing published yet.</p>
      ) : (
        <ul className="mt-12">
          {posts.map((post) => (
            <li key={post.slug} className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-wide">
                {formatPostDate(post.date)}
              </p>
              <h2 className="mt-2 text-xl font-medium text-slate-lightest">
                <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                  {post.title}
                </Link>
              </h2>
              {post.description && <p className="mt-2">{post.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
