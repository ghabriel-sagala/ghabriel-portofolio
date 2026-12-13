"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  shortDesc?: string;
  fullDesc: string;
  status?: string;
  bullets?: string[];
}

interface TimelineProps {
  items: TimelineItem[];
  title: string;
}

export default function Timeline({ items, title }: TimelineProps) {
  const reduceMotion = useReducedMotionPreference();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isOrganization = title === "Organization & Leadership";

  return (
    <div className="py-14 sm:py-16 lg:py-20">
            <div className="shell">
        <motion.p
          className="label"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          {isOrganization ? "ORGANIZATIONS" : "EXPERIENCE"}
        </motion.p>

        <motion.div
          className="mt-4 grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16"
          initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.05 }}
        >
          <h2 className="display text-h2 text-ink">{title}</h2>
          <p className="max-w-[34rem] text-[1.0625rem] leading-[1.65] text-muted lg:justify-self-end">
            {isOrganization
              ? "Roles and responsibilities across student organizations and community events."
              : "Professional work across public digital services and connected systems."}
          </p>
        </motion.div>

        {items.length === 0 ? (
          <p className="mt-10 border-t border-line pt-6 text-[0.9375rem] text-muted">
            No entries have been added to this section yet.
          </p>
        ) : (
          <ul className="mt-10 lg:mt-12">
                        {items.map((item, index) => {
              const isExpanded = expandedId === item.id;
              const detailsId = `timeline-details-${item.id}`;

              return (
                <motion.li
                  key={item.id}
                  className="border-t border-line py-6 lg:grid lg:grid-cols-[minmax(0,0.3fr)_minmax(0,0.7fr)] lg:gap-12"
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, delay: 0.1 + index * 0.05 }}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                >
                  <div className="flex items-baseline gap-3 lg:flex-col lg:gap-1">
                    <span className="label num">
                      0{index + 1}
                    </span>
                    <span className="num text-[13px] leading-relaxed text-muted">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-2 lg:mt-0">
                    <h3 className="display max-w-[40rem] text-[1.375rem] leading-[1.2] text-ink sm:text-[1.5rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
                      {item.subtitle}
                    </p>

                    {item.status && (
                      <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-sm border border-line bg-surface px-2.5 py-1 font-mono text-[12px] text-muted">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-deep" />
                        {item.status}
                      </span>
                    )}

                    <div id={detailsId} aria-live="polite">
                      {isExpanded && (
                        <div className="mt-3 space-y-3">
                          <p className="enter-up max-w-[46rem] text-[0.9375rem] leading-[1.7] text-muted">
                            {item.fullDesc}
                          </p>
                          {item.bullets && (
                            <ul className="list-disc pl-5 text-[0.9375rem] leading-[1.7] text-muted">
                              {item.bullets.map((bullet, index) => (
                                <li key={index}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : item.id)
                      }
                      className="link mt-2 min-h-11 font-mono text-[13px] font-normal"
                    >
                      {isExpanded ? (
                        <Minus size={13} aria-hidden="true" />
                      ) : (
                        <Plus size={13} aria-hidden="true" />
                      )}
                      {isExpanded ? "Hide details" : "Read details"}
                    </button>
                  </div>
                                </motion.li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
