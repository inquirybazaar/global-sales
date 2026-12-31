
import Link from "next/link";
import { Search, ArrowRight, CalendarDays, BookOpen } from "lucide-react";
import { getBlogs, formatDate } from "@/libs/blogs";
import ArticlesHero from "./Articles";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata = {
    title: "Our Articles",
    description:
        "Explore expert guides, industry insights and updates on industrial lubricants, oils and greases.",
    alternates: { canonical: "/our-articles" },
};

export default async function ArticlesPage({ searchParams }) {
    const params = await searchParams;

    const page = Math.max(1, parseInt(params.page, 10) || 1);
    const search = String(params.search || "").trim().slice(0, 100);

    const { blogs, totalPages } = await getBlogs({ page, search });

    const pageHref = (n) => ({
        pathname: "/our-articles",
        query: {
            ...(search && { search }),
            page: n,
        },
    });

    return (
        <main className="min-h-screen bg-[#fff] text-[#153D43]">
            <ArticlesHero />

            {/* Articles Section */}
            <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-15">
                {/* Section Heading */}
                <div className="mb-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <div className="mb-1 flex items-center gap-2">
                            <span className="h-[2px] w-8 bg-[#076B15]" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#076B15]">
                                Knowledge & Insights
                            </span>
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                            Explore Our
                            <span className="block text-[#668A66]">
                                Latest Articles.
                            </span>
                        </h1>
                    </div>

                    <div className="flex items-center text-sm font-semibold text-[#64716B]">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                            <BookOpen size={19} />
                        </div>
                        <span>Insights for a better industry</span>
                    </div>
                </div>

                {/* Search */}
                <div className="mb-8 rounded-3xl border border-[#153D43]/10 bg-[#F3F1EA] p-3 shadow-sm sm:p-4">
                    <form
                        action="/our-articles"
                        className="flex flex-col gap-3 sm:flex-row"
                    >
                        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-[#153D43]/10 bg-[#fff] px-4">
                            <Search size={20} className="shrink-0 text-[#668A66]" />

                            <input
                                type="search"
                                name="search"
                                key={search}
                                defaultValue={search}
                                maxLength={100}
                                placeholder="Search articles, topics and insights..."
                                aria-label="Search articles"
                                className="h-12 w-full bg-transparent text-sm bg-white text-[#153D43] outline-none placeholder:text-[#89938D]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#153D43] px-8 text-sm font-bold text-white transition hover:bg-[#245B51] active:scale-[0.98]"
                        >
                            Search Articles
                            <ArrowRight size={17} />
                        </button>
                    </form>
                </div>

                {/* Articles Grid */}
                {blogs.length === 0 ? (
                    <div className="rounded-3xl border border-[#153D43]/10 bg-white px-6 py-20 text-center shadow-sm">
                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F1EA]">
                            <Search size={25} />
                        </div>

                        <h3 className="text-xl font-extrabold">
                            No articles found
                        </h3>

                        <p className="mt-2 text-sm text-[#64716B]">
                            Try searching with a different keyword.
                        </p>

                        <Link
                            href="/our-articles"
                            className="mt-6 inline-flex rounded-full bg-[#153D43] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#245B51]"
                        >
                            View All Articles
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                        {blogs.map((blog, index) => (
                            <article
                                key={blog.slug}
                                className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#153D43]/10 bg-white shadow-[0_5px_25px_rgba(21,61,67,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-[#668A66]/40 hover:shadow-[0_20px_45px_rgba(21,61,67,0.12)]"
                            >
                                {/* Image */}
                                <Link
                                    href={`/our-articles/${blog.slug}`}
                                    className="relative block overflow-hidden"
                                    aria-label={`Read ${blog.title}`}
                                >
                                    <div className="aspect-[16/10] overflow-hidden bg-[#E7EEDC]">
                                        <img
                                            src={blog.image || "/product-banner.webp"}
                                            alt={blog.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                    </div>

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#153D43]/30 via-transparent to-transparent opacity-60" />
                                </Link>

                                {/* Content */}
                                <div className="flex flex-1 flex-col px-3 py-4">

                                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#668A66]">
                                        <CalendarDays size={14} />

                                        <time dateTime={blog.publishDate.toISOString()}>
                                            {formatDate(blog.publishDate)}
                                        </time>
                                    </div>

                                    <h3 className="line-clamp-2 text-xl font-extrabold leading-snug tracking-tight transition-colors duration-300 group-hover:text-[#668A66] sm:text-[22px]">
                                        {blog.title}
                                    </h3>

                                    <div className="mt-auto pt-2">
                                        <div className="mb-2 h-px bg-[#153D43]/10" />

                                        <Link
                                            href={`/our-articles/${blog.slug}`}
                                            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#153D43] transition-all duration-300 group-hover:gap-4 group-hover:text-[#668A66]"
                                        >
                                            Read Full Article
                                            <ArrowRight size={17} />
                                        </Link>
                                    </div>

                                </div>
                            </article>
                        ))}

                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <nav
                        aria-label="Pagination"
                        className="mt-16 flex flex-wrap items-center justify-center gap-3"
                    >
                        {page > 1 && (
                            <Link
                                href={pageHref(page - 1)}
                                className="rounded-full border border-[#153D43]/20 bg-white px-6 py-3 text-sm font-bold transition hover:border-[#153D43] hover:bg-[#153D43] hover:text-white"
                            >
                                ← Previous
                            </Link>
                        )}

                        <span className="rounded-full bg-[#153D43] px-6 py-3 text-sm font-bold text-white">
                            {page} / {totalPages}
                        </span>

                        {page < totalPages && (
                            <Link
                                href={pageHref(page + 1)}
                                className="rounded-full border border-[#153D43]/20 bg-white px-6 py-3 text-sm font-bold transition hover:border-[#153D43] hover:bg-[#153D43] hover:text-white"
                            >
                                Next →
                            </Link>
                        )}
                    </nav>
                )}
            </section>
        </main>
    );
}
