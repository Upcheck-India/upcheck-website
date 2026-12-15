import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { FaAndroid, FaGooglePlay } from "react-icons/fa";
import { APP_CONFIG } from "@/config/app-status";

const appScreenImg = "/attached_assets/upcheck-farm-app.jpg";

export default function AppSection() {
  return (
    <section 
      className="relative py-10 md:py-14 px-6 bg-gradient-to-r from-[#00C9E4] via-[#0089C7] to-[#0067B1] text-white overflow-hidden" 
      data-testid="section-app-showcase"
    >
      {/* Subtle Background Lighting & Water Ripple Overlays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent_60%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-70" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-cyan-300/20 blur-[100px]" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-5xl mx-auto">
          
          {/* LEFT COLUMN: Narrative & App Actions */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Story Eyebrow Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white text-[10px] font-extrabold tracking-wider uppercase backdrop-blur-md shadow-xs">
                <FaAndroid className="w-3.5 h-3.5 text-[#3DDC84]" />
                <span>NEERANI APP</span>
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.15] text-white drop-shadow-sm">
                Neerani — Your farm, in one place.
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed font-medium max-w-xl">
                Manage pond records, feeding, crop health, farm operations and decisions from your phone. Neerani keeps the daily farm record together and works offline at the pond bank.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/95 font-medium">
              <li>Water, feed and mortality logs</li>
              <li>Tasks, inventory and finance</li>
              <li>Offline logging and later sync</li>
              <li>Health, exports and role-based access</li>
            </ul>

            {/* Action Buttons Row */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              {/* Google Play download */}
                <Button
                  asChild
                  size="lg" 
                  className="h-12 px-6 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs sm:text-sm gap-3 shadow-xl shadow-black/20 hover:scale-105 active:scale-95 transition-all border-none"
                  data-testid="btn-get-neerani-google-play"
                >
                <a
                  href={APP_CONFIG.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGooglePlay className="w-5 h-5 text-[#0067B1]" />
                  <div className="text-left">
                    <div className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold leading-none">
                      GET IT ON
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-950 leading-tight">
                      Google Play
                    </div>
                  </div>
                </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 px-6 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-xs sm:text-sm gap-2 backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 transition-all"
                  data-testid="btn-view-neerani-product"
                >
                <Link href="/products">
                  <span>Explore Neerani</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                </Button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Realistic Smartphone Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.92, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            {/* Ambient Back Glow */}
            <div className="absolute w-72 h-72 rounded-full bg-cyan-300/30 blur-[80px] pointer-events-none" />

            {/* Phone Frame */}
            <div 
              className="relative h-[460px] sm:h-[500px] aspect-[9/19] rounded-[42px] bg-slate-950 p-2.5 shadow-2xl border-[4px] border-slate-700 ring-1 ring-white/20 flex flex-col justify-between overflow-hidden group"
              style={{
                boxShadow: "0 25px 60px -12px rgba(0, 0, 0, 0.6), 0 0 35px rgba(0, 201, 228, 0.3)",
              }}
            >
              {/* Glass Glare */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none z-20 rounded-[38px]" />

              {/* Top Camera Notch */}
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-30 flex items-center justify-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-800" />
                <div className="w-1 h-1 rounded-full bg-blue-900/80" />
              </div>

              {/* App Screen Content */}
              <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-white shadow-inner flex flex-col">
                <img
                  src={appScreenImg}
                  alt="Neerani app dashboard showing demo aquaculture data"
                  width={484}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top select-none pointer-events-none group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              {/* Bottom Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/40 rounded-full z-30" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
