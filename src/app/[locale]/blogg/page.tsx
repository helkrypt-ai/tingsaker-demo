import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { blogPosts } from "@/data/posts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return {
    title: locale === "no" ? "Blogg | Tingsaker Familiecamping" : "Blog | Tingsaker Family Camping",
  };
}

export default function BloggPage() {
  const t = useTranslations("blog");
  const locale = useLocale();

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        image="https://static.wixstatic.com/media/92b63b_2be3f2fce42c481db88469e3b37d77de~mv2_d_6332_3194_s_4_2.jpeg"
      />

      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={{ pathname: "/blogg/[slug]", params: { slug: post.slug } }}
                className="group block rounded-2xl overflow-hidden border border-[var(--color-border)] hover:shadow-lg transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={locale === "no" ? post.title.no : post.title.en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[var(--color-teal)] text-white text-xs px-2.5 py-1 rounded-full font-medium">
                      {locale === "no" ? post.category.no : post.category.en}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="font-heading text-lg font-semibold text-[var(--color-forest)] mb-2 group-hover:text-[var(--color-teal)] transition-colors">
                    {locale === "no" ? post.title.no : post.title.en}
                  </h2>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                    {locale === "no" ? post.excerpt.no : post.excerpt.en}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(post.publishedAt).toLocaleDateString(
                        locale === "no" ? "nb-NO" : "en-GB",
                        { day: "numeric", month: "long", year: "numeric" }
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime} {locale === "no" ? "min" : "min"}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
