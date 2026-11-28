"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Send, CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GithubIcon } from "../Icons";
import { swarmAudio } from "../swarm/swarmAudio";

export default function Contact() {
  const { contact } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    swarmAudio.playTick(560);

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
        swarmAudio.playComplete();
        try {
          confetti({
            particleCount: 48,
            spread: 60,
            origin: { y: 0.8 },
            colors: ["#FACC15", "#38BDF8", "#34D399", "#FAFAFA"],
          });
        } catch {
          // Ignore confetti error in headless contexts
        }
      } else {
        setStatus("error");
        setErrorMessage(
          data.error || "Unable to send your message. Please verify your details and retry."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("A network issue occurred while sending. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#09090B] py-20 sm:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          data-swarm="contact-block"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column: Summary & Links */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#FAFAFA] leading-[1.02]">
              {contact.heading}
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed max-w-md">
              {contact.subheading}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              {contact.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => swarmAudio.playTick(680)}
                  className="group flex items-center justify-between px-4 py-3.5 rounded-xl border border-white/10 bg-[#111114] hover:border-[#FACC15]/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#FACC15] transition-colors" />
                    <div>
                      <span className="text-sm font-medium text-[#FAFAFA] block">
                        {item.label}
                      </span>
                      <span className="text-xs font-mono-code text-[#A1A1AA]">
                        {item.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#FACC15] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#111114] p-6 sm:p-8">
            <h3 className="font-display font-bold text-xl text-[#FAFAFA]">
              Send a Direct Note
            </h3>
            <p className="mt-1 text-xs font-mono-code text-[#A1A1AA]">
              Dispatched through Next.js API handler (/api/contact)
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono-code text-[#E4E4E7] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ada Lovelace"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-white/12 bg-[#09090B] text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#FACC15] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono-code text-[#E4E4E7] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ada@example.org"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-white/12 bg-[#09090B] text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#FACC15] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono-code text-[#E4E4E7] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share an idea, technical question, or collaboration..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-white/12 bg-[#09090B] text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#FACC15] focus:outline-none transition-colors resize-y"
                />
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3 rounded-lg border border-[#FB7185]/40 bg-[#FB7185]/10 text-xs text-[#FECDD3]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#FB7185] mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3 rounded-lg border border-[#34D399]/40 bg-[#34D399]/10 text-xs text-[#D1FAE5]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#34D399] mt-0.5" />
                  <span>Thank you — your message was delivered to Gaurav.</span>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] disabled:opacity-60 text-[#09090B] font-medium text-sm transition-all hover:-translate-y-0.5 cursor-pointer disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
