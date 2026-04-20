import { notFound } from "next/navigation";
import { useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { blogPosts, getPostBySlug } from "@/data/posts";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${locale === "no" ? post.title.no : post.title.en} | Tingsaker`,
    description: locale === "no" ? post.excerpt.no : post.excerpt.en,
  };
}

export default async function BloggSlugPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return <PostDetail post={post} locale={locale} />;
}

function PostDetail({ post, locale }: { post: NonNullable<ReturnType<typeof getPostBySlug>>; locale: string }) {
  const title = locale === "no" ? post.title.no : post.title.en;
  const content = locale === "no" ? post.content.no : post.content.en;

  return (
    <div className="pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Link
          href={`/${locale}/blogg`}
          className="inline-flex items-center gap-2 text-sm text-[var(--color-teal)] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          {locale === "no" ? "Tilbake til bloggen" : "Back to blog"}
        </Link>

        <div className="mb-4">
          <span className="bg-[var(--color-teal)] text-white text-xs px-2.5 py-1 rounded-full font-medium">
            {locale === "no" ? post.category.no : post.category.en}
          </span>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[var(--color-forest)] mb-4">
          {title}
        </h1>

        <div className="flex items-center gap-5 text-sm text-gray-500 mb-8 pb-6 border-b border-[var(--color-border)]">
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4" />
            {post.author}
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {new Date(post.publishedAt).toLocaleDateString(
              locale === "no" ? "nb-NO" : "en-GB",
              { day: "numeric", month: "long", year: "numeric" }
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {post.readTime} {locale === "no" ? "min lesing" : "min read"}
          </div>
        </div>

        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
          <Image
            src={post.image}
            alt={title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <div
          className="prose prose-lg prose-headings:font-heading prose-headings:text-[var(--color-forest)] prose-a:text-[var(--color-teal)] max-w-none"
          dangerouslySetInnerHTML={{
            __html: content
              .replace(/^## (.+)$/gm, '<h2>$1</h2>')
              .replace(/^### (.+)$/gm, '<h3>$1</h3>')
              .replace(/\n\n/g, '</p><p>')
              .replace(/^([^<].+)$/gm, (line) =>
                line.startsWith('<') ? line : `<p>${line}</p>`
              ),
          }}
        />

        <div className="mt-10 pt-6 border-t border-[var(--color-border)]">
          <Link
            href={`/${locale}/blogg`}
            className="text-sm text-[var(--color-teal)] hover:underline"
          >
            ← {locale === "no" ? "Alle innlegg" : "All posts"}
          </Link>
        </div>
      </div>
    </div>
  );
}
