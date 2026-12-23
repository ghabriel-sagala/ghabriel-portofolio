"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { ArrowUpRight, FileText } from "lucide-react";
import CertificateModal, { type Certificate } from "./CertificateModal";

interface CertificatesProps {
  certificates: Certificate[];
}

import ScrollReveal from "./ScrollReveal";
export default function Certificates({ certificates }: CertificatesProps) {
  const reduceMotion = useReducedMotionPreference();
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const currentIndex = selectedCert
    ? certificates.findIndex((certificate) => certificate.id === selectedCert.id)
    : -1;

  const navigateCertificate = useCallback(
    (direction: -1 | 1) => {
      setSelectedCert((current) => {
        if (!current) return current;
        const index = certificates.findIndex(
          (certificate) => certificate.id === current.id,
        );
        return certificates[index + direction] ?? current;
      });
    },
    [certificates],
  );

  const closeModal = useCallback(() => setSelectedCert(null), []);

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
          04 / CERTIFICATES
        </motion.p>

        <motion.div
          className="mt-4 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16"
          initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.05 }}
        >
          <h2 className="display text-h2 text-ink">Learning, documented.</h2>
          <p className="max-w-[34rem] text-lead leading-[1.6] text-muted lg:justify-self-end">
            Select an image to view the certificate at full size, or open a PDF
            certificate directly.
          </p>
        </motion.div>

        {certificates.length === 0 ? (
          <p className="mt-10 border-t border-line pt-6 text-[0.9375rem] text-muted">
            No certificates have been added yet.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-12 xl:grid-cols-3">
            {certificates.map((certificate, index) => (
              <motion.article
                key={certificate.id}
                className="min-w-0"
                initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: reduceMotion ? 0 : 0.35, delay: 0.1 + index * 0.05 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                {certificate.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(certificate)}
                    aria-label={`View full-size certificate: ${certificate.title}`}
                    className="group block w-full text-left"
                  >
                    <span className="block overflow-hidden rounded-sm border border-line bg-surface transition-colors group-hover:border-line-strong">
                      <span className="relative block aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={certificate.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 92vw, (max-width: 1279px) 50vw, 33vw"
                          loading="lazy"
                          className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.025]"
                        />
                      </span>
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-3 font-mono text-[13px] text-muted transition-colors group-hover:text-ink">
                      View full-size image
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </button>
                ) : certificate.pdf ? (
                  <a
                    href={certificate.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open PDF certificate: ${certificate.title}`}
                    className="group flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-sm border border-line bg-surface text-[13px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    <FileText size={20} aria-hidden="true" />
                    <span className="flex items-center gap-1.5 font-mono">
                      Open PDF certificate
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center rounded-sm border border-line bg-surface font-mono text-[13px] text-muted">
                    Preview unavailable
                  </div>
                )}

                <div className="mt-4">
                  <h3 className="text-[1.0625rem] font-medium leading-snug text-ink">
                    {certificate.title}
                  </h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                    {certificate.org}
                  </p>
                  <p className="mt-1 font-mono text-[12px] text-muted">
                    {certificate.date}
                  </p>
                  <p className="mt-3 text-[0.9375rem] leading-[1.65] text-muted">
                    {certificate.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedCert && (
          <CertificateModal
            certificate={selectedCert}
            canGoPrevious={currentIndex > 0}
            canGoNext={currentIndex < certificates.length - 1}
            onClose={closeModal}
            onNavigate={navigateCertificate}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
