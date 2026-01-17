import type { Blog } from '@/api/blogApi';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Share2 } from 'lucide-react';

interface FeaturedBlogCardProps {
    blog: Blog;
}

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

const FeaturedBlogCard = ({ blog }: FeaturedBlogCardProps) => {
    const readTime = calculateReadTime(blog.content);

    return (
        <Card className="overflow-hidden">
            <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img
                    src={blog.coverImage || 'https://placehold.co/800x400'}
                    alt={blog.title}
                    className="object-cover w-full h-full"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://placehold.co/800x400?text=No+Image';
                    }}
                />
            </div>

            <CardContent className="p-6">
                <div className="flex flex-wrap items-center gap-3 mb-4">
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
                <h2 className="text-3xl font-bold mb-4 leading-tight">
                    {blog.title}
                </h2>

                {/* Share Button */}
                <Button variant="outline" size="sm" className="mb-4">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Article
                </Button>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                    {blog.description}
                </p>

                {/* Content Preview */}
                <div className="prose prose-slate max-w-none mb-6">
                    <p className="line-clamp-6 text-sm leading-relaxed">
                        {blog.content}
                    </p>
                </div>

                {/* Read More Button */}
                <Link to={`/blog/${blog.id}`}>
                    <Button className="w-full sm:w-auto">
                        Read Full Article
                    </Button>
                </Link>
            </CardContent>
        </Card>
    );
};

export default FeaturedBlogCard;
