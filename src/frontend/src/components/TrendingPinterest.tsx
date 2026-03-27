import { motion } from "motion/react";
import { PINTEREST_TRENDING } from "../data/sampleProducts";

export function TrendingPinterest() {
  return (
    <section className="py-10 bg-white" id="blog">
      <div className="max-w-container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm"
            style={{ backgroundColor: "#E60023" }}
          >
            P
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Trending Now on <span className="text-pink">Pinterest</span>
          </h2>
        </div>

        <div className="masonry-grid">
          {PINTEREST_TRENDING.map((pin, i) => (
            <motion.div
              key={pin.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="masonry-item bg-white rounded-2xl shadow-card overflow-hidden group cursor-pointer hover:shadow-card-hover transition-all"
              data-ocid={`trending.item.${i + 1}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={pin.imageUrl}
                  alt={pin.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  style={{ height: `${pin.height}px` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div
                  className="absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center text-white font-black text-xs"
                  style={{ backgroundColor: "#E60023" }}
                >
                  P
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-bold text-sm text-foreground">
                  {pin.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {pin.subtitle}
                </p>
                <p className="text-xs text-pink font-semibold mt-1">
                  {pin.saves} saves
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
