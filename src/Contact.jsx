import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";
export function Contact({ resume }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
      setStatus("Local preview only. Please email me directly.");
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
      setStatus("Submission failed. Please email me directly.");
    }
  }
  return (
    <>
      <button
        type="button"
        className="button"
        aria-expanded={open}
        aria-controls="message"
        onClick={() => setOpen(!open)}
      >
        Get in Touch <Plus aria-hidden="true" />
      </button>
      <a href={resume}>
        View Résumé <ArrowUpRight />
      </a>
      <form
        id="message"
        hidden={!open}
        aria-label="Send a message"
        name="portfolio-contact"
        method="POST"
        onSubmit={send}
      >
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
    </>
  );
}
