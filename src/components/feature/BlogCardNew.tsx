import type { Blog } from '@/api/blogApi';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface BlogCardProps {
    blog: Blog;
}

const BlogCard = ({ blog }: BlogCardProps) => {
    return (
        <Card className="hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col h-full bg-card">
            <div className="relative h-48 w-full overflow-hidden">
                <img
                    src={blog.coverImage || 'https://placehold.co/600x400'}
                    alt={blog.title}
                    className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                />
            </div>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <div className="space-y-1 w-full">
                        <CardTitle className="line-clamp-2 text-xl" title={blog.title}>{blog.title}</CardTitle>
                        <CardDescription className="text-xs flex justify-between items-center w-full">
                            <span>{new Date(blog.date).toLocaleDateString()}</span>
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow py-2">
                <div className="flex flex-wrap gap-1 mb-2">
                    {blog.category.map((cat, index) => (
                        <span key={index} className="px-2 py-0.5 bg-secondary text-secondary-foreground text-[10px] rounded-full uppercase tracking-wider font-semibold">
                            {cat}
                        </span>
                    ))}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">
                    {blog.description}
                </p>
            </CardContent>
            <CardFooter className="pt-2 pb-4">
                <Button asChild className="w-full">
                    <Link to={`/blog/${blog.id}`}>Read More</Link>
                </Button>
            </CardFooter>
        </Card>
    );
};

export default BlogCard;
