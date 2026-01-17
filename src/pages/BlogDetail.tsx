import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getBlog, getBlogs } from '@/api/blogApi';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import CompactBlogCard from '@/components/feature/CompactBlogCard';
import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react';

// Category colors mapping
const categoryColors: Record<string, string> = {
    FINANCE: 'bg-orange-100 text-orange-700 border-orange-200',
    TECH: 'bg-blue-100 text-blue-700 border-blue-200',
    GUIDES: 'bg-purple-100 text-purple-700 border-purple-200',
    RESILIENCY: 'bg-green-100 text-green-700 border-green-200',
    HEALTH: 'bg-red-100 text-red-700 border-red-200',
    CAREER: 'bg-indigo-100 text-indigo-700 border-indigo-200',
};

const calculateReadTime = (content: string): number => {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
};

const BlogDetail = () => {
    const { id } = useParams<{ id: string }>();

    const { data: blog, isLoading, error } = useQuery({
        queryKey: ['blog', id],
        queryFn: () => getBlog(id!),
        enabled: !!id,
    });

    const { data: allBlogs } = useQuery({
        queryKey: ['blogs'],
        queryFn: getBlogs,
    });

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-7xl mx-auto">
                    <Skeleton className="h-10 w-32 mb-6" />
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <aside className="lg:col-span-1">
                            <Skeleton className="h-8 w-32 mb-4" />
                            {[...Array(4)].map((_, i) => (
                                <Skeleton key={i} className="h-24 w-full mb-4" />
                            ))}
                        </aside>
                        <main className="lg:col-span-2">
                            <Skeleton className="h-[400px] w-full mb-6" />
                            <Skeleton className="h-12 w-3/4 mb-4" />
                            <Skeleton className="h-64 w-full" />
                        </main>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-3xl mx-auto flex flex-col items-center justify-center py-20">
                    <h2 className="text-xl font-semibold mb-4">Blog not found</h2>
                    <Link to="/">
                        <Button variant="outline">Back to Home</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const readTime = calculateReadTime(blog.content);
    const latestBlogs = allBlogs?.filter(b => b.id !== blog.id) || []; // Show all blogs except current

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-7xl mx-auto">
                {/* Back Button */}
                <Link to="/">
                    <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:underline">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blogs
                    </Button>
                </Link>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Sidebar: Latest Articles */}
                    <aside className="lg:col-span-1 order-2 lg:order-1">
                        <h2 className="text-xl font-bold mb-6">Latest Articles</h2>
                        <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                            {latestBlogs.map((latestBlog) => (
                                <CompactBlogCard key={latestBlog.id} blog={latestBlog} />
                            ))}
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="lg:col-span-2 order-1 lg:order-2">
                        <article className="space-y-6">
                            {/* Cover Image */}
                            <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
                                <img
                                    src={blog.coverImage}
                                    alt={blog.title}
                                    className="object-cover w-full h-full"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://placehold.co/800x400?text=No+Image';
                                    }}
                                />
                            </div>

                            {/* Metadata */}
                            <div className="flex flex-wrap items-center gap-3">
                                {blog.category.map((cat, index) => (
                                    <span
                                        key={index}
                                        className={`px-3 py-1 text-xs font-semibold uppercase rounded-full border ${categoryColors[cat.toUpperCase()] || categoryColors.TECH}`}
                                    >
                                        {cat}
                                    </span>
                                ))}
                                <div className="flex items-center gap-4 text-sm text-muted-foreground ml-auto">
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        {readTime} Min
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        {new Date(blog.date).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                    </span>
                                </div>
                            </div>

                            {/* Title */}
                            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                                {blog.title}
                            </h1>

                            {/* Share Button */}
                            <Button variant="outline" size="sm">
                                <Share2 className="w-4 h-4 mr-2" />
                                Share Article
                            </Button>

                            {/* Description */}
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {blog.description}
                            </p>

                            {/* Content */}
                            <div className="prose prose-slate dark:prose-invert max-w-none">
                                <div className="whitespace-pre-wrap leading-7 text-foreground">
                                    {blog.content}
                                </div>
                            </div>

                            {/* Tags Section */}
                            {blog.category.length > 0 && (
                                <div className="pt-6 border-t">
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-3">Tags</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {blog.category.map((tag, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1.5 text-sm rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors cursor-pointer"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Author Section */}
                            <div className="pt-6 border-t">
                                <div className="flex items-center gap-4">
                                    <img
                                        src="/src/assets/profile images/pexels-italo-melo-881954-2379004.jpg"
                                        alt="Arun Mehta"
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    <div>
                                        <p className="font-semibold">Written by Arun Mehta</p>
                                        <p className="text-sm text-muted-foreground">
                                            Published on {new Date(blog.date).toLocaleDateString('en-US', {
                                                month: 'long',
                                                day: 'numeric',
                                                year: 'numeric',
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default BlogDetail;
