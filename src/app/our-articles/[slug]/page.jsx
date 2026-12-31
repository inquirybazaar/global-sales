
import Link from "next/link";
import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  BookOpen,
  MoveUpRight,
} from "lucide-react";

import { getBlog, formatDate } from "@/libs/blogs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// SEO description
const describe = (blog) =>
  blog.metaDescription ||
  sanitizeHtml(blog.content, {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

// SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    return {
      title: "Article not found",
      robots: { index: false },
    };
  }

  const title = blog.metaTitle || blog.title;
  const description = describe(blog);
  const url = `/our-articles/${blog.slug}`;
  const images = blog.image
    ? [blog.image]
    : ["/product-banner.webp"];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "article",
      title,
      description,
      url,
      images,
      publishedTime: blog.publishDate.toISOString(),
      modifiedTime: blog.updatedAt?.toISOString(),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;

  const blog = await getBlog(slug);

  if (!blog) notFound();

  // Sanitize article HTML
  const html = sanitizeHtml(blog.content, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      "img",
      "h1",
      "h2",
    ]),

    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ["src", "alt", "width", "height"],
    },
  });

  // Structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: describe(blog),
    image: blog.image
      ? new URL(blog.image, SITE_URL).href
      : undefined,
    datePublished: blog.publishDate.toISOString(),
    dateModified: blog.updatedAt?.toISOString(),
    mainEntityOfPage: `${SITE_URL}/our-articles/${blog.slug}`,
  };

  return (
    <main className="min-h-screen bg-[#F3F1EA] text-[#153D43]">

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Article Header */}
      <section className="relative overflow-hidden px-5 pt-24 pb-8 sm:px-8">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#DCE7D5]/50 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">

          {/* Breadcrumb */}
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#758078] sm:text-sm">

            <Link
              href="/"
              className="transition hover:text-[#153D43]"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              href="/our-articles"
              className="transition hover:text-[#153D43]"
            >
              Articles
            </Link>

            <span>/</span>

            <span className="max-w-[180px] truncate text-[#153D43]">
              {blog.title}
            </span>

          </div>

          {/* Title */}
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[64px]">
            {blog.title}
          </h1>

          {/* Article Information */}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#153D43]/10 pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#668A66] shadow-sm">
                <CalendarDays size={19} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#89938D]">
                  Published On
                </p>

                <time
                  dateTime={blog.publishDate.toISOString()}
                  className="mt-1 block text-sm font-bold"
                >
                  {formatDate(blog.publishDate)}
                </time>
              </div>
            </div>

            <div className="hidden h-9 w-px bg-[#153D43]/10 sm:block" />

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#668A66] shadow-sm">
                <BookOpen size={19} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#89938D]">
                  Article Type
                </p>

                <p className="mt-1 text-sm font-bold">
                  Knowledge & Insights
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {blog.image && (
        <section className="px-5 pt-8 sm:px-8 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="group relative overflow-hidden rounded-[24px] bg-[#E7EEDC] shadow-[0_20px_60px_rgba(21,61,67,0.12)] sm:rounded-[32px]">

              <img
                src={blog.image}
                alt={blog.title}
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#153D43]/20 to-transparent" />

            </div>
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="px-5 bg-white py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-4xl">
          {/* Reading Area */}
          <article className="overflow-hidden rounded-[26px] border border-[#153D43]/10 bg-white px-4 py-6 shadow-[0_10px_45px_rgba(21,61,67,0.04)] sm:rounded-[32px] sm:px-8 sm:py-8 lg:px-10 lg:py-10">

            {/* Article Label */}
            <div className="mb-5 flex items-center gap-3 border-b border-[#153D43]/10 pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EEDC] text-[#153D43]">
                <BookOpen size={19} />
              </span>

              <div>
                <p className="text-sm font-extrabold">
                  Article Overview
                </p>

                <p className="mt-1 text-xs text-[#89938D]">
                  Insights, information and industry knowledge
                </p>
              </div>
            </div>

            {/* Sanitized Blog Content */}
            <div
              className="
                                article-content

                                break-words text-[15px] leading-[1.95] text-[#485B53]

                                [&_h1]:mb-5 [&_h1]:mt-10 [&_h1]:text-3xl [&_h1]:font-extrabold [&_h1]:leading-tight [&_h1]:text-[#153D43]

                                [&_h2]:mb-5 [&_h2]:mt-12 [&_h2]:border-l-[4px] [&_h2]:border-[#668A66] [&_h2]:pl-4 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:leading-snug [&_h2]:text-[#153D43]

                                [&_h3]:mb-4 [&_h3]:mt-9 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#153D43]

                                [&_h4]:mb-3 [&_h4]:mt-7 [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-[#153D43]

                                [&_p]:my-5

                                [&_a]:font-semibold [&_a]:text-[#427D54] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#153D43]

                                [&_strong]:font-extrabold [&_strong]:text-[#153D43]

                                [&_ul]:my-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-7

                                [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-7

                                [&_li]:pl-1

                                [&_blockquote]:my-8 [&_blockquote]:rounded-r-2xl [&_blockquote]:border-l-4 [&_blockquote]:border-[#668A66] [&_blockquote]:bg-[#F3F6EF] [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:italic [&_blockquote]:text-[#153D43]

                                [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-2xl

                                [&_table]:my-8 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm

                                [&_th]:border [&_th]:border-[#DCE5DC] [&_th]:bg-[#EAF0E5] [&_th]:p-3 [&_th]:text-left [&_th]:font-extrabold [&_th]:text-[#153D43]

                                [&_td]:border [&_td]:border-[#E5EAE3] [&_td]:p-3

                                [&_hr]:my-10 [&_hr]:border-[#153D43]/10

                                [&_code]:rounded [&_code]:bg-[#F3F6EF] [&_code]:px-2 [&_code]:py-1 [&_code]:text-sm

                                [&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#153D43] [&_pre]:p-5 [&_pre]:text-sm [&_pre]:text-white

                                [&_iframe]:max-w-full
                            "
              dangerouslySetInnerHTML={{ __html: html }}
            />

          </article>

          {/* Bottom Navigation */}
          <div className="mt-5 flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#153D43]/10 bg-white p-6 sm:flex-row sm:p-8">

            <div>
              <h3 className="text-lg font-extrabold">
                Enjoyed this article?
              </h3>

              <p className="mt-1 text-sm text-[#758078]">
                Explore more industry insights and updates.
              </p>
            </div>

            <Link
              href="/our-articles"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#153D43] px-6 py-3.5 text-sm font-bold text-white! transition hover:bg-[#245B51] hover:shadow-lg"
            >
              <ArrowLeft size={17} />
              All Articles
            </Link>

          </div>
        </div>
      </section>
    </main>
  );
}
