import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Check, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "wouter";

const logoUrl = "/attached_assets/upcheck-logo.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setError(body?.error ?? "We couldn't subscribe you right now. Please try again later.");
        return;
      }
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
      return;
    }

    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail("");
    }, 3000);
  };

  return (
  <footer className="relative py-16 px-6 bg-site-gradient bg-card border-t" data-testid="footer">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <Link href="/" className="inline-block cursor-pointer hover:opacity-90 transition-opacity">
              <img src={logoUrl} alt="Upcheck" width={500} height={200} loading="lazy" decoding="async" className="h-8 w-auto mb-4" data-testid="img-footer-logo" />
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md" data-testid="text-footer-desc">
              Upcheck builds Neerani, the farm-management app for shrimp and fish producers, and Neero, the solar-powered pond sensor now in development.
            </p>
            <div className="mt-2">
              <h4 className="text-sm font-semibold mb-3" data-testid="text-footer-follow">Follow Us</h4>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/company/upcheck-india/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Upcheck on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  data-testid="link-social-linkedin"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/upcheck_india/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Upcheck on Instagram"
                  title="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  data-testid="link-social-instagram"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Instagram</span>
                </a>
                <a
                  href="https://x.com/utpl4tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Upcheck on X"
                  title="X"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  data-testid="link-social-x"
                >
                  <span className="text-[15px] font-bold leading-none" aria-hidden="true">X</span>
                  <span className="sr-only">X</span>
                </a>
                <a
                  href="https://youtube.com/@utpl-yt"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Upcheck on YouTube"
                  title="YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  data-testid="link-social-youtube"
                >
                  <Youtube className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">YouTube</span>
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4" data-testid="text-newsletter-title">
              Subscribe to Our Newsletter
            </h3>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <motion.div 
                className="flex-1 relative"
                whileFocus={{ scale: 1.02 }}
              >
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pr-10"
                  data-testid="input-newsletter-email"
                />
                {subscribed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <Check className="w-5 h-5 text-green-500" />
                  </motion.div>
                )}
              </motion.div>
              
              <Button 
                type="submit" 
                disabled={subscribed}
                data-testid="button-newsletter-subscribe"
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
              </Button>
            </form>
            
            {subscribed && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 0.5 }}
                  className="inline-block"
                >
                  🎉
                </motion.div>
                <span className="ml-2 text-sm text-green-500" data-testid="text-subscribe-success">
                  Thanks for subscribing!
                </span>
              </motion.div>
            )}
            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-semibold mb-3" data-testid="text-footer-product">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/products" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-features-footer">Products</a></li>
              <li><a href="/download" className="hover-elevate inline-block px-2 py-1 rounded text-primary font-medium" data-testid="link-app-download-footer">Mobile App (Download)</a></li>
              <li><a href="/pricing" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-pricing-footer">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3" data-testid="text-footer-company">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-about-footer">About</Link></li>
              <li><Link href="/welfare" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-welfare-footer">Welfare</Link></li>
              <li><Link href="/contact" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-contact-footer">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3" data-testid="text-footer-resources">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/resources" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-blog">Articles &amp; Guides</Link></li>
              <li><Link href="/participate/events" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-events-footer">Events</Link></li>
              <li><Link href="/contact" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-support">Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3" data-testid="text-footer-legal">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/privacy" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-privacy">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-terms">Terms of Service</Link></li>
              <li><Link href="/account-deletion" className="hover-elevate inline-block px-2 py-1 rounded" data-testid="link-account-deletion">Account & Data Deletion</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground space-y-1" data-testid="text-copyright">
          <p>© {new Date().getFullYear()} Upcheck Technologies Private Limited. All rights reserved.</p>
          <p>Chennai, Tamil Nadu, India · <a href="mailto:admin@upcheck.in" className="hover:text-primary underline underline-offset-2">admin@upcheck.in</a></p>
        </div>
      </div>
    </footer>
  );
}
