import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-primary rounded"></div>
                            <span className="text-white font-bold text-lg">CA MONK</span>
                        </div>
                        <p className="text-sm">
                            Empowering the next generation of financial advisors with tools, community, and knowledge.
                        </p>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">Tools</Link>
                            </li>
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">Numbers</Link>
                            </li>
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">Case Studies</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Platform */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Platform</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">Job Board</Link>
                            </li>
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">Practice Track</Link>
                            </li>
                            <li>
                                <Link to="/" className="hover:text-white transition-colors">VisTutorials</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Connect</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    LinkedIn
                                </a>
                            </li>
                            <li>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    Twitter
                                </a>
                            </li>
                            <li>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    Instagram
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>© 2024 CA Monk. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
