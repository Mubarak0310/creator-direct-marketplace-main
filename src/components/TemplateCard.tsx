import { motion } from "framer-motion";
import type { Template } from "@/data/mockData";

interface TemplateCardProps {
  template: Template;
  index: number;
  onBuy: (template: Template) => void;
}

// Deterministic pastel colors for thumbnails based on category
const categoryColors: Record<string, string> = {
  Wedding: "from-rose-200 to-pink-100",
  Resume: "from-sky-200 to-blue-100",
  "Business Card": "from-amber-200 to-yellow-100",
  "Social Media": "from-violet-200 to-purple-100",
  Presentation: "from-emerald-200 to-teal-100",
  Invitation: "from-orange-200 to-red-100",
};

const categoryIcons: Record<string, string> = {
  Wedding: "💍",
  Resume: "📄",
  "Business Card": "🪪",
  "Social Media": "📱",
  Presentation: "📊",
  Invitation: "✉️",
};

const TemplateCard = ({ template, index, onBuy }: TemplateCardProps) => {
  const gradient = categoryColors[template.category] || "from-gray-200 to-gray-100";
  const icon = categoryIcons[template.category] || "📦";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300"
    >
      {/* Thumbnail placeholder */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <span className="text-5xl">{icon}</span>
        <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm text-card-foreground font-body text-xs font-semibold px-3 py-1 rounded-full">
          {template.category}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-card-foreground leading-snug mb-3">
          {template.title}
        </h3>

        {/* Creator */}
        <div className="flex items-center gap-2 mb-4">
          <img
            src={template.creatorAvatar}
            alt={template.creatorName}
            className="w-6 h-6 rounded-full bg-muted"
          />
          <span className="font-body text-sm text-muted-foreground">{template.creatorName}</span>
        </div>

        {/* Price & Buy */}
        <div className="flex items-center justify-between">
          <span className="font-display text-xl font-bold text-primary">₹{template.price}</span>
          <button
            onClick={() => onBuy(template)}
            className="bg-gradient-accent text-accent-foreground font-body font-semibold text-sm px-5 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TemplateCard;
