import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Template } from "@/data/mockData";
import { creators } from "@/data/mockData";

interface PaymentModalProps {
  template: Template | null;
  onClose: () => void;
}

const PaymentModal = ({ template, onClose }: PaymentModalProps) => {
  if (!template) return null;

  const creator = creators.find((c) => c.id === template.creatorId);
  const upiLink = `upi://pay?pa=${creator?.upiId || ""}&pn=${encodeURIComponent(
    creator?.name || ""
  )}&am=${template.price}&cu=INR&tn=${encodeURIComponent(template.title)}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-card rounded-2xl shadow-modal max-w-md w-full p-8 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-body text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Direct P2P Payment
            </div>

            <h2 className="font-display text-2xl font-bold text-card-foreground mb-1">
              {template.title}
            </h2>
            <p className="font-body text-muted-foreground text-sm mb-6">
              by {template.creatorName}
            </p>

            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <img
                src={qrUrl}
                alt="UPI QR Code"
                className="w-48 h-48 mx-auto rounded-lg"
              />
              <p className="font-display text-3xl font-bold text-primary mt-4">
                ₹{template.price}
              </p>
              <p className="font-body text-xs text-muted-foreground mt-2">
                Scan with any UPI app to pay directly to the creator
              </p>
            </div>

            <div className="bg-muted rounded-lg p-4 text-left">
              <p className="font-body text-xs text-muted-foreground mb-1">
                Paying to
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={creator?.avatar}
                  alt={creator?.name}
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p className="font-body text-sm font-semibold text-card-foreground">
                    {creator?.name}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {creator?.upiId}
                  </p>
                </div>
              </div>
            </div>

            <p className="font-body text-xs text-muted-foreground mt-4">
              ✅ 0% platform commission • 100% goes to creator
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentModal;
