import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Page not found</h1>
      <p>Sorry, we couldn&apos;t find that page.</p>
      <Link href="/" className="button">Back to Home</Link>
    </section>
  );
}
