import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { broadcasters } from "@/data/broadcasters";

export function generateStaticParams() {
  return broadcasters.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const b = broadcasters.find((x) => x.slug === slug);
  if (!b) return { title: "Broadcaster not found - LiveSports" };

  const title = `${b.name}: leagues, countries, pricing - LiveSports`;
  const description = `${b.name} carries ${b.leagues.join(", ")} in ${b.countries.join(", ")}. ${b.pricing}.`;

  return {
    title,
    description,
    alternates: { canonical: `https://sports4.life/broadcaster/${b.slug}` },
    openGraph: { title, description, type: "website" },
  };
}

export default async function BroadcasterPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const b = broadcasters.find((x) => x.slug === slug);
  if (!b) notFound();

  return (
    <article>
      <nav>
        <Link href="/">LiveSports</Link> / {b.name}
      </nav>

      <h1>{b.name}</h1>

      <p><strong>Leagues carried:</strong> {b.leagues.join(", ")}</p>
      <p><strong>Countries:</strong> {b.countries.join(", ")}</p>
      <p><strong>Pricing:</strong> {b.pricing}</p>

      <section>
        <h2>What you actually get</h2>
        <p>{b.uniqueNote}</p>
      </section>

      <p>
        {/* TODO: wire click tracking the same way src\app\page.tsx does it. /api/track is POST-only; a plain href will not record the click. */}
        <a href={b.url} rel="nofollow sponsored" target="_blank">
          Open {b.name}
        </a>
      </p>
    </article>
  );
}