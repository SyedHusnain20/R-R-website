"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { PROJECT_TYPES } from "@/lib/contact";
import { contactSchema, type ContactInput } from "@/lib/schema";
import { submitContactForm } from "@/app/actions/contact";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: "AI Automation",
      message: "",
    },
  });

  const onSubmit = async (data: ContactInput) => {
    setIsSubmitting(true);
    setSubmitResult(null);
    try {
      const res = await submitContactForm(data);
      if (res.success) {
        setSubmitResult({ success: true, message: res.message });
        reset();
      } else {
        setSubmitResult({
          success: false,
          message: res.message || "An unexpected error occurred.",
        });
      }
    } catch {
      setSubmitResult({
        success: false,
        message: "Network error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "block w-full min-h-[54px] px-3.5 py-3 border border-[#6d8583] rounded-[4px] bg-[#0a1112] text-[#e9efee] placeholder:text-[#a5b3b1]/50 text-[16px] transition-colors focus:border-[#69d8d0] focus:outline-none";

  return (
    <section
      id="contact"
      className="rr-section rr-contact-bg border-t border-[#223031]/70 relative overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-[clamp(36px,6vw,110px)] items-start"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.72, ease: EASE }}
      >
        <h2 className="rr-h2 text-[#e9efee] lg:text-[clamp(38px,5.3vw,84px)]">
          What should we automate first?
        </h2>
        <p className="mt-6 text-[#c6d1cf] text-[17px] leading-[1.65] max-w-[30em]">
          A sentence or two is enough. You can also{" "}
          <a
            href="https://wa.me/923343653550"
            target="_blank"
            rel="noopener noreferrer"
            className="rr-link font-medium"
          >
            message us on WhatsApp
          </a>{" "}
          or email{" "}
          <a
            href="mailto:hello@rr-solutions.tech"
            className="rr-link font-medium"
          >
            hello@rr-solutions.tech
          </a>
          .
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-[14px] text-[#a5b3b1]">
          <a
            href="https://linkedin.com/company/r&r-digital_solutions"
            target="_blank"
            rel="noopener noreferrer"
            className="rr-link"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/rr_digitalsolution/"
            target="_blank"
            rel="noopener noreferrer"
            className="rr-link"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/share/1BXWa6tvAP/"
            target="_blank"
            rel="noopener noreferrer"
            className="rr-link"
          >
            Facebook
          </a>
        </div>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="w-full"
      >
        {/* Spam trap: off screen and skipped by keyboard and screen readers */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
          <input type="text" tabIndex={-1} autoComplete="off" {...register("hp")} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
          <div>
            <label htmlFor="contact-name" className="block mb-2 text-[15px] font-medium text-[#e9efee]">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              maxLength={200}
              placeholder="Your name"
              {...register("name")}
              className={inputClass}
            />
            {errors.name && (
              <p className="text-[#fbba6b] text-[13px] mt-1.5">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-reach" className="block mb-2 text-[15px] font-medium text-[#e9efee]">
              Email or WhatsApp
            </label>
            <input
              id="contact-reach"
              type="text"
              autoComplete="email"
              maxLength={320}
              placeholder="you@company.com"
              {...register("email")}
              className={inputClass}
            />
            {errors.email && (
              <p className="text-[#fbba6b] text-[13px] mt-1.5">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="contact-type" className="block mb-2 text-[15px] font-medium text-[#e9efee]">
            Project type
          </label>
          <select
            id="contact-type"
            {...register("projectType")}
            className={`${inputClass} cursor-pointer`}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#0a1112] text-[#e9efee]">
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="text-[#fbba6b] text-[13px] mt-1.5">{errors.projectType.message}</p>
          )}
        </div>

        <div className="mt-5">
          <label htmlFor="contact-task" className="block mb-2 text-[15px] font-medium text-[#e9efee]">
            What takes up too much time?
          </label>
          <textarea
            id="contact-task"
            rows={4}
            maxLength={5000}
            placeholder="Tell us what you want to build or automate..."
            {...register("message")}
            className={`${inputClass} resize-y min-h-[128px]`}
          />
          {errors.message && (
            <p className="text-[#fbba6b] text-[13px] mt-1.5">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rr-btn mt-6 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending...
            </>
          ) : (
            "Start a project"
          )}
        </button>

        <p
          role="status"
          aria-live="polite"
          className={`mt-4 text-[15px] empty:hidden ${
            submitResult?.success ? "text-[#69d8d0]" : "text-[#fbba6b]"
          }`}
        >
          {submitResult?.message ?? ""}
        </p>
      </motion.form>
    </section>
  );
}
