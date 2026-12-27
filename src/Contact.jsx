import { useState } from "react";
export function Contact() {
  const [status, setStatus] = useState("");
  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
      setStatus("Local preview only. Please use the email link above.");
      return;
    }
    setStatus("Sending…");
    try {
      const body = new URLSearchParams();
      for (const [key, value] of new FormData(form))
        body.append(key, String(value));
      const response = await fetch("/", {
        method: "POST",
        body,
      });
      if (!response.ok || response.redirected) throw new Error();
      form.reset();
      setStatus("Thank you. Your message was submitted.");
    } catch {
      setStatus("Submission failed. Please use the email link above.");
    }
  }
  return (
    <details>
      <summary>Send a message</summary>
      <form name="portfolio-contact" method="POST" onSubmit={send}>
        <input type="hidden" name="form-name" value="portfolio-contact" />
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows={5} required />
        </label>
        <button className="button" disabled={status === "Sending…"}>
          Send message
        </button>
        <p role="status">{status}</p>
      </form>
    </details>
  );
}
