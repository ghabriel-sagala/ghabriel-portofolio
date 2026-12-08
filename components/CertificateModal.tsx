"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface Certificate {
  id: number;
  title: string;
  org: string;
  date: string;
  image: string;
  pdf?: string;
  description: string;
}

interface CertificateModalProps {
  certificate: Certificate;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export default function CertificateModal({
  certificate,
  canGoPrevious,
  canGoNext,
  onClose,
  onNavigate,
}: CertificateModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const portalRoot =
    typeof document === "undefined" ? null : document.body;
  const reduceMotion = useReducedMotionPreference();

  useEffect(() => {
    if (!portalRoot) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft" && canGoPrevious) {
        onNavigate(-1);
        return;
      }

      if (event.key === "ArrowRight" && canGoNext) {
        onNavigate(1);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [canGoNext, canGoPrevious, onClose, onNavigate, portalRoot]);

  if (!portalRoot) return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.18 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-deep/90 p-3 sm:p-6"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        tabIndex={-1}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
        className="relative flex max-h-full w-full max-w-6xl cursor-auto flex-col overflow-hidden rounded-lg border border-line bg-paper"
      >
        <div className="relative flex h-[min(66dvh,60rem)] min-h-0 items-center justify-center bg-surface">
          <Image
            src={certificate.image}
            alt={certificate.title}
            fill
            unoptimized
            sizes="100vw"
            className="object-contain"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-sm border border-line bg-paper text-ink transition-colors hover:border-line-strong hover:bg-surface"
          >
            <X size={18} aria-hidden="true" />
          </button>

          {canGoPrevious && (
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous certificate"
              className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-sm border border-line bg-paper text-ink transition-colors hover:border-line-strong hover:bg-surface"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
          )}

          {canGoNext && (
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next certificate"
              className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-sm border border-line bg-paper text-ink transition-colors hover:border-line-strong hover:bg-surface"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-start justify-between gap-4 border-t border-line px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <h2
              id="certificate-modal-title"
              className="display text-[1.125rem] leading-tight text-ink sm:text-[1.375rem]"
            >
              {certificate.title}
            </h2>
            <p className="mt-1 text-[0.9375rem] text-muted">
              {certificate.org}
            </p>
            <p className="mt-1 font-mono text-[12px] text-muted">
              {certificate.date}
            </p>
          </div>
          {certificate.pdf && (
            <a
              href={certificate.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--tonal shrink-0 px-3 text-xs"
            >
              Open PDF
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>,
    portalRoot,
  );
}
