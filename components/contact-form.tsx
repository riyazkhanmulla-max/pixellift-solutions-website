"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry. Please try again.");
      setState("success");
      setMessage("Thank you. Your enquiry has been received, and we'll be in touch.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Full name *<input name="name" type="text" placeholder="Your name" required minLength={2} maxLength={100} /></label>
        <label>Business email *<input name="email" type="email" placeholder="you@company.com" required maxLength={180} /></label>
      </div>
      <div className="form-row">
        <label>Company<input name="company" type="text" placeholder="Business / organization" maxLength={150} /></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" placeholder="+91 ..." maxLength={40} /></label>
      </div>
      <label>What can we help you with? *
        <select name="service" required defaultValue="">
          <option value="" disabled>Select a solution</option>
          <option>AI & Business Automation</option>
          <option>Digital & Enterprise Technology</option>
          <option>Digital Marketing & Business Growth</option>
          <option>Business transformation consultation</option>
          <option>Not sure yet – let's discuss</option>
        </select>
      </label>
      <label>Tell us a little about your requirement *
        <textarea name="details" rows={4} placeholder="What would you like to improve, automate or build?" required minLength={10} maxLength={4000} />
      </label>
      <div className="form-submit-row"><button className="button button-primary form-submit" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send enquiry"} {state === "sending" ? <LoaderCircle className="spin" size={17} /> : <ArrowRight size={17} />}</button><span>We typically respond during business hours.</span></div>
      {message && <div className={`form-message ${state}`} role="status">{state === "success" && <CheckCircle2 size={18} />}{message}</div>}
    </form>
  );
}