"use client";

import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import { FaLinkedin as Linkedin } from "react-icons/fa";
import { useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import ScrollReveal from "./ScrollReveal";

const socials = [
  {
    label: "WhatsApp",
    value: "+6285744309579",
    href: "https://wa.me/6285744309579",
    icon: Send,
  },
  {
    label: "Email",
    value: "ghabrielsagala@gmail.com",
    href: "mailto:ghabrielsagala@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Ghabriel Sagala",
    href: "https://www.linkedin.com/in/ghabriel-sagala-93bba027b",
    icon: Linkedin,
  },
];

const fieldClass =
  "min-h-11 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const labelClass = "mb-2 block font-mono text-[12px] leading-none text-muted";

export default function Contact() {
  const reduceMotion = useReducedMotionPreference();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const subject = encodeURIComponent(
        `Portfolio Contact from ${formState.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
      );
      window.location.href = `mailto:ghabrielsagala@gmail.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 sm:py-24 lg:py-32">
      <div className="shell">
        <motion.p
          className="label"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          05 / Contact
        </motion.p>

        <motion.div
          className="mt-4 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16"
          initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.05 }}
        >
          <h2 className="display text-h2 text-ink">Get In Touch</h2>
          <p className="max-w-[34rem] text-lead leading-[1.6] text-muted lg:justify-self-end">
            Open for collaboration, opportunities, and conversations.
            Let&apos;s create something great together.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 font-mono text-[13px] text-muted">
              <MapPin size={13} aria-hidden="true" />
              <span>Malang, Indonesia</span>
            </p>

            <ul className="mt-6">
              {socials.map((social) => {
                const IconComponent = social.icon;

                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={
                        social.href.startsWith("http") ? "_blank" : "_self"
                      }
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group flex items-center gap-4 border-t border-line py-4 transition-colors last:border-b"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface text-ink transition-colors group-hover:bg-ink group-hover:text-paper">
                        <IconComponent size={15} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="label block">{social.label}</span>
                        <span className="mt-0.5 block truncate text-[0.9375rem] font-medium text-ink">
                          {social.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex gap-10">
              <div>
                <p className="display text-stat leading-none text-ink">
                  <AnimatedCounter target={6} suffix="+" />
                </p>
                <p className="label mt-2">Projects Done</p>
              </div>
              <div>
                <p className="display text-stat leading-none text-ink">
                  <AnimatedCounter target={7} suffix="+" />
                </p>
                <p className="label mt-2">Certificates</p>
              </div>
            </div>

            <div className="mt-10 rounded-lg bg-surface p-5 sm:p-6">
              <p className="label">Open to Work</p>
              <p className="display mt-2 text-[1.375rem] leading-tight text-ink">
                Let&apos;s Collaborate
              </p>
              <p className="mt-2 max-w-[26rem] text-[0.9375rem] leading-[1.65] text-muted">
                Open to new projects, freelance, or full-time roles.
              </p>
                            <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/6285744309579"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary inline-flex items-center gap-2 justify-center"
                  aria-label="WhatsApp: +6285744309579"
                >
                  <Send size={15} aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href="mailto:ghabrielsagala@gmail.com"
                  className="btn btn--primary inline-flex items-center gap-2 justify-center"
                  aria-label="Email: ghabrielsagala@gmail.com"
                >
                  <Mail size={15} aria-hidden="true" />
                  Email Me
                </a>
                <a
                  href="/CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--tonal"
                >
                  Resume
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5 sm:p-8">
            <p className="label">Send a Message</p>
            <h3 className="display mt-2 text-[1.375rem] leading-tight text-ink">
              Tell me about your project
            </h3>

            {submitted ? (
              <div className="enter-up flex flex-col items-start gap-5 py-16">
                <span className="flex size-12 items-center justify-center rounded-sm bg-ink text-paper">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div>
                  <p className="display text-[1.375rem] leading-tight text-ink">
                    Message sent!
                  </p>
                  <p className="mt-2 max-w-[28rem] text-[0.9375rem] leading-relaxed text-muted">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: "", email: "", message: "" });
                  }}
                  className="link min-h-11 font-mono text-[13px] font-normal"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, ask a question, or just say hello..."
                    className={`${fieldClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn btn--primary w-full disabled:opacity-50"
                >
                  <Send size={15} aria-hidden="true" />
                  {isLoading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
