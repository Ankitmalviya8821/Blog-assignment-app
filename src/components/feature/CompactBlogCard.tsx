import type { Blog } from '@/api/blogApi';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';


interface CompactBlogCardProps {
    blog: Blog;
}

const categoryConfig: Record<string, { icon: string; color: string }> = {
    FINANCE: { icon: '💰', color: 'bg-orange-100 text-orange-700' },
    GUIDES: { icon: '📘', color: 'bg-purple-100 text-purple-700' },
    RESILIENCY: { icon: '🌱', color: 'bg-green-100 text-green-700' },
    HEALTH: { icon: '❤️', color: 'bg-red-100 text-red-700' },
    TECH: { icon: '💻', color: 'bg-blue-100 text-blue-700' },
    CAREER: { icon: '🎯', color: 'bg-indigo-100 text-indigo-700' },
};

const getTimeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return '1 day ago';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
};

const CompactBlogCard = ({ blog }: CompactBlogCardProps) => {
    const primaryCategory = blog.category[0] || 'TECH';
    const config = categoryConfig[primaryCategory.toUpperCase()] || categoryConfig.TECH;

    return (
        <Card className="p-4 hover:shadow-md transition-shadow border-l-4 border-l-transparent hover:border-l-primary">
            <Link to={`/blog/${blog.id}`} className="block">
                <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${config.color} flex items-center justify-center text-lg`}>
                        {config.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-semibold uppercase ${config.color.split(' ')[1]}`}>
                                {primaryCategory}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {getTimeAgo(blog.date)}
                            </span>
                        </div>

                        <h3 className="font-semibold text-sm line-clamp-2 mb-1 hover:text-primary transition-colors">
                            {blog.title}
                        </h3>

                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                            {blog.description}
                        </p>

                        <span className="text-xs text-primary font-medium hover:underline">
                            Read More →
                        </span>
                    </div>
                </div>
            </Link>
        </Card>
    );
};

export default CompactBlogCard;
