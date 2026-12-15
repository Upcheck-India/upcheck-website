import { Switch, Route } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { Analytics } from "@vercel/analytics/react";
import RouteMeta from "@/components/RouteMeta";
import Home from "@/pages/home";
import About from "@/pages/about";
import Resources from "@/pages/resources";
import Article from "@/pages/article";
import Products from "@/pages/products";
import Technology from "@/pages/technology";
import Pricing from "@/pages/pricing";
import Welfare from "@/pages/welfare";
import Feedback from "@/pages/feedback";
import Survey from "@/pages/survey";
import Events from "@/pages/events";
import EventDetail from "@/pages/event-detail";
import Contact from "@/pages/contact";
import Download from "@/pages/download";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import AccountDeletion from "@/pages/account-deletion";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/resources" component={Resources} />
      <Route path="/resources/:id" component={Article} />
      <Route path="/products" component={Products} />
      <Route path="/technology" component={Technology} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/welfare" component={Welfare} />
      <Route path="/download" component={Download} />
      <Route path="/app" component={Download} />
      <Route path="/feedback" component={Feedback} />
      <Route path="/participate/survey" component={Survey} />
      <Route path="/events" component={Events} />
      <Route path="/events/:slug" component={EventDetail} />
      <Route path="/participate/events" component={Events} />
      <Route path="/participate/events/:slug" component={EventDetail} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/account-deletion" component={AccountDeletion} />
      <Route component={NotFound} />
    </Switch>
  );
}

function ScrollManager() {
  useEffect(() => {
    let frame = 0;

    // Wouter emits pushState and replaceState for in-app links. Leave plain
    // Back/Forward entries to the browser's per-entry scroll restoration.
    const navigate = (event?: Event) => {
      cancelAnimationFrame(frame);
      const { hash } = window.location;
      if (!hash && (event?.type === "popstate" || event?.type === "hashchange")) return;

      let id = "";
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        // Malformed fragments use the same top-of-page fallback as missing IDs.
      }

      const position = (attempt = 0) => {
        const target = id ? document.getElementById(id) : null;
        if (id && !target && attempt < 4) {
          frame = requestAnimationFrame(() => position(attempt + 1));
          return;
        }

        let top = 0;
        if (target) {
          const header = document.querySelector("[data-testid='header-navigation']");
          const offset = (header?.getBoundingClientRect().height ?? 0) + 16;
          // Measure layout without the temporary transforms used by section reveals.
          for (let node: Element | null = target; node instanceof HTMLElement; node = node.offsetParent) {
            top += node.offsetTop;
          }
          top = Math.max(0, top - offset);
        }
        window.scrollTo({ top, left: 0, behavior: "instant" });
      };

      frame = requestAnimationFrame(() => position());
    };

    const events = ["pushState", "replaceState", "popstate", "hashchange"];
    events.forEach((type) => window.addEventListener(type, navigate));
    if (window.location.hash) navigate();
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((type) => window.removeEventListener(type, navigate));
    };
  }, []);

  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <RouteMeta />
            <ScrollManager />
            <Analytics />
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
