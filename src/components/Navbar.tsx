import { ShieldCheck, User } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <span className="font-display text-xl font-bold text-foreground tracking-tight">
            Digital Draft
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <Link to="/marketplace" className="font-body text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Marketplace
          </Link>
          <Link to="/dashboard" className="font-body text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Dashboard
          </Link>
          <a href="/marketplace#how-it-works" className="font-body text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            How It Works
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="hidden sm:flex items-center gap-2 font-body text-sm font-bold text-foreground px-5 py-2.5 rounded-xl hover:bg-secondary transition-colors"
          >
            <User className="w-4 h-4" />
            Sign In
          </Link>
          <Link
            to="/marketplace"
            className="bg-primary text-primary-foreground font-body text-sm font-bold px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all"
          >
            Explore
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
