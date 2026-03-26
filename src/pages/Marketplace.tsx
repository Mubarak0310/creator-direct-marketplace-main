import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import TemplateCard from "@/components/TemplateCard";
import CreatorCard from "@/components/CreatorCard";
import PaymentModal from "@/components/PaymentModal";
import { templates, creators, type Template } from "@/data/mockData";

const Marketplace = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

    const filteredTemplates = useMemo(() => {
        if (selectedCategory === "All") return templates;
        return templates.filter((t) => t.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero */}
            <div className="pt-16">
                <HeroSection />
            </div>

            {/* Templates Section */}
            <section id="templates" className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10"
                >
                    <h2 className="font-display text-4xl font-bold text-foreground mb-3">
                        Browse Templates
                    </h2>
                    <p className="font-body text-muted-foreground mb-6">
                        Premium design assets. Pay creators directly.
                    </p>
                    <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTemplates.map((template, i) => (
                        <TemplateCard
                            key={template.id}
                            template={template}
                            index={i}
                            onBuy={setSelectedTemplate}
                        />
                    ))}
                </div>

                {filteredTemplates.length === 0 && (
                    <div className="text-center py-16">
                        <p className="font-body text-muted-foreground">No templates in this category yet.</p>
                    </div>
                )}
            </section>

            {/* Creators Section */}
            <section id="creators" className="bg-secondary/50 py-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-display text-4xl font-bold text-foreground mb-3">
                            Meet Our Creators
                        </h2>
                        <p className="font-body text-muted-foreground">
                            Talented designers who keep 100% of every sale
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {creators.map((creator, i) => (
                            <CreatorCard key={creator.id} creator={creator} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-14"
                >
                    <h2 className="font-display text-4xl font-bold text-foreground mb-3">
                        How It Works
                    </h2>
                    <p className="font-body text-muted-foreground">
                        Three simple steps to freedom-first commerce
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {[
                        {
                            icon: Zap,
                            title: "Browse & Choose",
                            desc: "Explore premium templates across categories from verified creators.",
                        },
                        {
                            icon: Shield,
                            title: "Pay via UPI",
                            desc: "Scan the QR code and pay directly to the creator. Zero platform fees.",
                        },
                        {
                            icon: Heart,
                            title: "Download & Use",
                            desc: "Get instant access to your template. Creator keeps 100% revenue.",
                        },
                    ].map((step, i) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.15 }}
                            className="text-center"
                        >
                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                <step.icon className="w-7 h-7 text-primary" />
                            </div>
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <span className="font-body text-xs font-bold text-accent">Step {i + 1}</span>
                                {i < 2 && <ArrowRight className="w-3 h-3 text-muted-foreground hidden md:block" />}
                            </div>
                            <h3 className="font-display text-xl font-bold text-foreground mb-2">{step.title}</h3>
                            <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border py-10">
                <div className="container mx-auto px-6 text-center">
                    <p className="font-display text-lg font-bold text-foreground mb-1">Digital Draft</p>
                    <p className="font-body text-sm text-muted-foreground">
                        Freedom-First Digital Marketplace • 0% Commission • Direct P2P Payments
                    </p>
                </div>
            </footer>

            {/* Payment Modal */}
            <PaymentModal template={selectedTemplate} onClose={() => setSelectedTemplate(null)} />
        </div>
    );
};

export default Marketplace;
