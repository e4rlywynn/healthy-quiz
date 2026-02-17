import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Crown, ArrowRight } from "lucide-react";
import { useRegion } from "@/hooks/useRegion";
import { getRegionalPricing, formatPrice } from "@/lib/regionalPricing";
import { motion } from "framer-motion";

export function FloatingPremiumCTA() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 25 }}
      className="fixed bottom-4 left-4 right-4 z-40 max-w-lg mx-auto"
    >
      <button
        onClick={() => navigate("/paywall")}
        className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-primary/20 group transition-all hover:border-primary/40"
        style={{
          background:
            "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.7), hsl(280 70% 50%))",
        }}
      >
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
          <Crown className="w-5 h-5 text-white" />
        </div>
          <div className="flex-1 text-left min-w-0">
            <span className="text-white font-bold text-sm block leading-tight">
              {t("paywall.premiumBannerTitle", "Unlock Premium")}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-white/50 text-xs line-through">
                {fmt(pricing.monthly.originalPrice)}
            </span>
            <span className="text-white font-semibold text-xs">
              {fmt(pricing.monthly.price)}{t("paywall.perMonth", "/мес")}
            </span>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform flex-shrink-0" />
      </button>
    </motion.div>
  );
}
