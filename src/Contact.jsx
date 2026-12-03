import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus({ type: "sending", message: "Sending..." });

    try {
      const response = await fetch("https://formspree.io/f/moedgkvd", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      const result = await response.json();

      if (!response.ok) {
        const errors = Array.isArray(result.errors)
          ? result.errors.map((error) => error.message).join(" ")
          : "Please try again.";
        setStatus({ type: "error", message: `Message not sent. ${errors}` });
        return;
      }

      form.reset();
      setStatus({ type: "success", message: "Your message has been sent." });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus({
        type: "error",
        message: "Could not connect. Please try again later.",
      });
    }
  };

  return (
    <main className="contact">
      <h1>Contact us</h1>
      <p>Send our team a message.</p>

      <form onSubmit={handleSubmit} aria-busy={status.type === "sending"}>
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>

        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>

        <label>
          Message
          <textarea name="message" rows="5" required />
        </label>

        <button type="submit" disabled={status.type === "sending"}>
          {status.type === "sending" ? "Sending..." : "Send message"}
        </button>

        <p className={`contact-status ${status.type}`} role="status">
          {status.message}
        </p>
      </form>
    </main>
  );
};

export default Contact;