"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label: string;
  className?: string;
}

export function CopyButton({ value, label, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E6ED] bg-[#FAFAFB] px-3 text-xs font-semibold text-[#11141B] transition-colors hover:border-[#11141B]/40 hover:bg-[#F2F4F7] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
          <span className="text-[#2563EB]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[#4B5565]" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
