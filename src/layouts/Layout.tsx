import { Link, Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

const Layout = () => {
    return (
        <div className="min-h-screen bg-background font-sans antialiased flex flex-col">
            <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                            <span className="text-white font-bold text-sm">CM</span>
                        </div>
                        <span className="hidden sm:inline-block font-bold text-lg">CA MONK</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
                        <Link
                            to="/"
                            className="transition-colors hover:text-primary text-foreground/80"
                        >
                            Tools
                        </Link>
                        <Link
                            to="/"
                            className="transition-colors hover:text-primary text-foreground/80"
                        >
                            Numbers
                        </Link>
                        <Link
                            to="/"
                            className="transition-colors hover:text-primary text-foreground/80"
                        >
                            Events
                        </Link>
                        <Link
                            to="/"
                            className="transition-colors hover:text-primary text-foreground/80"
                        >
                            Job Board
                        </Link>
                        <Link
                            to="/"
                            className="transition-colors hover:text-primary text-foreground/80"
                        >
                            People
                        </Link>
                    </nav>

                    {/* CTA Button */}
                    <div className="flex items-center gap-4">
                        <Link to="/create" className="hidden sm:block">
                            <Button size="sm">Events</Button>
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
