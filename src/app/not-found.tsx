import Link from "next/link";
import { BasketMotif } from "@/components/Patterns";
import { btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center">
      <BasketMotif className="size-40 opacity-80" colour="#b9942c" />
      <h1 className="mt-6 text-5xl">This path leads nowhere</h1>
      <p className="mt-4 text-lg text-muted">
        Sorry, we couldn&apos;t find that page. The link may be old, or have a
        typing mistake in it.
      </p>
      <Link href="/" className={`${btn.brown} mt-8`}>
        Back to the home page
      </Link>
    </section>
  );
}
