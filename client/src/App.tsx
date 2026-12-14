import { Switch, Route } from "wouter";
import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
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
  const [location] = useLocation();
  const isPopNavigation = useRef(false);
  const routePositions = useRef(new Map<string, number>());

  useEffect(() => {
    const handlePopState = () => {
      isPopNavigation.current = true;
      const key = `${window.location.pathname}${window.location.search}`;
      const savedValue = window.sessionStorage.getItem(`scroll:${key}`);
      if (savedValue !== null) {
        const savedPosition = Number(savedValue);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            window.scrollTo({ top: savedPosition, left: 0, behavior: "auto" });
          });
          window.setTimeout(() => {
            window.scrollTo({ top: savedPosition, left: 0, behavior: "auto" });
          }, 100);
        });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const rememberPosition = () => {
      if (window.location.hash) return;
      const key = `${window.location.pathname}${window.location.search}`;
      routePositions.current.set(key, window.scrollY);
      window.sessionStorage.setItem(`scroll:${key}`, String(window.scrollY));
    };

    const rememberBeforeLinkNavigation = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="/"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (window.location.hash) return;
      const key = `${window.location.pathname}${window.location.search}`;
      routePositions.current.set(key, window.scrollY);
      window.sessionStorage.setItem(`scroll:${key}`, String(window.scrollY));
    };

    window.addEventListener("scroll", rememberPosition, { passive: true });
    document.addEventListener("click", rememberBeforeLinkNavigation, true);
    return () => {
      window.removeEventListener("scroll", rememberPosition);
      document.removeEventListener("click", rememberBeforeLinkNavigation, true);
    };
  }, []);

  useEffect(() => {
    return () => {
      const [routePath] = location.split(/[?#]/);
      if (routePath && !window.location.hash) {
        routePositions.current.set(routePath, window.scrollY);
        window.sessionStorage.setItem(`scroll:${routePath}`, String(window.scrollY));
      }
    };
  }, [location]);

  useEffect(() => {
    const hash = window.location.hash;
    const routeKey = `${window.location.pathname}${window.location.search}`;

    if (hash) {
      const frames: number[] = [];
      const scrollToHash = (attempt = 0) => {
        let id: string;
        try {
          id = decodeURIComponent(hash.slice(1));
        } catch {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
          isPopNavigation.current = false;
          return;
        }

        if (!id) {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
          isPopNavigation.current = false;
          return;
        }

        const element = document.getElementById(id);
        if (element) {
          const header = document.querySelector<HTMLElement>("[data-testid='header-navigation']");
          const headerOffset = header?.getBoundingClientRect().height ?? 0;
          const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - headerOffset - 16);
          window.scrollTo({ top, left: 0, behavior: "auto" });
        } else if (attempt < 4) {
          frames.push(window.requestAnimationFrame(() => scrollToHash(attempt + 1)));
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
        isPopNavigation.current = false;
      };

      frames.push(window.requestAnimationFrame(() => scrollToHash()));
      frames.push(window.requestAnimationFrame(() => window.requestAnimationFrame(() => scrollToHash())));
      return () => frames.forEach((frame) => window.cancelAnimationFrame(frame));
    }

    if (isPopNavigation.current) {
      const savedValue = routePositions.current.get(routeKey)
        ?? window.sessionStorage.getItem(`scroll:${routeKey}`);
      const savedPosition = savedValue !== undefined && savedValue !== null
        ? Number(savedValue)
        : undefined;
      isPopNavigation.current = false;
      if (savedPosition !== undefined) {
        const frame = window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            window.scrollTo({ top: savedPosition, left: 0, behavior: "auto" });
          });
          window.setTimeout(() => {
            window.scrollTo({ top: savedPosition, left: 0, behavior: "auto" });
          }, 50);
        });
        return () => window.cancelAnimationFrame(frame);
      }
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash) {
        if (!isPopNavigation.current) {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
        return;
      }

      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        return;
      }
      if (!id) return;

      const scrollToHash = (attempt = 0) => {
        const element = document.getElementById(id);
        if (element) {
          const header = document.querySelector<HTMLElement>("[data-testid='header-navigation']");
          const headerOffset = header?.getBoundingClientRect().height ?? 0;
          const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - headerOffset - 16);
          window.scrollTo({ top, left: 0, behavior: "auto" });
        } else if (attempt < 4) {
          window.requestAnimationFrame(() => scrollToHash(attempt + 1));
        }
      };

      window.requestAnimationFrame(() => scrollToHash());
    };

    window.addEventListener("hashchange", handleHashChange);
    if (window.location.hash) {
      handleHashChange();
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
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