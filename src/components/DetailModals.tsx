"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import type {
  ArticleItem,
  ProjectItem,
  SolutionItem,
} from "@/data/verdiacData";
import { PillArrowButton } from "./PillArrowButton";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";

export type ModalState =
  | { type: "none" }
  | { type: "involved" }
  | { type: "solution"; item: SolutionItem }
  | { type: "project"; item: ProjectItem }
  | { type: "article"; item: ArticleItem };

interface DetailModalsProps {
  modal: ModalState;
  onClose: () => void;
  onGetInvolved: () => void;
}

export function DetailModals({
  modal,
  onClose,
  onGetInvolved,
}: DetailModalsProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (modal.type === "none") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modal, onClose]);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {modal.type !== "none" && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#003034]/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={`modal-content-${modal.type}`}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={SPRING_TACTILE}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="relative max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-9"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              aria-label="Close modal"
              className="sticky top-0 float-right z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#003034]/15 bg-white text-[#003034] transition-colors hover:bg-[#003034] hover:text-white"
            >
              <X className="h-4 w-4" />
            </motion.button>

            {modal.type === "involved" && (
              <div>
                <span className="inline-block rounded-full bg-[#C2F86D] px-3.5 py-1 text-[12px] font-medium text-[#003034]">
                  Partner With Verdiac
                </span>
                <h3 className="mt-4 pr-10 text-[28px] sm:text-[34px] font-normal leading-[1.15] tracking-[-0.025em] text-[#003034]">
                  Let&apos;s build cleaner energy together.
                </h3>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    className="mt-8 rounded-[20px] bg-[#C2F86D]/35 p-6 text-[#003034]"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#003034] text-[#C2F86D]">
                      <Check className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 text-[20px] font-medium">
                      Thanks for reaching out{name ? `, ${name}` : ""}.
                    </h4>
                    <p className="mt-2 text-[15px] text-[#003034]/75">
                      Our partnerships team has received your inquiry and will
                      follow up shortly at {email}.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#003034]">
                          Full name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Maya Patel"
                          className="h-12 w-full rounded-full border border-[#003034]/20 px-5 text-[14px] text-[#003034] focus:border-[#003034] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[13px] font-medium text-[#003034]">
                          Work email *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.org"
                          className="h-12 w-full rounded-full border border-[#003034]/20 px-5 text-[14px] text-[#003034] focus:border-[#003034] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#003034]">
                        How would you like to collaborate?
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your site, community, or sustainability goals..."
                        className="w-full rounded-[20px] border border-[#003034]/20 p-4 text-[14px] text-[#003034] focus:border-[#003034] focus:outline-none"
                      />
                    </div>
                    <div className="pt-2">
                      <PillArrowButton
                        type="submit"
                        label="Send Inquiry"
                        variant="dark"
                      />
                    </div>
                  </form>
                )}
              </div>
            )}

            {modal.type === "solution" && (
              <div>
                <div className="h-[220px] w-full overflow-hidden rounded-[18px] bg-[#003034]">
                  <img
                    src={modal.item.image}
                    alt={modal.item.alt}
                    style={{ objectPosition: modal.item.objectPosition }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-6 inline-block text-[13px] font-medium text-[#003034]/70">
                  Clean Solution
                </span>
                <h3 className="mt-1 text-[30px] font-normal tracking-[-0.025em] text-[#003034]">
                  {modal.item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#030303]/70">
                  {modal.item.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-[16px] bg-[#003034]/[0.04] p-4">
                    <div className="text-[12px] uppercase tracking-wider text-[#003034]/60">
                      Capacity Range
                    </div>
                    <div className="mt-1 text-[17px] font-medium text-[#003034]">
                      {modal.item.capacity}
                    </div>
                  </div>
                  <div className="rounded-[16px] bg-[#003034]/[0.04] p-4">
                    <div className="text-[12px] uppercase tracking-wider text-[#003034]/60">
                      Efficiency
                    </div>
                    <div className="mt-1 text-[17px] font-medium text-[#003034]">
                      {modal.item.efficiency}
                    </div>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {modal.item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#030303]/75"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003034]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <PillArrowButton
                    label="Discuss This Solution"
                    variant="dark"
                    onClick={onGetInvolved}
                  />
                </div>
              </div>
            )}

            {modal.type === "project" && (
              <div>
                <div className="h-[230px] w-full overflow-hidden rounded-[18px] bg-[#003034]">
                  <img
                    src={modal.item.wideImage}
                    alt={modal.item.wideAlt}
                    style={{ objectPosition: modal.item.widePosition }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {modal.item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#003034] px-3.5 py-1 text-[12px] text-white"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="ml-1 text-[13px] text-[#030303]/60">
                    {modal.item.location} · {modal.item.year}
                  </span>
                </div>
                <h3 className="mt-3 text-[30px] font-normal tracking-[-0.025em] text-[#003034]">
                  {modal.item.title}
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-[14px] bg-[#C2F86D]/30 p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#003034]/65">
                      Capacity
                    </div>
                    <div className="mt-1 text-[17px] font-medium text-[#003034]">
                      {modal.item.capacity}
                    </div>
                  </div>
                  <div className="rounded-[14px] bg-[#003034]/[0.04] p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#003034]/65">
                      Homes
                    </div>
                    <div className="mt-1 text-[17px] font-medium text-[#003034]">
                      {modal.item.homesPowered}
                    </div>
                  </div>
                  <div className="rounded-[14px] bg-[#003034]/[0.04] p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#003034]/65">
                      CO₂ Offset
                    </div>
                    <div className="mt-1 text-[15px] font-medium text-[#003034]">
                      {modal.item.co2Saved}
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4 text-[15px] leading-[1.65] text-[#030303]/75">
                  <p>{modal.item.summary}</p>
                  {modal.item.caseStudy.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="mt-7">
                  <PillArrowButton
                    label="Request Case Study"
                    variant="dark"
                    onClick={onGetInvolved}
                  />
                </div>
              </div>
            )}

            {modal.type === "article" && (
              <div>
                <div className="h-[220px] w-full overflow-hidden rounded-[18px] bg-[#003034]">
                  <img
                    src={modal.item.image}
                    alt={modal.item.alt}
                    style={{ objectPosition: modal.item.objectPosition }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[13px] text-[#030303]/60">
                  <span className="rounded-full bg-[#C2F86D] px-3 py-0.5 text-[12px] font-medium text-[#003034]">
                    {modal.item.category}
                  </span>
                  <span>{modal.item.date}</span>
                  <span>·</span>
                  <span>{modal.item.readTime}</span>
                </div>
                <h3 className="mt-3 text-[28px] sm:text-[32px] font-normal leading-[1.18] tracking-[-0.025em] text-[#003034]">
                  {modal.item.title}
                </h3>
                <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#030303]/75">
                  {modal.item.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
