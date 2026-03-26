import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Globe, Star, Users, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse" />
        </div>

        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full border border-primary/20">
              The Future of Digital Commerce
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight tracking-tight">
              Empowering Creators <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Zero Fees. Direct Impact.
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-12 font-body leading-relaxed">
              Join the world's first truly decentralized-style marketplace where creators keep 100% of their earnings. No middlemen, no commissions, just pure creativity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/marketplace"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2 group shadow-lg shadow-primary/25"
              >
                Explore Marketplace
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-8 py-4 bg-secondary text-secondary-foreground font-bold rounded-xl border border-border hover:bg-secondary/80 transition-colors"
              >
                Become a Creator
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            <div className="bg-gradient-to-tr from-card to-background border border-border p-4 rounded-3xl shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
                alt="Marketplace Preview"
                className="rounded-2xl w-full h-auto object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border p-6 rounded-2xl shadow-xl hidden md:block animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500/10 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">100%</p>
                  <p className="text-sm text-muted-foreground">Creator Earnings</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-card border border-border p-6 rounded-2xl shadow-xl hidden md:block animate-bounce-slow" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">Insta-Pay</p>
                  <p className="text-sm text-muted-foreground">Direct UPI Transfers</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Why Choose Digital Draft?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Built for creators, by creators, with a focus on absolute transparency and direct impact.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Zero Commission",
                desc: "We don't take a single cent from your sales. Every penny goes directly to your bank account."
              },
              {
                icon: Globe,
                title: "Borderless Commerce",
                desc: "Sell to anyone, anywhere. Our platform supports global accessibility with local payment ease."
              },
              {
                icon: Users,
                title: "Community Driven",
                desc: "Join a thriving ecosystem of designers, developers, and artists helping each other grow."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-10">Trusted by over 10,000+ creators worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all">
            <div className="text-2xl font-bold">Stripe</div>
            <div className="text-2xl font-bold">Shopify</div>
            <div className="text-2xl font-bold">Substack</div>
            <div className="text-2xl font-bold">Gumroad</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="relative overflow-hidden bg-primary px-10 py-16 md:px-20 md:py-24 rounded-[3rem] text-primary-foreground text-center">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Ready to reclaim your earnings?</h2>
              <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg mb-12">
                Join Digital Draft today and start selling your digital assets without giving away a percentage to platform fees.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link
                  to="/login"
                  className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:scale-105 transition-transform"
                >
                  Start Selling Now
                </Link>
                <Link
                  to="/marketplace"
                  className="px-8 py-4 bg-white/10 text-white border border-white/20 font-bold rounded-xl hover:bg-white/20 transition-colors"
                >
                  Browse Marketplace
                </Link>
              </div>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-black/10 rounded-full blur-[100px]" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
                <span className="text-2xl font-bold font-display">Digital Draft</span>
              </Link>
              <p className="text-muted-foreground max-w-xs leading-relaxed">
                Empowering the next generation of digital creators with tools that prioritize their freedom and success.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Platform</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><Link to="/marketplace" className="hover:text-primary transition-colors">Browse</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Showcase</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Community</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:row items-center justify-between gap-6 text-sm text-muted-foreground">
            <p>© 2024 Digital Draft. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
