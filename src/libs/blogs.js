import { cache } from "react";
import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";

const LIMIT = 9;
const published = () => ({ publishDate: { $lte: new Date() } });

export async function getBlogs({ page = 1, search = "" }) {
    await connectDB();

    const filter = published();
    if (search) {
        filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    }

    const [blogs, total] = await Promise.all([
        Blog.find(filter)
            .select("title slug image metaDescription publishDate")
            .sort({ publishDate: -1, _id: -1 })
            .skip((page - 1) * LIMIT)
            .limit(LIMIT)
            .lean(),
        Blog.countDocuments(filter),
    ]);

    return { blogs, totalPages: Math.ceil(total / LIMIT) };
}

// cache() lets generateMetadata and the page share one database call
export const getBlog = cache(async (slug) => {
    await connectDB();
    return Blog.findOne({ slug, ...published() }).lean();
});

export const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
    });