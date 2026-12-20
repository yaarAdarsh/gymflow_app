"use client";

import { useState } from "react";
import { Copy, Check, FlaskConical } from "lucide-react";

const credentials = [
  { label: "Email", value: "lala@gmail.com" },
  { label: "Password", value: "12345678" },
];

export default function DemoAccount() {
  const [copied, setCopied] = useState("");

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      setCopied("");
    }
  };

  return (
    <div className="w-full rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2.5">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-emerald-700">
        <FlaskConical size={14} />
        Demo Account
      </div>

      <div className="space-y-1">
        {credentials.map(({ label, value }) => (
          <div key={label} className="flex items-center gap-2 text-xs">
            <span className="w-16 shrink-0 text-gray-500">{label}</span>

            <span className="flex-1 break-all font-medium text-gray-700">
              {value}
            </span>

            <button
              type="button"
              onClick={() => handleCopy(label, value)}
              title={`Copy ${label}`}
              aria-label={`Copy ${label}`}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-emerald-600 transition-colors hover:bg-emerald-100 active:scale-90"
            >
              {copied === label ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}