import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

import Container from "./Container";

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/KshitizShrestha0",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/kshitiz-shrestha-164275400/",
    icon: FaLinkedinIn,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/kshitiz40568/",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/kshitiz.shrestha.159755/",
    icon: FaFacebookF,
  },
];

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-3 md:gap-8">
          {/* Brand */}
          <div>
            <a
              href="#home"
              aria-label="Go to homepage"
              className="inline-flex flex-col items-start"
            >
              <img
                src="/logo.png"
                alt="Kshitiz Shrestha Logo"
                className="h-28 w-28 object-contain transition-transform duration-300 hover:scale-105 sm:h-32 sm:w-32"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--text-muted)]">
              BSc CSIT student passionate about building meaningful digital
              experiences and learning modern web technologies.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--text)]">
              Get in Touch
            </h3>

            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
              Have a project idea or want to connect? Feel free to reach out.
            </p>

            <a
              href="mailto:shresthakshitiz102@gmail.com"
              className="mt-4 inline-flex items-center gap-3 text-sm font-medium text-[var(--text)] transition-colors duration-300 hover:text-[var(--accent)]"
            >
              <FaEnvelope className="shrink-0 text-[var(--accent)]" />
              <span className="break-all">shresthakshitiz102@gmail.com</span>
            </a>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--text)]">
              Connect With Me
            </h3>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--text-muted)]">
              Feel free to connect, share ideas, and start a conversation about
              technology, projects, or future opportunities.
            </p>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${social.name} profile`}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-navy)] !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] hover:!text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex justify-center border-t border-[var(--border)] py-6">
          <p className="text-center text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Kshitiz Shrestha. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
