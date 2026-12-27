import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="mx-auto max-w-3xl px-6 py-24 md:px-12">
      <h1 className="text-4xl font-bold tracking-tight text-slate-lightest">
        Page not found
      </h1>
      <p className="mt-4">That page does not exist.</p>
      <p className="mt-8">
        <Link href="/" className="font-medium text-slate-lightest hover:text-accent">
          Back home
        </Link>
      </p>
    </main>
  );
}
