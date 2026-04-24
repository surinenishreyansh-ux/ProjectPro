import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarClock, Camera, CheckCircle2, Eye, FolderKanban, Image as ImageIcon, Layers3, Sparkles, UploadCloud, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function Section({ children, className = "" }) {
  return <section className={`relative w-full px-6 ${className}`}>{children}</section>;
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MetricCard({ value, label }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <div className="text-3xl font-black tracking-tight text-white md:text-4xl">{value}</div>
      <div className="mt-2 text-sm uppercase tracking-[0.22em] text-white/55">{label}</div>
    </div>
  );
}

function FeatureTile({ icon: Icon, title, text }) {
  return (
    <div className="group rounded-[30px] border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-[#d2ff00]/50 hover:bg-white/10">
      <div className="mb-5 inline-flex rounded-2xl bg-[#d2ff00] p-3 text-[#111112]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-bold tracking-tight text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-white/65">{text}</p>
    </div>
  );
}

function ScrollBand() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leftY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-60, 120]);

  return (
    <Section className="py-28 bg-[#111112]">
      <div ref={ref} className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-12">
        <motion.div style={{ y: leftY }} className="md:col-span-7 rounded-[34px] border border-white/10 bg-[#1a1a1c] p-8 md:p-12">
          <div className="text-sm uppercase tracking-[0.28em] text-[#d2ff00]">01 // Studio Workspace</div>
          <h2 className="mt-4 max-w-xl text-4xl font-black uppercase leading-none tracking-tight text-white md:text-6xl">
            Run the whole studio from one place.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Manage bookings, track schedules, upload galleries, follow delivery deadlines, and handle client selection without switching between WhatsApp, Drive, and spreadsheets.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <MetricCard value="24/7" label="booking intake" />
            <MetricCard value="1 app" label="single workflow" />
            <MetricCard value="AI" label="sorting support" />
          </div>
        </motion.div>

        <motion.div style={{ y: rightY }} className="md:col-span-5 rounded-[34px] bg-[#d2ff00] p-8 text-[#111112] md:p-12">
          <div className="text-sm uppercase tracking-[0.28em]">02 // Client Flow</div>
          <div className="mt-6 space-y-5">
            {[
              "Client books a shoot",
              "Studio confirms time slot",
              "Photos are uploaded",
              "AI cleans and sorts media",
              "Client previews and selects",
            ].map((item, i) => (
              <div key={item} className="flex items-start gap-4 border-b border-black/10 pb-4 last:border-b-0">
                <div className="text-2xl font-black">0{i + 1}</div>
                <p className="pt-1 text-base font-medium leading-7">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function StickyStory() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.96]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <Section className="bg-[#111112] py-10">
      <div ref={ref} className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-24 py-10 lg:py-24">
          {[
            {
              step: "03 // Booking",
              title: "Studios manage time without double bookings.",
              text: "Clients send requests with event type, budget, location, and time. Studios get a clean view of availability and can accept or reschedule quickly.",
            },
            {
              step: "04 // AI Assist",
              title: "Blur detection, duplicate cleanup, and best-shot selection.",
              text: "After upload, the workspace highlights weak shots, groups similar frames, and suggests the strongest photos first so the studio saves hours.",
            },
            {
              step: "05 // Delivery",
              title: "Clients see only what matters and select faster.",
              text: "A clean gallery experience lets clients preview media, mark favorites, and follow delivery deadlines without repeatedly messaging the studio.",
            },
          ].map((item) => (
            <Reveal key={item.step}>
              <div className="max-w-xl">
                <div className="text-sm uppercase tracking-[0.28em] text-[#d2ff00]">{item.step}</div>
                <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-5 text-base leading-8 text-white/65 md:text-lg">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="relative min-h-[70vh] lg:min-h-[140vh]">
          <div className="sticky top-8 flex min-h-[70vh] items-center justify-center">
            <motion.div
              style={{ scale, rotate }}
              className="relative w-full max-w-[520px] rounded-[36px] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
            >
              <div className="rounded-[30px] border border-white/10 bg-[#151517] p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="text-sm uppercase tracking-[0.22em] text-[#d2ff00]">FrameDesk</div>
                    <div className="mt-2 text-2xl font-black tracking-tight text-white">Studio Workspace</div>
                  </div>
                  <div className="rounded-2xl bg-[#d2ff00] px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#111112]">
                    Live
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.24em] text-white/45">Today</div>
                    <div className="mt-2 text-3xl font-black text-white">04</div>
                    <div className="mt-1 text-sm text-white/60">bookings</div>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-[0.24em] text-white/45">Pending</div>
                    <div className="mt-2 text-3xl font-black text-white">86</div>
                    <div className="mt-1 text-sm text-white/60">photos to review</div>
                  </div>
                </div>

                <div className="mt-5 rounded-[28px] bg-white p-4 text-[#111112]">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-[0.22em] text-black/45">Next shoot</div>
                      <div className="mt-1 text-lg font-black">Akhil Wedding</div>
                    </div>
                    <CalendarClock className="h-5 w-5" />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-black/5 p-3">May 12 · 10:00 AM</div>
                    <div className="rounded-2xl bg-black/5 p-3">Hyderabad</div>
                  </div>
                </div>

                <div className="mt-5 rounded-[28px] border border-dashed border-white/15 p-4">
                  <div className="flex items-center gap-3 text-white">
                    <UploadCloud className="h-5 w-5 text-[#d2ff00]" />
                    <span className="font-semibold">Upload batch completed</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {[
                      ["Blurry frames flagged", "18"],
                      ["Duplicates grouped", "27"],
                      ["Best shots suggested", "42"],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/70">
                        <span>{label}</span>
                        <span className="font-black text-white">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#111112] font-sans text-white selection:bg-[#d2ff00] selection:text-[#111112]">
      <Section className="overflow-hidden bg-[#111112] pt-2 md:pt-4">
        
      </Section>

      <Section className="overflow-hidden bg-[#111112] pt-2 md:pt-4">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-14 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="text-sm uppercase tracking-[0.32em] text-[#d2ff00]">Photography workflow, rebuilt</div>
              <h1 className="mt-6 text-6xl font-black uppercase leading-[0.92] tracking-[-0.05em] text-white md:text-8xl lg:text-[10rem]">
                Built for the studio.
              </h1>
              <h1 className="text-6xl font-black uppercase leading-[0.92] tracking-[-0.05em] text-[#d2ff00] md:text-8xl lg:text-[10rem]">
                Ready for the client.
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-xl md:leading-9">
                FrameDesk gives photography studios one workspace for booking, scheduling, uploads, delivery, and client selection — with AI that removes bad photos and surfaces the best ones first.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button className="group inline-flex items-center gap-3 rounded-full bg-[#d2ff00] px-6 py-4 text-sm font-black uppercase tracking-[0.22em] text-[#111112] transition-transform hover:scale-[1.02]">
                  Start building
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button className="rounded-full border border-white/15 px-6 py-4 text-sm font-black uppercase tracking-[0.22em] text-white/80 transition-colors hover:border-white/35 hover:text-white">
                  View workflow
                </button>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-4">
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 1.5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-[36px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
            >
              <div className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-[#d2ff00]/30 blur-3xl" />
              <div className="absolute -bottom-6 right-0 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
              <div className="relative rounded-[30px] bg-[#171719] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.26em] text-white/45">Today’s flow</div>
                    <div className="mt-2 text-xl font-black">Studio Pulse</div>
                  </div>
                  <Sparkles className="h-5 w-5 text-[#d2ff00]" />
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    [Users, "3 booking requests"],
                    [CalendarClock, "2 shoots scheduled"],
                    [UploadCloud, "1 gallery uploaded"],
                    [CheckCircle2, "delivery deadline tracked"],
                  ].map(([Icon, text]) => (
                    <div key={text} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/80">
                      <Icon className="h-4 w-4 text-[#d2ff00]" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      <ScrollBand />

      <Section className="bg-[#111112] py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="text-sm uppercase tracking-[0.3em] text-[#d2ff00]">06 // Core modules</div>
            <h2 className="mt-4 max-w-3xl text-4xl font-black uppercase leading-none tracking-tight text-white md:text-6xl">
              One workspace. Every moving part.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            <FeatureTile icon={FolderKanban} title="Bookings" text="Clients request shoots, studios review them, and all event details stay in one place." />
            <FeatureTile icon={CalendarClock} title="Scheduling" text="Studios manage availability, avoid clashes, and keep every shoot on a reliable timeline." />
            <FeatureTile icon={ImageIcon} title="Delivery" text="Upload galleries, track deadlines, and let clients preview, select, and download without confusion." />
            <FeatureTile icon={Layers3} title="AI Assist" text="Flag blurry frames, group duplicates, recommend top shots, and organize faces for faster client selection." />
          </div>
        </div>
      </Section>

      <StickyStory />

      <Section className="bg-[#111112] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-5 rounded-[34px] bg-[#d2ff00] p-8 text-[#111112] md:p-12">
            <div className="text-sm uppercase tracking-[0.28em]">07 // Why it matters</div>
            <h3 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight md:text-5xl">
              Less manual work. Better studio control.
            </h3>
            <p className="mt-6 text-base leading-8 text-black/75 md:text-lg">
              FrameDesk is meant to help studios run smoother every day — not just look good in a demo. It reduces repetitive tasks and keeps every client interaction traceable.
            </p>
          </Reveal>

          <Reveal className="md:col-span-7 rounded-[34px] border border-white/10 bg-white/5 p-8 md:p-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                "Track bookings and schedules in one dashboard",
                "Set deadlines so clients stop asking repeatedly",
                "Clean uploaded media before delivery",
                "Let clients select photos without back-and-forth",
              ].map((line) => (
                <div key={line} className="flex items-start gap-3 rounded-3xl border border-white/10 bg-black/20 p-4">
                  <Eye className="mt-1 h-5 w-5 text-[#d2ff00]" />
                  <p className="text-sm leading-7 text-white/75">{line}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
