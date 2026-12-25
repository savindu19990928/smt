"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  COMPANY_INFO,
  INQUIRY_OPTIONS,
  type InquiryOption,
} from "@/lib/site-data";

interface FormFields {
  fullName: string;
  organization: string;
  contactInfo: string;
  service: InquiryOption;
  message: string;
}

interface FieldErrors {
  fullName?: string;
  contactInfo?: string;
  message?: string;
}

const INITIAL_FIELDS: FormFields = {
  fullName: "",
  organization: "",
  contactInfo: "",
  service: "Bus Ticketing",
  message: "",
};

export function ContactForm() {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    recipient: string;
    mailtoHref: string;
    textSummary: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<InquiryOption>;
      const chosen = customEvent.detail;
      if (chosen && INQUIRY_OPTIONS.includes(chosen)) {
        setSubmittedSummary(null);
        setFields((prev) => ({ ...prev, service: chosen }));
      }
    };
    window.addEventListener("smt:select-service", onSelectService);
    return () =>
      window.removeEventListener("smt:select-service", onSelectService);
  }, []);

  const validate = (values: FormFields): FieldErrors => {
    const next: FieldErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (values.contactInfo.trim().length < 5) {
      next.contactInfo = "Please provide an email address or phone number.";
    }
    if (values.message.trim().length < 10) {
      next.message =
        "Please briefly describe your requirements (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(fields);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      window.requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    const recipient =
      fields.service === "Technical Support"
        ? COMPANY_INFO.contact.supportEmail
        : COMPANY_INFO.contact.infoEmail;

    const subject = `Smart Metro Tech Inquiry — ${fields.service}`;
    const bodyLines = [
      `Name: ${fields.fullName.trim()}`,
      fields.organization.trim()
        ? `Organization / Institution: ${fields.organization.trim()}`
        : "Organization / Institution: Not specified",
      `Contact (Email / Phone): ${fields.contactInfo.trim()}`,
      `Service of Interest: ${fields.service}`,
      "",
      "Message:",
      fields.message.trim(),
    ];

    const bodyText = bodyLines.join("\n");
    const mailtoHref = `mailto:${recipient}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyText)}`;

    setSubmittedSummary({
      recipient,
      mailtoHref,
      textSummary: `To: ${recipient}\nSubject: ${subject}\n\n${bodyText}`,
    });
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary.textSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setErrors({});
    setCopied(false);
    setFields(INITIAL_FIELDS);
  };

  const errorEntries = Object.entries(errors) as Array<[keyof FieldErrors, string]>;

  if (submittedSummary) {
    return (
      <div className="rounded-2xl border border-[#DBEAFE] bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#11141B]">
              Inquiry Ready to Send
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#4B5565]">
              Message prepared for{" "}
              <span className="font-semibold text-[#11141B]">
                {submittedSummary.recipient}
              </span>
              . Select how you would like to send it below.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={submittedSummary.mailtoHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#11141B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send via Email App
          </a>
          <a
            href={COMPANY_INFO.contact.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#E2E6ED] bg-[#FAFAFB] px-5 text-sm font-semibold text-[#11141B] transition-colors hover:bg-[#F2F4F7]"
          >
            <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            Call {COMPANY_INFO.contact.phoneDisplay}
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#E2E6ED] bg-white px-4 text-sm font-medium text-[#11141B] transition-colors hover:bg-[#FAFAFB]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Summary Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#4B5565]" aria-hidden="true" />
                Copy Inquiry Summary
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 text-sm font-medium text-[#4B5565] transition-colors hover:bg-[#F2F4F7] hover:text-[#11141B]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Write Another Inquiry
          </button>
        </div>

        <pre className="mt-5 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border border-[#E2E6ED] bg-[#FAFAFB] p-4 font-sans text-sm leading-relaxed text-[#3B4657]">
          {submittedSummary.textSummary}
        </pre>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E2E6ED] bg-white p-6 sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#11141B]">
          Request a Quote or Support
        </h3>
        <p className="mt-1.5 text-sm sm:text-[15px] text-[#4B5565]">
          Specify your ticketing machine or terminal requirements to prepare a
          direct email to Smart Metro Tech.
        </p>
      </div>

      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B]"
        >
          <p className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Please check the highlighted fields:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a href={`#contact-${field}`} className="underline hover:no-underline">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-fullName"
            className="mb-1.5 block text-sm font-semibold text-[#11141B]"
          >
            Full Name <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "error-fullName" : undefined}
            value={fields.fullName}
            onChange={(e) => {
              setFields((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder="Your name"
            className="min-h-[48px] w-full rounded-xl border border-[#D5DBE3] bg-[#FAFAFB] px-4 text-[16px] text-[#11141B] placeholder:text-[#748091] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p id="error-fullName" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-organization"
            className="mb-1.5 block text-sm font-semibold text-[#11141B]"
          >
            Organization / Institution
          </label>
          <input
            id="contact-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            value={fields.organization}
            onChange={(e) =>
              setFields((prev) => ({ ...prev, organization: e.target.value }))
            }
            placeholder="Company or council name"
            className="min-h-[48px] w-full rounded-xl border border-[#D5DBE3] bg-[#FAFAFB] px-4 text-[16px] text-[#11141B] placeholder:text-[#748091] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-contactInfo"
            className="mb-1.5 block text-sm font-semibold text-[#11141B]"
          >
            Email or Phone <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="contact-contactInfo"
            name="contactInfo"
            type="text"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.contactInfo)}
            aria-describedby={errors.contactInfo ? "error-contactInfo" : undefined}
            value={fields.contactInfo}
            onChange={(e) => {
              setFields((prev) => ({ ...prev, contactInfo: e.target.value }));
              if (errors.contactInfo)
                setErrors((prev) => ({ ...prev, contactInfo: undefined }));
            }}
            placeholder="you@example.com or +94 ..."
            className="min-h-[48px] w-full rounded-xl border border-[#D5DBE3] bg-[#FAFAFB] px-4 text-[16px] text-[#11141B] placeholder:text-[#748091] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
          {errors.contactInfo && (
            <p id="error-contactInfo" className="mt-1.5 text-xs font-medium text-[#DC2626]">
              {errors.contactInfo}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-sm font-semibold text-[#11141B]"
          >
            Solution Needed
          </label>
          <select
            id="contact-service"
            name="service"
            value={fields.service}
            onChange={(e) =>
              setFields((prev) => ({
                ...prev,
                service: e.target.value as InquiryOption,
              }))
            }
            className="min-h-[48px] w-full rounded-xl border border-[#D5DBE3] bg-[#FAFAFB] px-4 text-[16px] text-[#11141B] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
          >
            {INQUIRY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-semibold text-[#11141B]"
        >
          Message <span className="text-[#DC2626]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
          value={fields.message}
          onChange={(e) => {
            setFields((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Describe the ticketing machine or terminal requirements..."
          className="w-full rounded-xl border border-[#D5DBE3] bg-[#FAFAFB] px-4 py-3 text-[16px] leading-relaxed text-[#11141B] placeholder:text-[#748091] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 text-xs font-medium text-[#DC2626]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs leading-relaxed text-[#5E697A]">
          Routes to{" "}
          <span className="font-semibold text-[#11141B]">
            {fields.service === "Technical Support"
              ? COMPANY_INFO.contact.supportEmail
              : COMPANY_INFO.contact.infoEmail}
          </span>
        </p>
        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#11141B] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Prepare Inquiry
        </button>
      </div>
    </form>
  );
}
