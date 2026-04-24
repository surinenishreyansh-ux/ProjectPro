import React from "react";
import { motion } from "framer-motion";
import {
  UserPlus,
  CalendarCheck,
  Upload,
  Brain,
  Users,
  Download,
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Client Books a Studio",
    description:
      "Clients browse studios, compare pricing, and book a photoshoot based on availability.",
  },
  {
    icon: CalendarCheck,
    title: "Studio Manages Schedule",
    description:
      "Studios accept bookings, manage time slots, and avoid conflicts using the scheduling system.",
  },
  {
    icon: Upload,
    title: "Photos are Uploaded",
    description:
      "After the shoot, studios upload all images and videos to the platform.",
  },
  {
    icon: Brain,
    title: "AI Processes Media",
    description:
      "AI removes blurry photos, eliminates duplicates, selects the best shots, and groups by faces.",
  },
  {
    icon: Users,
    title: "Client Selects Photos",
    description:
      "Clients easily view their gallery and select their favorite images without confusion.",
  },
  {
    icon: Download,
    title: "Delivery & Download",
    description:
      "Final selected photos are delivered, and clients can download them in high quality.",
  },
];

export default function Workflow() {
  return (
    <div className="min-h-screen bg-[#111112] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-[#d2ff00]">
            Workflow
          </p>

          <h1 className="mt-4 text-5xl font-black uppercase leading-none tracking-tight md:text-7xl">
            How the platform
            <span className="block text-[#d2ff00]">works step by step</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-white/65 md:text-lg">
            FrameDesk connects clients and studios in one seamless workflow —
            from booking to final delivery. Every step is designed to reduce
            confusion, save time, and improve the overall experience.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                className="rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:border-[#d2ff00]/40 hover:bg-white/10"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-[#d2ff00] p-3 text-[#111112]">
                  <Icon className="h-5 w-5" />
                </div>

                <h2 className="text-2xl font-bold tracking-tight">
                  {step.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {step.description}
                </p>

                <div className="mt-6 text-sm font-black text-[#d2ff00]">
                  Step {index + 1}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom explanation */}
        <div className="mt-20 rounded-[34px] border border-white/10 bg-[#1a1a1c] p-8 md:p-10">
          <h3 className="text-2xl font-black uppercase tracking-tight">
            Why this workflow matters
          </h3>

          <p className="mt-6 max-w-4xl text-base leading-8 text-white/65">
            Currently, photography workflows are fragmented across WhatsApp,
            Google Drive, and manual coordination. This leads to delays,
            confusion, and poor client experience. FrameDesk brings everything
            into one unified system, making the process faster, cleaner, and
            more professional for both studios and clients.
          </p>
        </div>

      </div>
    </div>
  );
}