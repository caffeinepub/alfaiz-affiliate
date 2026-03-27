import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface FeaturedStoresProps {
  onStoreSelect: (store: string | null) => void;
  activeStore: string | null;
}

const STORE_CARDS = [
  {
    name: "Amazon",
    value: "amazon",
    image: "/assets/generated/store-amazon.dim_300x180.png",
    deals: "4,200+",
    color: "#FF9900",
    textColor: "text-amazon",
    description: "Electronics, Books & More",
  },
  {
    name: "Flipkart",
    value: "flipkart",
    image: "/assets/generated/store-flipkart.dim_300x180.png",
    deals: "3,800+",
    color: "#2874F0",
    textColor: "text-flipkart",
    description: "Fashion, Mobiles & Appliances",
  },
  {
    name: "Myntra",
    value: "myntra",
    image: "/assets/generated/store-myntra.dim_300x180.png",
    deals: "2,100+",
    color: "#FF3F6C",
    textColor: "text-myntra",
    description: "Fashion, Beauty & Lifestyle",
  },
];

export function FeaturedStores({
  onStoreSelect,
  activeStore,
}: FeaturedStoresProps) {
  return (
    <section aria-labelledby="stores-heading">
      <div className="flex items-center justify-between mb-6">
        <h2
          id="stores-heading"
          className="text-xl font-bold uppercase tracking-tight text-foreground"
        >
          FEATURED STORES
        </h2>
        <button
          type="button"
          onClick={() => onStoreSelect(null)}
          className="text-sm text-primary hover:underline font-semibold"
          data-ocid="stores.cancel_button"
        >
          View All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STORE_CARDS.map((store, i) => (
          <motion.button
            key={store.value}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() =>
              onStoreSelect(activeStore === store.value ? null : store.value)
            }
            className={`group relative overflow-hidden rounded-xl border transition-all duration-300 text-left ${
              activeStore === store.value
                ? "border-primary shadow-glow"
                : "border-border hover:border-primary/40"
            }`}
            data-ocid="stores.item"
          >
            <img
              src={store.image}
              alt={store.name}
              className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-3 bg-card">
              <div className="flex items-center justify-between mb-1">
                <h3 className={`font-bold text-sm ${store.textColor}`}>
                  {store.name}
                </h3>
                <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {store.deals} Deals
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {store.description}
              </p>
            </div>
            {activeStore === store.value && (
              <div className="absolute inset-0 border-2 border-primary rounded-xl pointer-events-none" />
            )}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
