import { motion, useReducedMotion } from "motion/react";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaCode,
  FaBullseye,
  FaArrowRight,
} from "react-icons/fa";

import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";

const learningAreas = [
  "MERN Stack",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Web Development",
  "Software Development",
];

function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="bg-[var(--bg)] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Academic Background"
          title="Education & Learning"
          description="Building my academic foundation while continuously exploring software development and modern technologies."
        />

        <div className="mt-11 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Education Card */}
          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_8px_28px_rgba(23,36,58,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_16px_35px_rgba(23,36,58,0.08)] sm:p-7"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[var(--color-cream)] opacity-60 transition-transform duration-500 group-hover:scale-110" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-cream)] text-[var(--accent)]">
                  <FaGraduationCap className="text-lg" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Current Education
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                    Third Semester
                  </p>
                </div>
              </div>

              <h3 className="mt-6 text-2xl font-bold leading-snug text-[var(--color-navy)] sm:text-3xl">
                Bachelor of Science in Computer Science and Information Technology
              </h3>

              <p className="mt-3 text-base font-semibold text-[var(--accent)]">
                Tech ai College of Management and law
              </p>

              <div className="my-5 h-px bg-[var(--border)]" />

              <p className="text-sm leading-7 text-[var(--text-muted)] sm:text-base">
                I am currently pursuing my BSc CSIT degree, building a strong
                foundation in computer science, programming, and information
                technology while exploring practical software development.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Computer Science", "Programming", "Information Technology"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border)] bg-[var(--color-cream)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Learning & Career Goal */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : 25,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_8px_28px_rgba(23,36,58,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_16px_35px_rgba(23,36,58,0.08)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-cream)] text-[var(--accent)]">
                  <FaLaptopCode className="text-base" />
                </div>

                <h3 className="text-xl font-bold text-[var(--color-navy)]">
                  What I'm Learning
                </h3>
              </div>

              <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                Alongside my academic studies, I am learning modern web
                technologies and the MERN stack through self-study and
                practical projects.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {learningAreas.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-2xl bg-[var(--color-navy)] p-6 text-white shadow-[0_10px_28px_rgba(23,36,58,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(23,36,58,0.18)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <FaBullseye className="text-lg text-[#D9A47E]" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D9A47E]">
                  Future Career Goal
                </p>
              </div>

              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                Aspiring Software Engineer
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/75">
                My goal is to become a software engineer by continuously
                learning, building real-world projects, and improving my
                problem-solving and development skills.
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#E8C4A8]">
                Learning today, building for tomorrow
                <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </motion.div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-7 flex items-center gap-3 text-sm leading-7 text-[var(--text-muted)]"
        >
          <FaCode className="shrink-0 text-[var(--accent)]" />
          Beyond academics, I continue learning through self-study,
          experimentation, and practical projects.
        </motion.p>
      </Container>
    </section>
  );
}

export default Education;