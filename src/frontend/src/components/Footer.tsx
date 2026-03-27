import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Facebook,
  Heart,
  Instagram,
  Mail,
  Twitter,
  Youtube,
} from "lucide-react";
import { useState } from "react";

const SITE_MAP = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Admin Panel", href: "/admin" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const CATEGORIES_FOOTER = [
  "Fashion",
  "Electronics",
  "Beauty & Wellness",
  "Home & Decor",
  "Sports & Fitness",
  "Books & Stationery",
];

const SOCIAL_LINKS = [
  { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { Icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white mt-16">
      <div className="max-w-container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-lg">Alfaiz Affiliate</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              India's premium affiliate platform. Best deals from top stores —
              all curated for you.
            </p>
          </div>

          {/* Site Map */}
          <div>
            <h4 className="font-bold mb-3 text-pink">Site Map</h4>
            <ul className="space-y-2">
              {SITE_MAP.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-pink transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-3 text-pink">Categories</h4>
            <ul className="space-y-2">
              {CATEGORIES_FOOTER.map((cat) => (
                <li key={cat}>
                  <a
                    href={`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-white/60 hover:text-pink transition-colors"
                    data-ocid="footer.link"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow + Newsletter */}
          <div>
            <h4 className="font-bold mb-3 text-pink">Follow Us</h4>
            <div className="flex gap-3 mb-5">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-pink/20 hover:bg-pink flex items-center justify-center transition-colors"
                  data-ocid="footer.link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <h4 className="font-bold mb-2 text-pink text-sm">
              Get Deal Alerts
            </h4>
            <div className="flex gap-2">
              <Input
                placeholder="Your email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm h-9"
                data-ocid="footer.input"
              />
              <Button
                size="sm"
                className="bg-pink hover:bg-pink/90 text-white shrink-0 h-9"
                data-ocid="footer.submit_button"
              >
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <p>© {year} Alfaiz Affiliate. All rights reserved.</p>
          <p>
            Built with{" "}
            <Heart className="w-3.5 h-3.5 inline fill-pink text-pink" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
