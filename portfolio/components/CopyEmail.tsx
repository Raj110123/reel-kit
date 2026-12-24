"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");
  const copy = () =>
    navigator.clipboard.writeText(email).then(() => setLabel("Copied"), () => setLabel("Select the address to copy it"));
  return <button type="button" className="btn ghost" onClick={copy} aria-live="polite">{label}</button>;
}
