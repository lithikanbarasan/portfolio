"use client";

import { useState } from "react";

// mailto: links do nothing when the visitor has no mail app set up, so the button
// also copies the address and says so. The link still opens a mail app if there is one.
export default function EmailButton({ email, className }: { email: string; className: string }) {
  const [copied, setCopied] = useState(false);

  const showCopied = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Older copy method for browsers that block the Clipboard API.
  const fallbackCopy = () => {
    const field = document.createElement("textarea");
    field.value = email;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    if (ok) showCopied();
  };

  const copy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(showCopied, fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  return (
    <a href={`mailto:${email}`} onClick={copy} className={className} title={email}>
      <span aria-live="polite">{copied ? "Email copied ✓" : email}</span>
    </a>
  );
}
