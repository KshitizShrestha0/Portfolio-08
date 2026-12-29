
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaExternalLinkAlt,
} from "react-icons/fa";
import Container from "../components/Container";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xnpvwgyv";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const validateForm = (form) => {
  const errors = {};

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = "Please enter a name with at least 2 characters.";
  } else if (form.name.trim().length > 80) {
    errors.name = "Name must be less than 80 characters.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!form.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!form.subject.trim() || form.subject.trim().length < 3) {
    errors.subject = "Subject must contain at least 3 characters.";
  } else if (form.subject.trim().length > 100) {
    errors.subject = "Subject must be less than 100 characters.";
  }

  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = "Message must contain at least 10 characters.";
  } else if (form.message.trim().length > 2000) {
    errors.message = "Message must be less than 2000 characters.";
  }

  return errors;
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const animationProps = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.15 },
        variants: fadeUp,
      };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    if (status !== "idle") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setFeedback("Please correct the highlighted fields.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `Portfolio Contact: ${form.subject.trim()}`,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result?.errors?.[0]?.message ||
            "Something went wrong. Please try again."
        );
      }

      setForm(initialForm);
      setErrors({});
      setStatus("success");
      setFeedback(
        "Your message has been sent successfully. Thank you for reaching out!"
      );
    } catch (error) {
      setStatus("error");
      setFeedback(
        error.message || "Unable to send your message. Please try again."
      );
    }
  };

  const inputClass = (field) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-[var(--text)] outline-none transition-all duration-300 placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10 ${
      errors[field]
        ? "border-red-400"
        : "border-[var(--border)]"
    }`;

  return (
    <section
      id="contact"
      className="bg-[var(--bg)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <motion.div {...animationProps} className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            Get In Touch
          </span>

          <h2 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--text)] sm:text-4xl lg:text-5xl">
            Let's Build Something
            <span className="block text-[var(--accent)]">
              Meaningful Together.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--text-muted)] sm:text-base">
            Have a project idea, an opportunity, or just want to connect?
            Feel free to send me a message. I'd be happy to hear from you.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Contact Information */}
          <motion.div
            {...animationProps}
            className="flex flex-col rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[var(--shadow-sm)] sm:p-9"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Contact Information
              </span>

              <h3 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-[var(--text)] sm:text-3xl">
                Let's Talk
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                I'm a BSc CSIT student currently in my third semester,
                learning the MERN stack and exploring software development
                through practical projects.
              </p>

              <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                I'm currently learning, building projects, and looking
                for internship opportunities where I can improve my skills
                and gain practical experience.
              </p>
            </div>

            <div className="mt-9 space-y-5">
              <a
                href="mailto:shresthakshitiz102@gmail.com"
                className="group flex items-center gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-cream)] text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                  <FaEnvelope size={17} />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs text-[var(--text-muted)]">
                    Email Me
                  </span>
                  <span className="mt-1 block break-all text-sm font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    shresthakshitiz102@gmail.com
                  </span>
                </span>
              </a>

              <a
                href="https://github.com/KshitizShrestha0"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-cream)] text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                  <FaGithub size={19} />
                </span>

                <span>
                  <span className="block text-xs text-[var(--text-muted)]">
                    GitHub
                  </span>
                  <span className="mt-1 flex items-center gap-2 text-sm font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    KshitizShrestha0
                    <FaExternalLinkAlt size={10} />
                  </span>
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/kshitiz-shrestha-164275400/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-cream)] text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                  <FaLinkedin size={18} />
                </span>

                <span>
                  <span className="block text-xs text-[var(--text-muted)]">
                    LinkedIn
                  </span>
                  <span className="mt-1 flex items-center gap-2 text-sm font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    Connect with me
                    <FaExternalLinkAlt size={10} />
                  </span>
                </span>
              </a>
            </div>

            <div className="mt-auto border-t border-[var(--border)] pt-7">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-sage)] opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-sage)]" />
                </span>

                <span className="text-sm font-medium text-[var(--text)]">
                  Open to internship opportunities
                </span>
              </div>

              <p className="mt-3 text-xs leading-6 text-[var(--text-muted)]">
                Interested in learning, collaborating, and contributing
                to meaningful software projects.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            {...animationProps}
            className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[var(--shadow-sm)] sm:p-9"
          >
            <div className="mb-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Send a Message
              </span>

              <h3 className="mt-3 font-[var(--font-display)] text-2xl font-semibold text-[var(--text)] sm:text-3xl">
                I'd Love to Hear From You.
              </h3>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    maxLength={80}
                    className={inputClass("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />

                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-[var(--text)]"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    maxLength={254}
                    className={inputClass("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />

                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-[var(--text)]"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  maxLength={100}
                  className={inputClass("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                />

                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-red-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-[var(--text)]"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  maxLength={2000}
                  className={`${inputClass("message")} resize-y`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                />

                <div className="mt-1.5 flex items-center justify-between gap-3">
                  {errors.message ? (
                    <p id="message-error" className="text-xs text-red-600">
                      {errors.message}
                    </p>
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">
                      Minimum 10 characters
                    </span>
                  )}

                  <span className="shrink-0 text-xs text-[var(--text-muted)]">
                    {form.message.length}/2000
                  </span>
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg px-4 py-3 text-sm ${
                    status === "success"
                      ? "border border-green-200 bg-green-50 text-green-700"
                      : "border border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[var(--color-navy)] px-7 py-4 text-sm font-semibold !text-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "loading" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <FaPaperPlane size={13} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
