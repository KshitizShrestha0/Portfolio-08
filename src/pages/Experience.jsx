import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  FaCertificate,
  FaBriefcase,
  FaGraduationCap,
  FaEye,
  FaTimes,
  FaCalendarAlt,
  FaBuilding,
} from "react-icons/fa";

import Container from "../components/Container";

const certificates = [
  {
    number: "01",
    title: "Sabaiका Lagi AI – 4 Days AI Training",
    type: "Digital Certificate",
    date: "28 December 2026",
    organization: "Digital Solution Pvt. Ltd.",
    description:
      "Successfully completed the Sabaiका Lagi AI – 4 Days AI Training for Students, conducted online by Digital Solution Pvt. Ltd.",
    achievement:
      "Successfully passed the final assessment on the occasion of Digital Solution Pvt. Ltd.'s 4th Anniversary.",
    image: "/certificates/certificate-1.webp",
    icon: FaCertificate,
  },
  {
    number: "02",
    title: "Basic Web Development and Version Control Training",
    type: "Physical Certificate",
    date: "March 22 – April 7, 2026",
    organization: "Tech AI College of Management & Law",
    description:
      "Successfully completed the Basic Web Development and Version Control Training organized by Tech AI College of Management & Law.",
    achievement:
      "Completed practical training in web development and version control.",
    image: "/certificates/certificate-2.webp",
    icon: FaGraduationCap,
  },
  {
    number: "03",
    title: "COAS Grand Science Exhibition (5th)",
    type: "Physical Certificate",
    date: "04 – 06 Falgun, 2081 B.S.",
    organization: "Ripumardini Sainik Mahavidyalaya",
    description:
      "Received a Scholastic Appreciation certificate for participating in the Chief of the Army Staff (COAS) Grand Science Exhibition organized by Ripumardini Sainik Mahavidyalaya, Bansbari, Kathmandu.",
    achievement:
      "Recognized for participation in the 5th COAS Grand Science Exhibition.",
    image: "/certificates/certificate-3.webp",
    icon: FaGraduationCap,
  },
  {
    number: "04",
    title: "AI for Everyone: From Prompts to Publishing a Website",
    type: "Digital Certificate",
    date: "2 January 2027",
    organization: "HamroSikshya (Zyroq Ventures Pvt. Ltd.)",
    description:
      "Successfully completed the AI for Everyone: From Prompts to Publishing a Website course offered by HamroSikshya.",
    achievement:
      "Verified certificate (ID: QRN6GE89D6) awarded for dedication, hard work, and commitment to learning.",
    image: "/certificates/certificate-4.webp",
    icon: FaCertificate,
  },
];

const experiences = [
  {
    number: "01",
    title: "Edunexa",
    role: "Independent Full-Stack Project",
    description:
      "Developed an education management platform using the MERN stack, focusing on practical full-stack development and application features.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    number: "02",
    title: "Nexora",
    role: "Independent Full-Stack Project",
    description:
      "Built a real-time chat application to practice full-stack development, real-time communication, and backend integration.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
    ],
  },
];

function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const reveal = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!selectedCertificate) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedCertificate]);

  return (
    <section
      id="experience"
      className="scroll-mt-24 overflow-hidden bg-[var(--bg)] text-[var(--text)]"
    >
      {/* Page Header */}
      <div className="border-b border-[var(--border)] bg-[var(--color-cream)]">
        <Container>
          <motion.div
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-4xl py-16 sm:py-20 lg:py-24"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-sm">
              My Journey
            </p>

            <h2 className="font-[var(--font-display)] text-3xl font-bold leading-tight text-[var(--text)] sm:text-4xl md:text-5xl lg:text-6xl">
              Experience &{" "}
              <span className="text-[var(--accent)]">
                Certificates
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--text-muted)] sm:mt-6 sm:text-base sm:leading-8">
              A collection of my learning achievements, certifications,
              and practical experience through building meaningful
              development projects.
            </p>
          </motion.div>
        </Container>
      </div>

      {/* Certificates */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="mb-8 sm:mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] sm:text-sm">
                Learning Achievements
              </p>

              <h3 className="font-[var(--font-display)] text-2xl font-bold text-[var(--text)] sm:text-3xl md:text-4xl">
                My Certifications
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
                Every certificate represents a step forward in my
                learning and professional development journey.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {certificates.map((certificate) => {
                const Icon = certificate.icon;

                return (
                  <article
                    key={certificate.number}
                    className="group flex min-w-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-lg sm:p-5 lg:p-6"
                  >
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold tracking-widest text-[var(--accent)]">
                        {certificate.number}
                      </span>

                      <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]">
                        {certificate.type}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedCertificate(certificate)
                      }
                      aria-label={`View ${certificate.title}`}
                      className="group/preview relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--color-cream)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <img
                        src={certificate.image}
                        alt={certificate.title}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover/preview:scale-105"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-navy)]/0 opacity-0 transition-all duration-300 group-hover/preview:bg-[var(--color-navy)]/65 group-hover/preview:opacity-100">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[var(--color-navy)] shadow-lg">
                          <FaEye />
                          View Certificate
                        </span>
                      </div>
                    </button>

                    <div className="mt-5 flex flex-1 flex-col">
                      <div className="flex items-start gap-2">
                        <Icon
                          className="mt-1 shrink-0 text-[var(--accent)]"
                          size={17}
                        />
                        <h4 className="text-lg font-bold leading-snug text-[var(--text)]">
                          {certificate.title}
                        </h4>
                      </div>

                      <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                        {certificate.description}
                      </p>

                      <div className="mt-5 space-y-3 border-t border-[var(--border)] pt-4">
                        <div className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                          <FaCalendarAlt className="mt-1 shrink-0 text-[var(--accent)]" />
                          <span>{certificate.date}</span>
                        </div>

                        <div className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                          <FaBuilding className="mt-1 shrink-0 text-[var(--accent)]" />
                          <span>{certificate.organization}</span>
                        </div>

                        <p className="text-sm leading-6 text-[var(--text-muted)]">
                          {certificate.achievement}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedCertificate(certificate)
                        }
                        className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--accent)] transition-colors duration-300 hover:text-[var(--color-brown-dark)]"
                      >
                        View Certificate
                        <FaEye size={13} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Experience */}
      <section className="border-t border-[var(--border)] bg-[var(--color-cream)] py-16 sm:py-20 lg:py-24">
        <Container>
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <div className="mb-8 sm:mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] sm:text-sm">
                Practical Learning
              </p>

              <h3 className="font-[var(--font-display)] text-2xl font-bold text-[var(--text)] sm:text-3xl md:text-4xl">
                My Experience
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
                My practical development journey through independent
                projects and continuous learning.
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6">
              {experiences.map((experience) => (
                <article
                  key={experience.number}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-all duration-300 hover:border-[var(--accent)]/50 hover:shadow-md sm:p-7 lg:p-8"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-navy)] text-white">
                      <FaBriefcase size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
                          {experience.title}
                        </h4>

                        <span className="rounded-full bg-[var(--color-cream)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                          Personal Project
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-semibold text-[var(--accent)]">
                        {experience.role}
                      </p>

                      <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-muted)]">
                        {experience.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--text-muted)]"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Certificate Preview Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-navy)]/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedCertificate(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {selectedCertificate.type}
                </p>

                <h3
                  id="certificate-modal-title"
                  className="mt-1 text-sm font-bold text-[var(--text)] sm:text-lg"
                >
                  {selectedCertificate.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition-colors hover:bg-[var(--color-cream)] hover:text-[var(--accent)]"
              >
                <FaTimes />
              </button>
            </div>

            <div className="min-h-[200px] flex-1 overflow-auto bg-[var(--color-cream)] p-2 sm:p-6">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="mx-auto h-auto max-h-[70vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Experience;