import { motion } from "motion/react";

const CATEGORY_TILES = [
  { label: "Men's Fashion", emoji: "👔", bg: "#FCE4EC" },
  { label: "Women's Wear", emoji: "👗", bg: "#FFF3E0" },
  { label: "Electronics", emoji: "📱", bg: "#E3F2FD" },
  { label: "Home Decor", emoji: "🏠", bg: "#E8F5E9" },
  { label: "Accessories", emoji: "👜", bg: "#F3E5F5" },
  { label: "Beauty", emoji: "💄", bg: "#FCE4EC" },
];

interface CategoryTilesProps {
  onCategorySelect: (cat: string) => void;
  activeCategory: string;
}

export function CategoryTiles({
  onCategorySelect,
  activeCategory,
}: CategoryTilesProps) {
  const categoryMap: Record<string, string> = {
    "Men's Fashion": "Fashion",
    "Women's Wear": "Fashion",
    Electronics: "Electronics",
    "Home Decor": "Home",
    Accessories: "Fashion",
    Beauty: "Beauty",
  };

  return (
    <section className="py-8 bg-white" id="categories">
      <div className="max-w-container mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
          Shop by <span className="text-pink">Category</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {CATEGORY_TILES.map((cat, i) => {
            const mapped = categoryMap[cat.label];
            const isActive = activeCategory === mapped;
            return (
              <motion.button
                key={cat.label}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => onCategorySelect(isActive ? "All" : mapped)}
                className="flex flex-col items-center gap-2 group cursor-pointer"
                data-ocid="category.tab"
              >
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all duration-200 ring-2 ring-offset-2 ${
                    isActive
                      ? "ring-pink shadow-lg scale-105"
                      : "ring-pink/30 group-hover:ring-pink"
                  }`}
                  style={{ backgroundColor: cat.bg }}
                >
                  {cat.emoji}
                </div>
                <span
                  className={`text-xs font-semibold text-center max-w-[72px] leading-tight ${isActive ? "text-pink" : "text-foreground"}`}
                >
                  {cat.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
