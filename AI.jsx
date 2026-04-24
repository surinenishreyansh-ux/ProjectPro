import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  ScanSearch,
  Images,
  Sparkles,
  Users,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "Blur Detection",
    description:
      "Automatically identifies blurry photos so studios can avoid wasting time sorting weak shots manually.",
  },
  {
    icon: Images,
    title: "Duplicate Removal",
    description:
      "Groups repeated or highly similar shots and helps keep only the strongest version for delivery.",
  },
  {
    icon: Sparkles,
    title: "Best Photo Selection",
    description:
      "Highlights the best images from a batch based on quality, clarity, and overall visual appeal.",
  },
  {
    icon: Users,
    title: "Face Grouping",
    description:
      "Clusters photos by people so clients can quickly find their own pictures from large galleries.",
  },
  {
    icon: CalendarDays,
    title: "Schedule Recommendations",
    description:
      "Suggests better booking slots, helps avoid schedule clashes, and supports smarter studio planning.",
  },
];

export default function AI() {
  return (
    <div className="min-h-screen bg-[#111112] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#d2ff00]">
            AI Features
          </p>

          <h1 className="mt-4 text-5xl font-black uppercase leading-none tracking-tight md:text-7xl">
            Smart tools for
            <span className="block text-[#d2ff00]">faster studio workflow</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-white/65 md:text-lg">
            FrameDesk uses AI to reduce manual work for photography studios.
            Instead of spending hours sorting and cleaning large galleries,
            studios can rely on intelligent automation to organize, filter, and
            surface the best media faster. In addition to image processing, AI
            can also support studio scheduling by recommending better booking
            slots and reducing time conflicts.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-[#d2ff00]/40 hover:bg-white/10"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-[#d2ff00] p-3 text-[#111112]">
                  <Icon className="h-5 w-5" />
                </div>

                <h2 className="text-2xl font-bold tracking-tight">
                  {feature.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-[34px] border border-white/10 bg-[#1a1a1c] p-8 md:p-10"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#d2ff00] p-3 text-[#111112]">
                <Brain className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight">
                Why AI matters
              </h3>
            </div>

            <p className="mt-6 text-base leading-8 text-white/65">
              Studios often manage hundreds or even thousands of photos for a
              single event. Manual sorting takes time, increases fatigue, and
              slows delivery. Our AI layer reduces repetitive work and lets
              photographers focus on creative decisions instead of routine
              cleanup. It can also support planning by recommending smarter
              scheduling choices for upcoming shoots.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Saves time during upload and review",
                "Improves delivery speed for clients",
                "Makes large event galleries easier to manage",
                "Supports smarter schedule planning",
                "Creates a more professional workflow for studios",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#d2ff00]" />
                  <p className="text-sm leading-7 text-white/75">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="rounded-[34px] bg-[#d2ff00] p-8 text-[#111112] md:p-10"
          >
            <p className="text-sm uppercase tracking-[0.3em]">AI Workflow</p>

            <h3 className="mt-4 text-3xl font-black uppercase leading-tight tracking-tight md:text-5xl">
              Upload. Analyze. Organize. Deliver.
            </h3>

            <div className="mt-8 space-y-5">
              {[
                "Studio uploads event photos",
                "AI detects blurry and duplicate images",
                "Best shots are surfaced first",
                "Photos are grouped by faces",
                "AI can recommend better booking slots",
                "Client gets a cleaner, easier gallery experience",
              ].map((step, i) => (
                <div
                  key={step}
                  className="flex items-start gap-4 border-b border-black/10 pb-4 last:border-b-0"
                >
                  <div className="text-2xl font-black">0{i + 1}</div>
                  <p className="pt-1 text-base font-medium leading-7">{step}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}