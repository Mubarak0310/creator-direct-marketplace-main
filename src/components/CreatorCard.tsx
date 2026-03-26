import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import type { Creator } from "@/data/mockData";

interface CreatorCardProps {
  creator: Creator;
  index: number;
}

const CreatorCard = ({ creator, index }: CreatorCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-card border border-border/50 rounded-2xl p-6 shadow-card hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 text-center group"
    >
      <div className="relative mb-6">
        <img
          src={creator.avatar}
          alt={creator.name}
          className="w-16 h-16 rounded-2xl mx-auto bg-muted group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute -bottom-1 right-1/2 translate-x-1/2 w-3 h-3 bg-green-500 border-2 border-card rounded-full" />
      </div>
      <h3 className="font-display text-lg font-bold text-card-foreground mb-2">{creator.name}</h3>
      <p className="font-body text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem] mb-6">{creator.bio}</p>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-center gap-4">
          <span className="font-body text-[10px] uppercase font-bold tracking-wider text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
            {creator.templateCount} products
          </span>
          <span className="font-body text-[10px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
            UPI Verified
          </span>
        </div>

        <Link
          to={`/chat/${creator.id}`}
          className="w-full flex items-center justify-center gap-2 bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground font-bold py-3 rounded-xl transition-all duration-300 text-sm"
        >
          <MessageCircle className="w-4 h-4" />
          Message
        </Link>
      </div>
    </motion.div>
  );
};

export default CreatorCard;
