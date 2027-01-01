"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Loader2 } from "lucide-react";
import { submitContactForm } from "@/app/actions/contact";
import { CONTACT_JOBS, CONTACT_TOOLS, contactMessage, isPhone, projectTypeFor } from "@/lib/contact";
import { contactSchema } from "@/lib/schema";
import { WHATSAPP_URL } from "./links";

const personSchema = contactSchema.pick({ name: true, email: true, hp: true });
type Person = z.infer<typeof personSchema>;

const LAST_STEP = 2;

const inputClass =
  "block w-full min-h-[54px] px-3.5 py-3 border border-[#6d8583] rounded-[4px] bg-[#0a1112] text-[#e9efee] placeholder:text-[#93a3a1] text-[16px] transition-colors focus:border-[#69d8d0] aria-invalid:border-[var(--err)]";
const labelClass = "block mb-2 text-[15px] font-medium text-[#e9efee]";
const errorClass = "text-[var(--err)] text-[15px] mt-2";

function Choice({
  type,
  name,
  label,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="rr-choice">
      <input type={type} name={name} value={label} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [job, setJob] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [needsAnswer, setNeedsAnswer] = useState(false);
  const [failure, setFailure] = useState("");
  const [sentTo, setSentTo] = useState("");

  const legends = useRef<(HTMLLegendElement | null)[]>([]);
  const sentHeading = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Person>({
    resolver: zodResolver(personSchema),
    defaultValues: { name: "", email: "", hp: "" },
  });

  useEffect(() => {
    if (sentTo) sentHeading.current?.focus({ preventScroll: true });
  }, [sentTo]);

  const message = contactMessage({ job, tools, details });
  const whatsappLink = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
  const example = CONTACT_JOBS.find(({ label }) => label === job)?.example;

  const goTo = (next: number) => {
    setStep(next);
    setFailure("");
    // The next step is hidden, and so can't take focus, until React has rendered.
    requestAnimationFrame(() => legends.current[next]?.focus({ preventScroll: true }));
  };

  const send = async (person: Person) => {
    setFailure("");
    try {
      const result = await submitContactForm({
        ...person,
        projectType: projectTypeFor(job),
        message,
      });
      if (result.success) setSentTo(person.email);
      else setFailure(result.message);
    } catch {
      setFailure("Your message could not be sent. Check your connection and try again.");
    }
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (step === LAST_STEP) return handleSubmit(send)(event);
    event.preventDefault();
    const missing = step === 0 && !job && details.trim().length < 10;
    setNeedsAnswer(missing);
    if (!missing) goTo(step + 1);
  };

  const toggleTool = (tool: string) =>
    setTools((all) => (all.includes(tool) ? all.filter((t) => t !== tool) : [...all, tool]));

  const stepProps = (n: number) => ({
    className: `[grid-area:1/1] min-w-0 ${step === n ? "rr-step" : "invisible"}`,
  });
  const legendProps = (n: number) => ({
    ref: (el: HTMLLegendElement | null) => {
      legends.current[n] = el;
    },
    tabIndex: -1,
    className:
      "mb-5 font-headline font-semibold text-[clamp(23px,2vw,32px)] leading-[1.15] tracking-[-0.02em] text-[#e9efee] focus-visible:outline-none",
  });

  if (sentTo) {
    return (
      <div className="rr-step">
        <h3
          ref={sentHeading}
          tabIndex={-1}
          className="font-headline font-semibold text-[clamp(26px,2.6vw,40px)] leading-[1.1] text-[#e9efee] focus-visible:outline-none"
        >
          Sent. Here’s what happens next
        </h3>
        <ol className="mt-7 grid gap-3 text-[18px] text-[#e9efee]">
          <li className="rr-next">Hasnain or Sheroz reads it.</li>
          <li className="rr-next [overflow-wrap:anywhere]">
            We reply {isPhone(sentTo) ? "on WhatsApp" : "by email"} to {sentTo}.
          </li>
          <li className="rr-next">After a short call, you get a written plan and price.</li>
        </ol>
        <p className="mt-6 text-[16px] text-[#b8c6c5]">
          Want to add something?{" "}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rr-link">
            Message us on WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      {/* Spam trap: off screen and skipped by keyboard and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("hp")} />
      </div>

      <div aria-hidden="true" className="grid grid-cols-3 gap-1.5 mb-7">
        {[0, 1, 2].map((n) => (
          <span key={n} className="rr-progress" data-done={n <= step} />
        ))}
      </div>

      <div className="grid">
        <fieldset {...stepProps(0)}>
          <legend {...legendProps(0)}>1. What should go first?</legend>
          <div className="flex flex-wrap gap-2.5 mb-6">
            {CONTACT_JOBS.map(({ label }) => (
              <Choice
                key={label}
                type="radio"
                name="job"
                label={label}
                checked={job === label}
                onChange={() => {
                  setJob(label);
                  setNeedsAnswer(false);
                }}
              />
            ))}
          </div>
          <label htmlFor="contact-task" className={labelClass}>
            In your own words, if you like
          </label>
          <textarea
            id="contact-task"
            rows={3}
            maxLength={4000}
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              setNeedsAnswer(false);
            }}
            placeholder={example && `For example: ${example}`}
            aria-describedby={needsAnswer ? "contact-task-error" : undefined}
            className={`${inputClass} resize-y min-h-[104px]`}
          />
          {needsAnswer && (
            <p id="contact-task-error" role="alert" className={errorClass}>
              Pick one, or write a few words about the job.
            </p>
          )}
        </fieldset>

        <fieldset {...stepProps(1)}>
          <legend {...legendProps(1)}>2. What do you use today?</legend>
          <div className="flex flex-wrap gap-2.5">
            {CONTACT_TOOLS.map((tool) => (
              <Choice
                key={tool}
                type="checkbox"
                name="tool"
                label={tool}
                checked={tools.includes(tool)}
                onChange={() => toggleTool(tool)}
              />
            ))}
          </div>
          <p className="mt-5 text-[16px] text-[#b8c6c5]">Pick all that apply, or skip this one.</p>
        </fieldset>

        <fieldset {...stepProps(2)}>
          <legend {...legendProps(2)}>3. Where should we reply?</legend>
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            maxLength={200}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
            className={inputClass}
          />
          {errors.name && (
            <p id="contact-name-error" className={errorClass}>
              {errors.name.message}
            </p>
          )}
          <label htmlFor="contact-reach" className={`${labelClass} mt-5`}>
            Email or WhatsApp number
          </label>
          <input
            id="contact-reach"
            type="text"
            autoComplete="email"
            autoCapitalize="none"
            maxLength={320}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-reach-error" : undefined}
            {...register("email")}
            className={inputClass}
          />
          {errors.email && (
            <p id="contact-reach-error" className={errorClass}>
              {errors.email.message}
            </p>
          )}
        </fieldset>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rr-btn min-w-[120px] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
          {step < LAST_STEP ? "Next" : isSubmitting ? "Sending" : "Send"}
        </button>
        {step > 0 && (
          <button type="button" onClick={() => goTo(step - 1)} className="rr-btn rr-btn-o">
            Back
          </button>
        )}
      </div>

      <p role="status" className={`${errorClass} empty:hidden`}>
        {failure}
      </p>

      {step === LAST_STEP && (
        <div className="rr-step mt-7 pt-5 border-t border-[#2b4140] text-[16px] leading-[1.6] text-[#c6d1cf]">
          <p className="font-medium text-[#e9efee]">What we’ll receive</p>
          <p className="mt-1 whitespace-pre-line [overflow-wrap:anywhere] max-h-[9.6em] overflow-auto">
            {message}
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rr-link inline-block mt-3"
          >
            Send this on WhatsApp instead
          </a>
        </div>
      )}
    </form>
  );
}
