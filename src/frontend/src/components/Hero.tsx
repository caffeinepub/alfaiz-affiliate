import { motion } from "motion/react";
import { useEffect, useState } from "react";

function getTimeUntilMidnight() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = Math.floor((midnight.getTime() - now.getTime()) / 1000);
  const h = Math.floor(diff / 3600);
  const m = Math.floor((diff % 3600) / 60);
  const s = diff % 60;
  return { h, m, s };
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-foreground text-white w-12 h-12 rounded-lg flex items-center justify-center text-xl font-black tabular-nums">
        {String(value).padStart(2, "0")}
      </div>
      <span className="text-[10px] text-muted-foreground mt-1 uppercase tracking-wide font-semibold">
        {label}
      </span>
    </div>
  );
}

export function Hero() {
  const [time, setTime] = useState(getTimeUntilMidnight);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeUntilMidnight()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-background py-6" data-ocid="hero.section">
      <div className="max-w-container mx-auto px-4">
        {/* Hero card */}
        <div className="hero-gradient rounded-2xl overflow-hidden relative">
          <div className="flex flex-col md:flex-row items-center gap-6 p-8 md:p-12">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center md:text-left"
            >
              <span className="inline-block bg-pink text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
                Deal of the Season
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight mb-4">
                SHOP THE BEST
                <br />
                <span className="text-pink">AFFILIATE DEALS</span>
                <br />
                ALL IN ONE PLACE
              </h1>
              <p className="text-muted-foreground mb-6 max-w-md">
                Discover handpicked deals from Amazon, Flipkart, Myntra &
                Pinterest — up to 70% off!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <a
                  href="#deals"
                  className="inline-flex items-center justify-center gap-2 bg-pink text-white font-bold px-7 py-3 rounded-full hover:bg-pink/90 transition-colors shadow-md"
                  data-ocid="hero.primary_button"
                >
                  Shop Now
                </a>
                <a
                  href="#stores"
                  className="inline-flex items-center justify-center gap-2 bg-white text-foreground font-bold px-7 py-3 rounded-full border border-border hover:border-pink hover:text-pink transition-colors"
                  data-ocid="hero.secondary_button"
                >
                  Browse Stores
                </a>
              </div>

              {/* Store logos */}
              <div className="flex items-center gap-3 mt-6 justify-center md:justify-start flex-wrap">
                {["Amazon", "Flipkart", "Myntra", "Pinterest"].map((store) => (
                  <span
                    key={store}
                    className="text-xs font-bold px-3 py-1 rounded-full bg-white/80 shadow-xs border border-border"
                    style={{ color: storeColor(store) }}
                  >
                    {store}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-shrink-0 w-64 md:w-80 hidden md:block"
            >
              <img
                src="/assets/generated/hero-model.dim_500x600.png"
                alt="Fashion model"
                className="w-full h-auto object-cover rounded-xl shadow-lg"
              />
            </motion.div>
          </div>
        </div>

        {/* Deal of the Day countdown bar */}
        <div className="mt-4 bg-foreground text-white rounded-xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-pink font-bold text-lg">
              🔥 Deal of the Day
            </span>
            <span className="text-white/70 text-sm hidden sm:inline">
              Ends in:
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CountdownBox value={time.h} label="Hours" />
            <span className="text-white font-bold text-xl mb-3">:</span>
            <CountdownBox value={time.m} label="Mins" />
            <span className="text-white font-bold text-xl mb-3">:</span>
            <CountdownBox value={time.s} label="Secs" />
          </div>
          <div className="text-center sm:text-right">
            <p className="text-sm text-white/70">Today's Featured Offer</p>
            <p className="font-bold text-pink">Up to 67% OFF on Electronics!</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function storeColor(store: string): string {
  const map: Record<string, string> = {
    Amazon: "#FF9900",
    Flipkart: "#2874F0",
    Myntra: "#FF3F6C",
    Pinterest: "#E60023",
  };
  return map[store] ?? "#111";
}
