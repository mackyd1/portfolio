import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPostDate, getAllPosts, getPost } from "@/lib/posts";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getPost(params.slug);
  if (!post) {
    return { title: "Blog" };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getPost(params.slug);
  if (!post) {
    notFound();
  }

  return (
    <article id="content" className="mx-auto max-w-3xl px-6 py-16 md:px-12">
      <p className="text-sm">
        <Link href="/blog" className="hover:text-accent">
          Blog
        </Link>
      </p>
      <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-lightest">
        {post.title}
      </h1>
      <p className="mt-3 text-sm">{formatPostDate(post.date)}</p>
      <div
        className="prose-article mt-10"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}
