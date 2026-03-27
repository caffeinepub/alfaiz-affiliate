import { Badge } from "@/components/ui/badge";
import { Heart, Star } from "lucide-react";
import { motion } from "motion/react";
import type { SampleProduct } from "../data/sampleProducts";

function storeColor(store: string): string {
  const map: Record<string, string> = {
    Amazon: "#FF9900",
    Flipkart: "#2874F0",
    Myntra: "#FF3F6C",
    Pinterest: "#E60023",
  };
  return map[store] ?? "#111";
}

function storeBg(store: string): string {
  const map: Record<string, string> = {
    Amazon: "#FFF3E0",
    Flipkart: "#E3F2FD",
    Myntra: "#FCE4EC",
    Pinterest: "#FFEBEE",
  };
  return map[store] ?? "#F5F5F5";
}

interface ProductCardProps {
  product: SampleProduct;
  isFav: boolean;
  onToggleFav: (id: string) => void;
  index: number;
}

export function ProductCard({
  product,
  isFav,
  onToggleFav,
  index,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden flex flex-col group card-hover"
      data-ocid={`products.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-muted rounded-t-2xl">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3 bg-pink text-white font-bold text-xs px-2 py-0.5 rounded-full">
          {product.discountPercent}% OFF
        </Badge>
        <button
          type="button"
          onClick={() => onToggleFav(product.id)}
          className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center hover:bg-pink/10 transition-colors"
          data-ocid={`products.toggle.${index + 1}`}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${isFav ? "fill-pink text-pink" : "text-muted-foreground"}`}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <span
          className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full w-fit mb-2"
          style={{
            color: storeColor(product.store),
            backgroundColor: storeBg(product.store),
          }}
        >
          {product.store}
        </span>

        <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-1 flex-1">
          {product.title}
        </h3>

        <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
          {product.description}
        </p>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-black text-pink">
            ₹{product.discountedPrice.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-muted-foreground line-through">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex items-center gap-1 mb-4">
          <Star className="w-3.5 h-3.5 fill-gold text-gold" />
          <span className="text-xs font-bold text-foreground">
            {product.rating}
          </span>
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount.toLocaleString("en-IN")})
          </span>
        </div>

        <a
          href={product.affiliateLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center bg-pink text-white font-bold text-sm py-2.5 rounded-full hover:bg-pink/90 transition-colors"
          data-ocid={`products.primary_button.${index + 1}`}
        >
          View Deal →
        </a>
      </div>
    </motion.div>
  );
}
