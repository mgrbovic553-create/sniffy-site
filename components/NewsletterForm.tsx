"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [prijavljen, setPrijavljen] = useState(false);

  if (prijavljen) {
    return <p className="text-brand-green text-sm">Hvala na prijavi! 🎉</p>;
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim()) setPrijavljen(true);
      }}
      className="flex gap-3 max-w-md"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="flex-1 rounded-md bg-bg-soft border border-line px-4 py-3 text-sm outline-none focus:border-white transition-colors"
      />
      <button
        type="submit"
        className="rounded-md bg-card-soft text-white font-semibold uppercase text-xs px-6 hover:bg-white hover:text-bg transition-colors"
      >
        Prijavi se
      </button>
    </form>
  );
}
