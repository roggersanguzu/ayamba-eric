"use client";
import { useState, useRef } from "react";
const Arrow = () => <span aria-hidden="true">↗</span>;
export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  async function contact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFeedback("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok)
        throw Error(result.error || "Unable to send your message.");
      setFeedback("Thank you. Your message has reached Eric’s inbox.");
      formRef.current?.reset();
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : "Unable to connect. Please try LinkedIn instead.",
      );
    } finally {
      setSending(false);
    }
  }
  return (
    <form
      id="contact-form"
      className="contact-form"
      onSubmit={contact}
      ref={formRef}
    >
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            placeholder="How should I call you?"
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder="ericayamba@gmail.com"
          />
        </label>
      </div>
      <label>
        What brings you here?
        <select name="subject">
          <option>Community partnership</option>
          <option>Education initiative</option>
          <option>Speaking & collaboration</option>
          <option>Just saying hello</option>
        </select>
      </label>
      <label>
        Your message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={4}
          placeholder="Tell me a little about what you have in mind…"
        />
      </label>
      <label className="honeypot" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="form-privacy">
        Your details are used only to respond to your enquiry and are stored in
        Eric’s private inbox.
      </p>
      <button className="button" disabled={sending}>
        {sending ? "Sending…" : "Send a message"} <Arrow />
      </button>
      {feedback && (
        <p role="status" className="form-feedback">
          {feedback}
        </p>
      )}
    </form>
  );
}
