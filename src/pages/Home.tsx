import { useQuery } from '@tanstack/react-query';
import { getBlogs } from '@/api/blogApi';
import CompactBlogCard from '@/components/feature/CompactBlogCard';
import FeaturedBlogCard from '@/components/feature/FeaturedBlogCard';
import { Skeleton } from '@/components/ui/skeleton';

const Home = () => {
    const { data: blogs, isLoading, error } = useQuery({
        queryKey: ['blogs'],
        queryFn: getBlogs,
        staleTime: 0,
        gcTime: 0,
    });

    const sortedBlogs = blogs?.sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <Skeleton className="h-12 w-64 mx-auto mb-4" />
                        <Skeleton className="h-6 w-96 mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <aside className="lg:col-span-1 space-y-4">
                            <Skeleton className="h-8 w-32 mb-4" />
                            {[...Array(4)].map((_, i) => (
                                <Skeleton key={i} className="h-24 w-full" />
                            ))}
                        </aside>

                        <main className="lg:col-span-2">
                            <Skeleton className="h-[400px] w-full mb-4" />
                            <Skeleton className="h-8 w-3/4 mb-2" />
                            <Skeleton className="h-24 w-full" />
                        </main>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center text-red-500 py-10">
                    Error loading blogs. Please try again later.
                </div>
            </div>
        );
    }

    const featuredBlog = sortedBlogs?.[0];
    const latestBlogs = sortedBlogs?.slice(1) || [];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
                        CA Monk Blog
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Stay updated with the latest trends in finance, accounting, and career growth
                    </p>
                </div>

                {sortedBlogs?.length === 0 ? (
                    <p className="text-center text-muted-foreground">No blogs found.</p>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <aside className="lg:col-span-1 order-2 lg:order-1">
                            <h2 className="text-xl font-bold mb-6">Latest Articles</h2>
                            <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                                {latestBlogs.map((blog) => (
                                    <CompactBlogCard key={blog.id} blog={blog} />
                                ))}
                            </div>
                        </aside>

                        <main className="lg:col-span-2 order-1 lg:order-2">
                            {featuredBlog && <FeaturedBlogCard blog={featuredBlog} />}
                        </main>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
