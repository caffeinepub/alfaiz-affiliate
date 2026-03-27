import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  favCount: number;
}

const NAV_LINKS = [
  { label: "Fashion", href: "#fashion" },
  { label: "Tech", href: "#electronics" },
  { label: "Home", href: "#home" },
  { label: "Beauty", href: "#beauty" },
  { label: "Deals", href: "#deals" },
  { label: "Top Stores", href: "#stores" },
  { label: "Blog", href: "#blog" },
];

export function Header({ searchQuery, onSearchChange, favCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Promo strip */}
      <div className="bg-pink text-white text-center text-xs py-2 px-4 font-semibold tracking-wider">
        🎉 PREMIUM AFFILIATE PLATFORM — Best Deals from Amazon, Flipkart, Myntra
        & Pinterest!
      </div>

      {/* Main header */}
      <div className="max-w-container mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <a href="/" className="flex-shrink-0" data-ocid="header.link">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-pink flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-xl text-foreground">
              Alfaiz <span className="text-pink">Affiliate</span>
            </span>
          </div>
        </a>

        {/* Search */}
        <div className="flex-1 max-w-xl mx-auto hidden sm:flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products, brands and more..."
              className="pl-10 rounded-full border-border focus-visible:ring-pink"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              data-ocid="header.search_input"
            />
          </div>
          <Button
            size="sm"
            className="rounded-full bg-pink hover:bg-pink/90 text-white"
            data-ocid="header.primary_button"
          >
            Search
          </Button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            className="p-2 hover:text-pink transition-colors hidden sm:flex"
            data-ocid="header.toggle"
          >
            <User className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="p-2 hover:text-pink transition-colors relative hidden sm:flex"
            data-ocid="header.secondary_button"
          >
            <Heart className="w-5 h-5" />
            {favCount > 0 && (
              <Badge className="absolute -top-1 -right-1 w-4 h-4 p-0 flex items-center justify-center text-[10px] bg-pink text-white rounded-full">
                {favCount}
              </Badge>
            )}
          </button>
          <button
            type="button"
            className="sm:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="header.toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Category nav */}
      <nav className="border-t border-border hidden sm:block">
        <div className="max-w-container mx-auto px-4">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block px-4 py-2.5 text-sm font-semibold text-foreground hover:text-pink transition-colors border-b-2 border-transparent hover:border-pink"
                  data-ocid="header.link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden border-t border-border bg-white px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-10 rounded-full"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>
          <ul className="flex flex-wrap gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-foreground hover:text-pink"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
