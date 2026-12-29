"use client";

import { Check, Copy } from "lucide-react";
import { useState, useEffect } from "react";
import { email } from "@/lib/profile";

export function CopyAddress() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 3000);
    return () => clearTimeout(timer);
  }, [status]);
  return (
    <div className="address">
      <a href={"mailto:" + email}>{email}</a>
      <button
        className="icon-button"
        type="button"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setStatus("Copied");
          } catch {
            setStatus("Select the address to copy it.");
          }
        }}
      >
        {status === "Copied" ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <small role="status">{status}</small>
    </div>
  );
}
