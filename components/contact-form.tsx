"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import styles from "./contact-form.module.css";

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
      const result = (await response.json().catch(() => ({}))) as { error?: string };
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
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">
            Business email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            maxLength={180}
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-phone">Phone number</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="+91 ..."
            autoComplete="tel"
            maxLength={40}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-company">Company</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            placeholder="Business / organisation"
            autoComplete="organization"
            maxLength={150}
          />
        </div>
      </div>

      <div className={`${styles.row} ${styles.rowStack}`}>
        <div className={styles.field}>
          <label htmlFor="contact-industry">Industry</label>
          <select id="contact-industry" name="industry" defaultValue="">
            <option value="">Select your industry</option>
            <option>Retail &amp; distribution</option>
            <option>Restaurants &amp; hospitality</option>
            <option>Financial &amp; professional services</option>
            <option>Outdoor advertising &amp; media</option>
            <option>Healthcare</option>
            <option>Enterprise &amp; IT operations</option>
            <option>Other</option>
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-service">
            Service of interest <span aria-hidden="true">*</span>
          </label>
          <select id="contact-service" name="service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            <option>AI &amp; Business Automation</option>
            <option>Digital &amp; Enterprise Technology</option>
            <option>Business Intelligence &amp; Digital Growth</option>
            <option>Digital transformation consulting</option>
            <option>Not sure yet – let&apos;s discuss</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-details">
          Business challenge / message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-details"
          name="details"
          rows={4}
          placeholder="Describe the challenge you're facing or the outcome you have in mind."
          required
          minLength={10}
          maxLength={4000}
        />
      </div>

      <div className={styles.submitRow}>
        <button className={`btn btnCyan ${styles.submit}`} type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending..." : "Send enquiry"}
          {state === "sending" ? (
            <LoaderCircle className={styles.spinner} size={17} aria-hidden="true" />
          ) : (
            <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
          )}
        </button>
        <span>We typically respond during business hours.</span>
      </div>

      {message && (
        <p
          className={`${styles.message} ${state === "success" ? styles.success : styles.error}`}
          role="status"
          aria-live="polite"
        >
          {state === "success" && <CheckCircle2 size={18} aria-hidden="true" />}
          {message}
        </p>
      )}
    </form>
  );
}
