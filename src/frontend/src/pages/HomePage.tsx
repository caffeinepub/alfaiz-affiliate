import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "../backend.d";
import { CategoryTiles } from "../components/CategoryTiles";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { ProductCard } from "../components/ProductCard";
import { StoresSidebar } from "../components/StoresSidebar";
import { TrendingPinterest } from "../components/TrendingPinterest";
import {
  CATEGORIES,
  type Category,
  SAMPLE_PRODUCTS,
} from "../data/sampleProducts";
import type { SampleProduct } from "../data/sampleProducts";
import { useAllProducts } from "../hooks/useQueries";

function backendToSample(p: Product): SampleProduct {
  const disc =
    p.originalPrice > 0
      ? Math.round(
          ((p.originalPrice - p.discountedPrice) / p.originalPrice) * 100,
        )
      : 0;
  return {
    id: p.id.toString(),
    title: p.title,
    originalPrice: p.originalPrice,
    discountedPrice: p.discountedPrice,
    discountPercent: disc,
    store: (p.store as SampleProduct["store"]) ?? "Amazon",
    imageUrl: p.imageUrl,
    isFeatured: p.isFeatured,
    category: (p.category as SampleProduct["category"]) ?? "Trending",
    rating: p.rating,
    affiliateLink: p.affiliateLink,
    reviewCount: Number(p.reviewCount),
    description: p.description,
  };
}

const FAV_KEY = "alfaiz_affiliate_favs";

function loadFavs(): Set<string> {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveFavs(favs: Set<string>) {
  localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
}

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [favs, setFavs] = useState<Set<string>>(loadFavs);

  const { data: backendProducts } = useAllProducts();

  const products: SampleProduct[] = useMemo(() => {
    if (backendProducts && backendProducts.length > 0) {
      return backendProducts.map(backendToSample);
    }
    return SAMPLE_PRODUCTS;
  }, [backendProducts]);

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.store.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [products, activeCategory, searchQuery]);

  const featured = useMemo(
    () => filtered.filter((p) => p.isFeatured),
    [filtered],
  );
  const allDeals = useMemo(() => {
    if (activeCategory !== "All" || searchQuery) return filtered;
    return products;
  }, [products, filtered, activeCategory, searchQuery]);

  function toggleFav(id: string) {
    setFavs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveFavs(next);
      return next;
    });
  }

  useEffect(() => {
    document.title =
      "Alfaiz Affiliate — Best Deals from Amazon, Flipkart, Myntra & Pinterest";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        favCount={favs.size}
      />

      <main>
        <Hero />

        <CategoryTiles
          onCategorySelect={(cat) => setActiveCategory(cat as Category)}
          activeCategory={activeCategory}
        />

        {/* Main content + sidebar */}
        <section className="py-10 bg-background" id="deals">
          <div className="max-w-container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Products grid */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h2 className="text-2xl font-bold">
                    {searchQuery
                      ? `Results for "${searchQuery}"`
                      : activeCategory !== "All"
                        ? `${activeCategory} Deals`
                        : "Featured Deals"}
                    <span className="text-pink ml-2">({filtered.length})</span>
                  </h2>

                  {/* Category filter tabs */}
                  <div className="overflow-x-auto">
                    <Tabs
                      value={activeCategory}
                      onValueChange={(v) => setActiveCategory(v as Category)}
                    >
                      <TabsList className="bg-muted h-9">
                        {CATEGORIES.map((cat) => (
                          <TabsTrigger
                            key={cat}
                            value={cat}
                            className="text-xs px-3 data-[state=active]:bg-pink data-[state=active]:text-white"
                            data-ocid="products.tab"
                          >
                            {cat}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </Tabs>
                  </div>
                </div>

                {filtered.length === 0 ? (
                  <div
                    className="py-20 text-center text-muted-foreground"
                    data-ocid="products.empty_state"
                  >
                    <p className="text-5xl mb-4">🛍️</p>
                    <p className="font-semibold">No products found</p>
                    <p className="text-sm mt-1">
                      Try a different category or search term
                    </p>
                  </div>
                ) : (
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    data-ocid="products.list"
                  >
                    {filtered.map((product, i) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        isFav={favs.has(product.id)}
                        onToggleFav={toggleFav}
                        index={i}
                      />
                    ))}
                  </div>
                )}

                {/* All deals section if not filtered */}
                {activeCategory === "All" &&
                  !searchQuery &&
                  allDeals.length > featured.length && (
                    <div className="mt-10">
                      <h3 className="text-xl font-bold mb-5">
                        All Deals{" "}
                        <span className="text-pink">({allDeals.length})</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {allDeals
                          .filter((p) => !p.isFeatured)
                          .map((product, i) => (
                            <ProductCard
                              key={product.id}
                              product={product}
                              isFav={favs.has(product.id)}
                              onToggleFav={toggleFav}
                              index={featured.length + i}
                            />
                          ))}
                      </div>
                    </div>
                  )}
              </div>

              {/* Sidebar */}
              <div className="lg:w-64 flex flex-col gap-6">
                <StoresSidebar />

                {/* Deal highlights */}
                <div className="bg-pink-soft rounded-2xl p-5 border border-pink/20">
                  <h3 className="font-bold text-foreground mb-3">
                    Why Alfaiz Affiliate?
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {[
                      "✅ Handpicked deals daily",
                      "✅ Up to 70% discount",
                      "✅ All top Indian stores",
                      "✅ 100% verified links",
                      "✅ Mobile friendly",
                    ].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrendingPinterest />
      </main>

      <Footer />
    </div>
  );
}
