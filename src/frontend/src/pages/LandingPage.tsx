import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Code2,
  DollarSign,
  Globe,
  Instagram,
  Linkedin,
  Menu,
  Play,
  Shield,
  Smartphone,
  Star,
  TrendingUp,
  Twitter,
  Users,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useActor } from "../hooks/useActor";

// ─── Click tracking ───────────────────────────────────────────────────────────
function useTrackClick() {
  const { actor } = useActor();
  return useCallback(async () => {
    if (actor) {
      try {
        await actor.incrementClicks();
      } catch {
        // silent
      }
    }
  }, [actor]);
}

// ─── Scroll animation hook ────────────────────────────────────────────────────
function useFadeInOnScroll() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── CTA Button ───────────────────────────────────────────────────────────────
interface CTAButtonProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "filled" | "outline";
  onClick?: () => void;
  "data-ocid"?: string;
}

function CTAButton({
  children,
  className = "",
  size = "md",
  variant = "filled",
  onClick,
  "data-ocid": ocid,
}: CTAButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-base",
    lg: "px-9 py-4 text-lg",
  };

  if (variant === "outline") {
    return (
      <button
        type="button"
        data-ocid={ocid}
        onClick={onClick}
        className={`rounded-full border border-cyan text-cyan font-semibold transition-all duration-200 hover:bg-cyan hover:text-navy-deeper hover:glow-cyan-sm ${sizeClasses[size]} ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={onClick}
      className={`rounded-full bg-cyan text-navy-deeper font-bold animate-pulse-glow transition-all duration-200 hover:shadow-glow-cyan-lg hover:scale-105 active:scale-95 flex items-center gap-2 ${sizeClasses[size]} ${className}`}
    >
      {children}
    </button>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav({ onCTAClick }: { onCTAClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Features", href: "#benefits" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-deeper/95 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-lg bg-cyan flex items-center justify-center shadow-glow-cyan">
            <Zap className="w-4 h-4 text-navy-deeper" fill="currentColor" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            Site<span className="text-cyan">Forge</span> AI
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-ocid="nav.link"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <CTAButton
            variant="outline"
            size="sm"
            onClick={onCTAClick}
            data-ocid="nav.secondary_button"
          >
            Log In
          </CTAButton>
          <CTAButton
            size="sm"
            onClick={onCTAClick}
            data-ocid="nav.primary_button"
          >
            Start Free Now
          </CTAButton>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.toggle"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-deeper/98 backdrop-blur-md border-b border-white/5"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-muted-foreground hover:text-foreground font-medium py-1"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-2 border-t border-white/5">
                <CTAButton
                  variant="outline"
                  size="sm"
                  onClick={onCTAClick}
                  data-ocid="nav.secondary_button"
                >
                  Log In
                </CTAButton>
                <CTAButton
                  size="sm"
                  onClick={onCTAClick}
                  data-ocid="nav.primary_button"
                >
                  Start Free Now <ArrowRight className="w-4 h-4" />
                </CTAButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero({ onCTAClick }: { onCTAClick: () => void }) {
  return (
    <section
      id="hero"
      className="hero-gradient min-h-screen flex items-center pt-16 overflow-hidden relative"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.9 0.18 198) 1px, transparent 1px), linear-gradient(90deg, oklch(0.9 0.18 198) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-cyan/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan/3 blur-3xl pointer-events-none" />

      <div className="max-w-container mx-auto px-6 py-24 w-full relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-sm text-cyan w-fit">
              <Zap className="w-3.5 h-3.5" fill="currentColor" />
              <span>AI-Powered Website Builder</span>
            </div>

            {/* H1 */}
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight">
              <span className="animated-gradient-text">
                Create a Professional Website in 60 Seconds
              </span>
              <span className="block text-muted-foreground mt-1">
                (No Coding Needed)
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Start your online journey and earn money using AI-powered tools.
              Perfect for students, freelancers, and side-hustlers.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <CTAButton
                size="lg"
                onClick={onCTAClick}
                data-ocid="hero.primary_button"
              >
                Start Free Now <ArrowRight className="w-5 h-5" />
              </CTAButton>
              <span className="text-sm text-muted-foreground">
                ⚡ Limited Free Access — Only for Next 500 Users
              </span>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-cyan" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-cyan" />
                Trusted by 12,450+ beginners
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-cyan" />
                Free forever plan
              </span>
            </div>
          </motion.div>

          {/* Right: Product Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="animate-float hidden lg:block"
          >
            <ProductMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Product Mockup ───────────────────────────────────────────────────────────
function ProductMockup() {
  return (
    <div className="relative">
      {/* Browser chrome */}
      <div className="rounded-2xl border border-white/10 bg-navy shadow-glow-cyan overflow-hidden">
        {/* Browser top bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-navy-deeper border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-3 rounded-md bg-white/5 border border-white/5 px-3 py-1 text-xs text-muted-foreground flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan/60" />
            myawesomesite.ai
          </div>
        </div>

        {/* Fake website content */}
        <div className="p-5 space-y-4">
          {/* Hero bar */}
          <div className="rounded-xl bg-cyan/10 border border-cyan/20 p-4 flex items-center justify-between">
            <div className="space-y-2">
              <div className="h-3 w-32 rounded bg-cyan/40" />
              <div className="h-2 w-48 rounded bg-white/10" />
              <div className="h-2 w-40 rounded bg-white/10" />
            </div>
            <div className="rounded-lg bg-cyan/20 border border-cyan/30 px-4 py-2">
              <div className="h-2.5 w-16 rounded bg-cyan/60" />
            </div>
          </div>

          {/* Cards row */}
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-lg bg-white/5 border border-white/5 p-3 space-y-2"
              >
                <div className="w-8 h-8 rounded-md bg-cyan/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-sm bg-cyan/60" />
                </div>
                <div className="h-2 w-full rounded bg-white/15" />
                <div className="h-2 w-3/4 rounded bg-white/8" />
              </div>
            ))}
          </div>

          {/* Typing indicator */}
          <div className="rounded-xl bg-white/3 border border-white/5 p-3 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan/20 flex items-center justify-center flex-shrink-0">
              <Zap className="w-4 h-4 text-cyan" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-4/5 rounded bg-white/10" />
              <div className="flex gap-1 pt-1">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-cyan/60 animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-cyan/60 animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-cyan/60 animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -bottom-4 -right-4 bg-navy-deeper border border-cyan/30 rounded-xl px-4 py-3 shadow-glow-cyan">
        <div className="text-xs text-muted-foreground">Website ready in</div>
        <div className="text-2xl font-black text-cyan">47s</div>
      </div>
      <div className="absolute -top-4 -left-4 bg-navy-deeper border border-cyan/20 rounded-xl px-4 py-3 shadow-card">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-medium">AI Building...</span>
        </div>
      </div>
    </div>
  );
}

// ─── Demo Section ─────────────────────────────────────────────────────────────
function DemoSection({ onCTAClick }: { onCTAClick: () => void }) {
  const ref = useFadeInOnScroll();
  const [playing, setPlaying] = useState(false);

  return (
    <section id="demo" className="bg-white py-24">
      <div className="max-w-container mx-auto px-6">
        <div ref={ref} className="fade-in-up text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0B1220] mb-4">
            Watch How It Works in
            <span className="text-[#0A2540]"> 47 Seconds</span>
          </h2>
          <p className="text-[#6B7280] text-lg">
            Just type your idea → AI builds your full website instantly
          </p>
        </div>

        {/* Video placeholder */}
        <div className="max-w-3xl mx-auto">
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl group"
            data-ocid="demo.canvas_target"
          >
            <div className="aspect-video bg-gradient-to-br from-[#071A2C] to-[#0A2540] flex items-center justify-center relative">
              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(#00F5FF 1px, transparent 1px), linear-gradient(90deg, #00F5FF 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Fake video content */}
              <div className="absolute inset-0 flex items-center justify-center p-10">
                <div className="w-full max-w-lg rounded-xl bg-white/5 border border-white/10 p-6 text-left">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-cyan/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-cyan" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">
                        SiteForge AI
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Building your website...
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-green-400">
                      <Check className="w-4 h-4" />
                      <span>Design generated</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-400">
                      <Check className="w-4 h-4" />
                      <span>Pages created</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-cyan">
                      <div className="w-4 h-4 border-2 border-cyan border-t-transparent rounded-full animate-spin" />
                      <span>Publishing to web...</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Play button */}
              {!playing && (
                <button
                  type="button"
                  className="relative z-10 w-20 h-20 rounded-full bg-cyan flex items-center justify-center shadow-glow-cyan group-hover:scale-110 transition-transform duration-200"
                  onClick={() => setPlaying(true)}
                  data-ocid="demo.primary_button"
                >
                  <Play className="w-8 h-8 text-navy-deeper fill-current ml-1" />
                </button>
              )}
              {playing && (
                <div className="relative z-10 text-center">
                  <div className="text-2xl font-bold text-cyan mb-2">
                    ▶ Demo Playing
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Just type your idea → AI builds your website
                  </p>
                </div>
              )}
            </div>
          </div>

          <p className="text-center text-muted-foreground mt-4 text-sm">
            Just type your idea → AI builds your full website instantly
          </p>

          <div className="text-center mt-8">
            <CTAButton onClick={onCTAClick} data-ocid="demo.primary_button">
              Try It Free Now <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Benefits ─────────────────────────────────────────────────────────────────
const benefits = [
  {
    icon: Code2,
    title: "No Coding Required",
    desc: "Build a professional site without writing a single line of code. Our AI handles everything.",
  },
  {
    icon: Clock,
    title: "Website Ready in 60 Seconds",
    desc: "Watch your complete, responsive website come to life in under a minute.",
  },
  {
    icon: Star,
    title: "Beginner-Friendly (Students Love It)",
    desc: "Designed for absolute beginners. Over 12,000 students have already launched their sites.",
  },
  {
    icon: Smartphone,
    title: "Fully Mobile Responsive",
    desc: "Every site looks perfect on any device — phones, tablets, and desktops.",
  },
  {
    icon: DollarSign,
    title: "Free to Start + Earn with Affiliate Links",
    desc: "Start for free and monetize instantly with built-in affiliate link support.",
  },
];

function Benefits({ onCTAClick }: { onCTAClick: () => void }) {
  const ref = useFadeInOnScroll();
  return (
    <section id="benefits" className="bg-white py-24">
      <div className="max-w-container mx-auto px-6">
        <div ref={ref} className="fade-in-up text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0B1220] mb-4">
            Built for Beginners Who Want to{" "}
            <span className="text-[#0A2540]">Earn Online</span>
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Everything you need to launch, grow, and monetize your online
            presence.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-hover rounded-2xl bg-[#0A2540] p-7 flex flex-col gap-4 group"
                data-ocid={`benefits.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl border border-cyan/30 bg-cyan/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-cyan" strokeWidth={1.5} />
                </div>
                <h3 className="font-bold text-white text-lg leading-snug">
                  {b.title}
                </h3>
                <p className="text-[#B7C3D0] text-sm leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <CTAButton onClick={onCTAClick} data-ocid="benefits.primary_button">
            Get Started Free <ArrowRight className="w-4 h-4" />
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
const steps = [
  {
    num: "01",
    icon: Users,
    title: "Sign up in 10 seconds",
    desc: "Create your free account instantly — no credit card, no setup hassle.",
  },
  {
    num: "02",
    icon: Globe,
    title: "Tell AI your idea",
    desc: "Describe your website in plain English. The AI understands exactly what you need.",
  },
  {
    num: "03",
    icon: TrendingUp,
    title: "Get your professional website instantly",
    desc: "Your complete, live website is ready in under 60 seconds. Publish with one click.",
  },
];

function HowItWorks({ onCTAClick }: { onCTAClick: () => void }) {
  const ref = useFadeInOnScroll();
  return (
    <section id="how-it-works" className="section-dark py-24">
      <div className="max-w-container mx-auto px-6">
        <div ref={ref} className="fade-in-up text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Launch in <span className="text-cyan">3 Simple Steps</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            No tutorials. No tech jargon. Just results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl bg-navy border border-white/8 p-8 flex flex-col gap-5 card-hover"
                data-ocid={`hiw.item.${i + 1}`}
              >
                {/* Step number */}
                <div className="text-6xl font-black text-cyan/10 absolute top-4 right-6 select-none">
                  {step.num}
                </div>

                <div className="w-14 h-14 rounded-2xl bg-cyan/15 border border-cyan/30 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-cyan" strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 text-cyan/30 hidden md:block" />
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <CTAButton onClick={onCTAClick} data-ocid="hiw.primary_button">
            Launch My Website <ArrowRight className="w-4 h-4" />
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

// ─── Comparison Table ─────────────────────────────────────────────────────────
const compRows = [
  {
    label: "Time to Launch",
    traditional: "2–4 weeks",
    siteforge: "60 seconds",
  },
  {
    label: "Cost",
    traditional: "₹50,000–₹2,00,000",
    siteforge: "Free to start",
  },
  {
    label: "Skills Needed",
    traditional: "HTML, CSS, JS, Design",
    siteforge: "None at all",
  },
  {
    label: "Effort Level",
    traditional: "Extremely high",
    siteforge: "Just type an idea",
  },
  {
    label: "Mobile Ready",
    traditional: "Manual optimization",
    siteforge: "Automatic",
  },
];

function ComparisonTable({ onCTAClick }: { onCTAClick: () => void }) {
  const ref = useFadeInOnScroll();
  return (
    <section className="section-dark py-24">
      <div className="max-w-container mx-auto px-6">
        <div ref={ref} className="fade-in-up text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Why <span className="text-cyan">SiteForge AI</span> Wins Every Time
          </h2>
          <p className="text-muted-foreground text-lg">
            See the difference for yourself
          </p>
        </div>

        <div
          className="max-w-2xl mx-auto rounded-2xl overflow-hidden border border-white/8 shadow-card"
          data-ocid="comparison.table"
        >
          {/* Header */}
          <div className="grid grid-cols-3 bg-cyan/15 border-b border-cyan/20">
            <div className="p-4 font-semibold text-muted-foreground">
              Feature
            </div>
            <div className="p-4 font-semibold text-center text-muted-foreground border-l border-white/8">
              Traditional Way
            </div>
            <div className="p-4 font-bold text-center text-cyan border-l border-cyan/20 bg-cyan/10">
              SiteForge AI ⚡
            </div>
          </div>

          {compRows.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-3 border-b border-white/5 last:border-0 ${
                i % 2 === 0 ? "bg-white/2" : "bg-transparent"
              }`}
            >
              <div className="p-4 text-sm font-medium">{row.label}</div>
              <div className="p-4 text-sm text-muted-foreground text-center border-l border-white/5 flex items-center justify-center gap-2">
                <span className="text-red-400">✗</span> {row.traditional}
              </div>
              <div className="p-4 text-sm font-semibold text-center border-l border-cyan/10 bg-cyan/5 flex items-center justify-center gap-2 text-cyan">
                <Check className="w-4 h-4 flex-shrink-0" /> {row.siteforge}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <CTAButton onClick={onCTAClick} data-ocid="comparison.primary_button">
            Start Free Now <ArrowRight className="w-4 h-4" />
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const testimonials = [
  {
    name: "Priya Sharma",
    role: "B.Tech Student, Delhi",
    avatar: "PS",
    earned: "₹12,500",
    text: "I was struggling to build a website for my blog. SiteForge AI built it in literally 47 seconds. I earned ₹12,500 in my first month from affiliate links!",
  },
  {
    name: "Rahul Verma",
    role: "Beginner Freelancer, Mumbai",
    avatar: "RV",
    earned: "3 clients",
    text: "Got 3 clients in just 2 weeks after launching my portfolio with SiteForge. I had zero coding knowledge. The AI did everything for me.",
  },
  {
    name: "Ananya Gupta",
    role: "Side-Hustler, Bangalore",
    avatar: "AG",
    earned: "₹8,200",
    text: "Made ₹8,200 extra while studying for my exams. Launched an affiliate review site in under 2 minutes. This tool is a game-changer!",
  },
];

function Testimonials() {
  const ref = useFadeInOnScroll();
  return (
    <section id="testimonials" className="bg-white py-24">
      <div className="max-w-container mx-auto px-6">
        <div ref={ref} className="fade-in-up text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0B1220] mb-4">
            What Our Users Are <span className="text-[#0A2540]">Saying</span>
          </h2>
          <p className="text-[#6B7280] text-lg">
            Real stories from real people who launched and earned
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-hover rounded-2xl bg-white border border-[#E5E7EB] p-7 flex flex-col gap-5 shadow-sm"
              data-ocid={`testimonials.item.${i + 1}`}
            >
              {/* Quote mark */}
              <div className="text-5xl font-black text-[#0A2540]/10 leading-none select-none">
                &ldquo;
              </div>
              <p className="text-[#374151] leading-relaxed text-sm">{t.text}</p>

              <div className="flex items-center gap-4 pt-2 border-t border-[#E5E7EB]">
                <div className="w-12 h-12 rounded-full bg-[#0A2540] flex items-center justify-center text-sm font-bold text-cyan flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-[#0B1220]">{t.name}</div>
                  <div className="text-sm text-[#6B7280]">{t.role}</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-xs text-[#6B7280]">Earned</div>
                  <div className="font-black text-green-600">{t.earned}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto text-center">
          {[
            { val: "12,450+", label: "Users" },
            { val: "47s", label: "Avg. build time" },
            { val: "₹25L+", label: "Earned by users" },
          ].map((s) => (
            <div
              key={s.label}
              className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E5E7EB]"
            >
              <div className="text-3xl font-black text-[#0A2540]">{s.val}</div>
              <div className="text-sm text-[#6B7280] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ──────────────────────────────────────────────────────────────
function CTASection({ onCTAClick }: { onCTAClick: () => void }) {
  const ref = useFadeInOnScroll();
  return (
    <section className="hero-gradient py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.9 0.18 198) 1px, transparent 1px), linear-gradient(90deg, oklch(0.9 0.18 198) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-container mx-auto px-6 relative">
        <div ref={ref} className="fade-in-up text-center max-w-2xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-black mb-5 leading-tight">
            Ready to Launch Your First{" "}
            <span className="text-cyan">Money-Making Website?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join 12,450+ beginners who are already earning online with SiteForge
            AI. No credit card. No coding. Just results.
          </p>
          <CTAButton
            size="lg"
            onClick={onCTAClick}
            data-ocid="cta.primary_button"
          >
            Start Free Now — No Credit Card Needed{" "}
            <ArrowRight className="w-5 h-5" />
          </CTAButton>
          <p className="mt-4 text-sm text-muted-foreground">
            ⚡ Limited Free Access — Only for Next 500 Users
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "Is it really free?",
    a: "Yes! SiteForge AI offers a genuinely free plan with everything you need to launch your first website. No hidden charges, no credit card required to start.",
  },
  {
    q: "Do I need coding experience?",
    a: "Absolutely not. SiteForge AI was built specifically for people with zero technical background. If you can type a sentence, you can build a website.",
  },
  {
    q: "Can I actually earn money with it?",
    a: "Yes! Thousands of users are already earning through affiliate marketing, freelancing, and selling services using their SiteForge websites. We have built-in affiliate link support to make monetization easy.",
  },
  {
    q: "How fast can I launch?",
    a: "Our average build time is 47 seconds. You can go from idea to live website in under 2 minutes — including publishing and getting a real URL.",
  },
  {
    q: "What kind of websites can I build?",
    a: "Portfolio sites, blogs, product review pages, landing pages, business websites, affiliate sites — you name it. SiteForge AI handles any type of website.",
  },
];

function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const ref = useFadeInOnScroll();

  return (
    <section id="faq" className="section-dark py-24">
      <div className="max-w-container mx-auto px-6">
        <div ref={ref} className="fade-in-up text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-cyan">Questions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Got questions? We have answers.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-3" data-ocid="faq.panel">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className="rounded-xl border border-white/8 bg-navy overflow-hidden"
              data-ocid={`faq.item.${i + 1}`}
            >
              <button
                type="button"
                className="w-full flex items-center justify-between p-5 text-left font-semibold hover:text-cyan transition-colors"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                data-ocid="faq.toggle"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-cyan flex-shrink-0 transition-transform duration-200 ${
                    openIdx === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openIdx === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-muted-foreground leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ onCTAClick }: { onCTAClick: () => void }) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const columns = [
    {
      title: "Product",
      links: ["Features", "How It Works", "Pricing", "Templates"],
    },
    {
      title: "Use Cases",
      links: [
        "Portfolio Sites",
        "Affiliate Pages",
        "Freelancer Sites",
        "Business Sites",
      ],
    },
    {
      title: "Support",
      links: ["Help Center", "Community", "Blog", "Contact Us"],
    },
    {
      title: "Company",
      links: [
        "About Us",
        "Privacy Policy",
        "Terms of Service",
        "Affiliate Program",
      ],
    },
  ];

  return (
    <footer className="bg-navy-deeper border-t border-white/5 pt-16 pb-8">
      <div className="max-w-container mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="/"
              className="flex items-center gap-2 mb-4"
              data-ocid="footer.link"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan flex items-center justify-center shadow-glow-cyan">
                <Zap className="w-4 h-4 text-navy-deeper" fill="currentColor" />
              </div>
              <span className="font-bold">
                Site<span className="text-cyan">Forge</span> AI
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              The fastest way to build a professional website. No coding needed.
            </p>
            <div className="flex gap-3">
              {(
                [
                  ["twitter", Twitter],
                  ["instagram", Instagram],
                  ["youtube", Youtube],
                  ["linkedin", Linkedin],
                ] as const
              ).map(([name, Icon]) => (
                <a
                  key={name}
                  href="/"
                  data-ocid="footer.link"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-cyan hover:border-cyan/40 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="/"
                      data-ocid="footer.link"
                      className="text-sm text-muted-foreground hover:text-cyan transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <div className="rounded-2xl bg-cyan/10 border border-cyan/20 p-8 mb-8 text-center">
          <p className="font-bold text-lg mb-1">
            Don't wait. Your first website is just 60 seconds away.
          </p>
          <p className="text-muted-foreground mb-5 text-sm">
            Join 12,450+ creators who launched with SiteForge AI today.
          </p>
          <CTAButton onClick={onCTAClick} data-ocid="footer.primary_button">
            Start Free Now <ArrowRight className="w-4 h-4" />
          </CTAButton>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground border-t border-white/5 pt-6">
          <span>© {year} SiteForge AI. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
export default function LandingPage() {
  const trackClick = useTrackClick();

  const handleCTA = useCallback(() => {
    trackClick();
    window.open("#", "_blank");
  }, [trackClick]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav onCTAClick={handleCTA} />
      <main>
        <Hero onCTAClick={handleCTA} />
        <DemoSection onCTAClick={handleCTA} />
        <Benefits onCTAClick={handleCTA} />
        <HowItWorks onCTAClick={handleCTA} />
        <ComparisonTable onCTAClick={handleCTA} />
        <Testimonials />
        <CTASection onCTAClick={handleCTA} />
        <FAQ />
      </main>
      <Footer onCTAClick={handleCTA} />
    </div>
  );
}
