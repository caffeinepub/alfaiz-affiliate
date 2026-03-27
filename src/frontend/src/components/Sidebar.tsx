import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Clock, Filter, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { CATEGORIES, STORES } from "../data/sampleProducts";

interface Filters {
  categories: string[];
  stores: string[];
  discounts: number[];
  priceRange: [number, number];
}

interface SidebarProps {
  filters: Filters;
  onFiltersChange: (f: Filters) => void;
}

const DISCOUNT_OPTIONS = [
  { label: "10%+ OFF", value: 10 },
  { label: "20%+ OFF", value: 20 },
  { label: "30%+ OFF", value: 30 },
  { label: "50%+ OFF", value: 50 },
];

function useCountdown(target: Date) {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      setTimeLeft({
        h: Math.floor(diff / 3_600_000),
        m: Math.floor((diff % 3_600_000) / 60_000),
        s: Math.floor((diff % 60_000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return timeLeft;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Sidebar({ filters, onFiltersChange }: SidebarProps) {
  const target = new Date();
  target.setHours(23, 59, 59, 999);
  const { h, m, s } = useCountdown(target);

  const toggle = <K extends keyof Filters>(key: K, val: string | number) => {
    const arr = filters[key] as (string | number)[];
    const next = arr.includes(val as never)
      ? arr.filter((x) => x !== val)
      : [...arr, val];
    onFiltersChange({ ...filters, [key]: next } as Filters);
  };

  const clearAll = () =>
    onFiltersChange({
      categories: [],
      stores: [],
      discounts: [],
      priceRange: [0, 200000],
    });

  const hasFilters =
    filters.categories.length > 0 ||
    filters.stores.length > 0 ||
    filters.discounts.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 200000;

  return (
    <aside className="w-full space-y-5" aria-label="Product filters">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" />
          FILTERS
        </h2>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-primary hover:underline"
            data-ocid="sidebar.cancel_button"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="bg-card border border-border rounded-xl p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Categories
        </h3>
        <div className="space-y-2">
          {CATEGORIES.filter((c) => c !== "All").map((cat) => (
            <div key={cat} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${cat}`}
                checked={filters.categories.includes(cat)}
                onCheckedChange={() => toggle("categories", cat)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                data-ocid="sidebar.checkbox"
              />
              <Label
                htmlFor={`cat-${cat}`}
                className="text-sm text-foreground cursor-pointer"
              >
                {cat}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Stores
        </h3>
        <div className="space-y-2">
          {STORES.map((store) => (
            <div key={store.name} className="flex items-center gap-2">
              <Checkbox
                id={`store-${store.name}`}
                checked={filters.stores.includes(store.name)}
                onCheckedChange={() => toggle("stores", store.name)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                data-ocid="sidebar.checkbox"
              />
              <Label
                htmlFor={`store-${store.name}`}
                className="text-sm text-foreground cursor-pointer flex items-center gap-2"
              >
                {store.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Discount
        </h3>
        <div className="space-y-2">
          {DISCOUNT_OPTIONS.map((opt) => (
            <div key={opt.value} className="flex items-center gap-2">
              <Checkbox
                id={`disc-${opt.value}`}
                checked={filters.discounts.includes(opt.value)}
                onCheckedChange={() => toggle("discounts", opt.value)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                data-ocid="sidebar.checkbox"
              />
              <Label
                htmlFor={`disc-${opt.value}`}
                className="text-sm text-foreground cursor-pointer"
              >
                {opt.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Price Range
        </h3>
        <Slider
          min={0}
          max={200000}
          step={1000}
          value={filters.priceRange}
          onValueChange={(v) =>
            onFiltersChange({ ...filters, priceRange: [v[0], v[1]] })
          }
          className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary"
          data-ocid="sidebar.toggle"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>₹{filters.priceRange[0].toLocaleString()}</span>
          <span>₹{filters.priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px oklch(0.59 0.24 5 / 0.3)",
            "0 0 40px oklch(0.59 0.24 5 / 0.5)",
            "0 0 20px oklch(0.59 0.24 5 / 0.3)",
          ],
        }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="bg-pink-soft border border-pink/30 rounded-xl p-4 space-y-3"
      >
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-pink" fill="currentColor" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-pink">
            DEAL OF THE HOUR
          </h3>
        </div>
        <p className="text-sm text-foreground font-semibold">
          Boat Airdopes 141 Earbuds
        </p>
        <p className="text-lg font-bold text-pink">
          ₹999{" "}
          <span className="text-sm line-through text-muted-foreground">
            ₹2,999
          </span>
        </p>
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Ends in:</span>
          <div className="flex gap-1 font-mono text-xs font-bold">
            <span className="bg-white px-1.5 py-0.5 rounded text-pink">
              {pad(h)}
            </span>
            <span className="text-pink">:</span>
            <span className="bg-white px-1.5 py-0.5 rounded text-pink">
              {pad(m)}
            </span>
            <span className="text-pink">:</span>
            <span className="bg-white px-1.5 py-0.5 rounded text-pink">
              {pad(s)}
            </span>
          </div>
        </div>
        <Button
          size="sm"
          className="w-full bg-pink text-white hover:bg-pink/90 uppercase text-xs font-bold"
          onClick={() =>
            window.open(
              "https://www.amazon.in/dp/B0BQ8XM8J4",
              "_blank",
              "noopener,noreferrer",
            )
          }
          data-ocid="sidebar.primary_button"
        >
          GRAB THIS DEAL
        </Button>
      </motion.div>
    </aside>
  );
}
