"use client";

import { ArrowRight } from "lucide-react";
import type { InquiryOption } from "@/lib/site-data";

interface ServiceInquiryButtonProps {
  serviceLabel: InquiryOption;
}

export function ServiceInquiryButton({
  serviceLabel,
}: ServiceInquiryButtonProps) {
  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent("smt:select-service", { detail: serviceLabel }),
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group mt-3.5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-[#11141B] transition-colors hover:text-[#2563EB]"
    >
      Request Details
      <ArrowRight
        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
}
