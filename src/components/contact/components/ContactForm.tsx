"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-xl shadow-slate-900/5 sm:p-8"
    >
      <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">Send a message</p>
      <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em]">Tell us what you need.</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us how we can help and we will get back to you shortly.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Full name
          <Input name="name" required placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email address
          <Input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="mt-4 grid gap-2 text-sm font-medium">
        Order number{" "}
        <span className="font-normal text-muted-foreground">(optional)</span>
        <Input name="orderNumber" placeholder="e.g. ORV-12345" />
      </label>
      <label className="mt-4 grid gap-2 text-sm font-medium">
        Subject
        <Input name="subject" required placeholder="What can we help with?" />
      </label>
      <label className="mt-4 grid gap-2 text-sm font-medium">
        Message
        <Textarea
          name="message"
          required
          className="min-h-32"
          placeholder="Share a few details so we can help faster."
        />
      </label>
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <Send className="size-4" /> Send message
      </button>
      {isSubmitted ? (
        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
          <CheckCircle2 className="size-4" /> Thanks — your message has been
          received.
        </p>
      ) : null}
    </form>
  );
}
