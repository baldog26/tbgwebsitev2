import Image from "next/image";
import Link from "next/link";
import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { site } from "@/content/site";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { EntryGrid } from "@/design-system/components/Cards";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("newsletter");
export const revalidate = 86400;
const p = staticPages.newsletter;

type Post = { id: string; url: string; title: string; subtitle: string; image: string | null; publishedAt: string | null };

/** Past issues from the existing beehiiv-archive edge function, cached for a day. */
async function getPosts(): Promise<Post[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(`${url}/functions/v1/beehiiv-archive`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: "{}", next: { revalidate: 86400 } });
    if (!res.ok) return [];
    const json = (await res.json()) as { posts?: Post[] };
    return Array.isArray(json.posts) ? json.posts.slice(0, 12) : [];
  } catch {
    return [];
  }
}

const fmt = (iso: string | null) => (iso && !Number.isNaN(new Date(iso).getTime()) ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");

export default async function NewsletterPage() {
  const posts = await getPosts();
  return (
    <>
      <JsonLd data={webPageLd(p.path, p.title, p.description)} />
      <Section tone="dark" spacing="hero">
        <Container size="reading" className="text-center">
          <div className="flex justify-center"><Breadcrumbs items={[{ name: "Newsletter", path: p.path }]} /></div>
          <Image src="/images/ops-and-om-logo.png" alt="Ops & Om" width={320} height={180} priority className="mx-auto mb-4 h-24 w-auto md:h-32" />
          <Eyebrow align="center">Ops &amp; Om newsletter</Eyebrow>
          <Heading level={1}>{p.h1}</Heading>
          <Text size="lg" className="mx-auto mt-6">Weekly insights on operations, automation and AI adoption for founder-led companies. Every issue has one number to check against your own business and one prompt you can run that week. Subscribers also get the Workflow of the Week from the <Link href="/workflows" className="text-accent underline underline-offset-4">Workflow Library</Link>.</Text>
          <div className="mx-auto mt-10 max-w-xl">
            <iframe src="https://embeds.beehiiv.com/7e5ad496-cb75-49dc-af46-556a04d90ab5?slim=true" height={52} title="Subscribe to Ops & Om" className="w-full border-0 bg-transparent" />
            <p className="mt-3 text-sm text-muted">Free. Unsubscribe anytime.</p>
          </div>
        </Container>
      </Section>
      <Section tone="light" spacing="lg" labelledBy="past-issues">
        <Container>
          <Heading level={2} id="past-issues" className="mb-10">Past issues</Heading>
          {posts.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <li key={post.id}>
                  <a href={post.url} rel="noopener" className="group block h-full overflow-hidden tbg-card transition-colors hover:border-accent">
                    {post.image && <img src={post.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
                    <div className="p-6">
                      {post.publishedAt && <p className="mb-2 text-sm text-muted">{fmt(post.publishedAt)}</p>}
                      <h3 className="text-xl leading-snug group-hover:text-accent">{post.title}</h3>
                      {post.subtitle && <p className="mt-2 line-clamp-3 text-sm text-muted">{post.subtitle}</p>}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">Read every issue in the <a href={`${site.newsletterUrl}/archive`} className="text-accent underline underline-offset-4">Ops &amp; Om archive</a>.</p>
          )}
          <p className="mt-10"><a href={`${site.newsletterUrl}/archive`} className="text-accent hover:underline">Browse the full archive</a> · <a href={site.podcastUrl} className="text-accent hover:underline">Ops &amp; Om podcast</a></p>
        </Container>
      </Section>
      <Section tone="dark-alt" spacing="lg" labelledBy="nl-guides">
        <Container>
          <Heading level={2} id="nl-guides" className="mb-10">Guides from the newsletter</Heading>
          <EntryGrid items={entries("guide")} />
        </Container>
      </Section>
    </>
  );
}
