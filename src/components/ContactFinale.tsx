"use client";

import React, { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { Send, CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface ContactFinaleProps {
  accentColor: string;
  motionEnabled: boolean;
}

export default function ContactFinale({
  accentColor,
  motionEnabled,
}: ContactFinaleProps) {
  const { contact } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle ambient warm cream/yellow particle field behind closing headline
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas || !motionEnabled) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dots = Array.from({ length: 42 }).map((_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 1,
      c: i % 5 === 0 ? accentColor : i % 7 === 0 ? "#A78BFA" : "rgba(244,237,225,0.28)",
    }));

    let rafId: number;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = canvas.width;
        if (d.x > canvas.width) d.x = 0;
        if (d.y < 0) d.y = canvas.height;
        if (d.y > canvas.height) d.y = 0;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [accentColor, motionEnabled]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        try {
          confetti({
            particleCount: 55,
            spread: 65,
            origin: { y: 0.8 },
            colors: [accentColor, "#EABF35", "#A78BFA", "#E9A2C6", "#F4EDE1"],
          });
        } catch {}
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Unable to deliver message. Please verify inputs and try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error occurred. Please check your connection and retry.");
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 md:px-10 bg-[#050505] border-t border-[#F4EDE1]/12 overflow-hidden"
    >
      <canvas
        ref={bgCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-70"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Giant Closing Headline */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="font-display-condensed font-extrabold text-6xl sm:text-7xl md:text-8xl tracking-[-0.02em] leading-[0.9] text-[#F4EDE1] uppercase">
            {contact.heading}
          </h2>
          <p className="mt-4 font-editorial-serif italic text-lg sm:text-2xl text-[#EDEAE3]/80">
            {contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Channels & Status */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 rounded-2xl bg-[#121212] border border-[#F4EDE1]/12 space-y-4">
              <div className="flex items-center justify-between border-b border-[#F4EDE1]/10 pb-3 text-xs font-editorial-mono">
                <span className="text-[#898989]">STATUS</span>
                <span className="flex items-center gap-2 font-semibold" style={{ color: accentColor }}>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
                  Open to Collaborate &amp; Learn
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#F4EDE1]/10 pb-3 text-xs font-editorial-mono">
                <span className="text-[#898989]">BASED IN</span>
                <span className="text-[#F4EDE1]">India · GMT+5:30</span>
              </div>
              <div className="flex items-center justify-between text-xs font-editorial-mono">
                <span className="text-[#898989]">CURRENTLY</span>
                <span className="text-[#F4EDE1]">Class 8 (CBSE) &amp; Building</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between p-4 rounded-xl bg-[#121212] border border-[#F4EDE1]/12 hover:border-[#FFD600] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-[#050505] font-editorial-mono text-[10px] text-[#898989]">
                      {s.tag}
                    </span>
                    <span className="font-sans font-medium text-sm text-[#F4EDE1] group-hover:text-[#FFD600] transition-colors">
                      {s.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#898989] group-hover:text-[#FFD600]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Transmission Form */}
          <div className="lg:col-span-7 figma-frame bg-[#121212] p-6 sm:p-8 md:p-10 shadow-card-depth">
            <span className="figma-corner-tl" />
            <span className="figma-corner-tr" />
            <span className="figma-corner-bl" />
            <span className="figma-corner-br" />

            <h3 className="font-display-condensed text-3xl sm:text-4xl font-bold text-[#F4EDE1] uppercase mb-2">
              SEND A MESSAGE
            </h3>
            <p className="font-editorial-mono text-xs text-[#898989] uppercase tracking-wider mb-6">
              Delivered directly via /api/contact
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-editorial-mono text-[11px] uppercase tracking-wider text-[#EDEAE3]/80 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ada Lovelace"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#050505] border border-[#F4EDE1]/20 focus:border-[#FFD600] text-[#F4EDE1] placeholder-[#898989] text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-editorial-mono text-[11px] uppercase tracking-wider text-[#EDEAE3]/80 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ada@example.org"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#050505] border border-[#F4EDE1]/20 focus:border-[#FFD600] text-[#F4EDE1] placeholder-[#898989] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-editorial-mono text-[11px] uppercase tracking-wider text-[#EDEAE3]/80 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share an idea, collaboration, or conversation..."
                  className="w-full px-4 py-2.5 rounded-lg bg-[#050505] border border-[#F4EDE1]/20 focus:border-[#FFD600] text-[#F4EDE1] placeholder-[#898989] text-sm outline-none transition-colors resize-none"
                />
              </div>

              {status === "success" && (
                <div className="p-3.5 rounded-lg bg-[#1A1809] border border-[#FFD600]/40 flex items-center gap-2.5 text-xs font-editorial-mono text-[#FFD600]">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>Message delivered successfully. Thank you for connecting!</span>
                </div>
              )}

              {status === "error" && (
                <div className="p-3.5 rounded-lg bg-red-950/40 border border-red-400/40 flex items-center gap-2.5 text-xs font-editorial-mono text-red-300">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <MagneticButton
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg text-[#050505] font-editorial-mono text-xs uppercase tracking-[0.16em] font-bold shadow-yellow-soft disabled:opacity-50 cursor-pointer"
                style={{ backgroundColor: accentColor }}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
