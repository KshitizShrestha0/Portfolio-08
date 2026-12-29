
import { motion, useReducedMotion } from "motion/react";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaCodeBranch,
} from "react-icons/fa";

import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and user-friendly interfaces.",
    icon: FaCode,
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, color: "#D6A800" },
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Tailwind CSS", custom: "tailwind", color: "#06B6D4" },
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description: "Developing server-side applications and APIs.",
    icon: FaServer,
    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "Express.js", custom: "express", color: "#17243A" },
      { name: "REST APIs", icon: FaCodeBranch, color: "#A66A45" },
    ],
  },
  {
    number: "03",
    title: "Database",
    description: "Working with data storage and management.",
    icon: FaDatabase,
    skills: [
      { name: "MongoDB", custom: "mongodb", color: "#47A248" },
      { name: "Mongoose", custom: "mongoose", color: "#880000" },
    ],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    description: "Tools I use while developing projects.",
    icon: FaTools,
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#17243A" },
      { name: "VS Code", custom: "vscode", color: "#007ACC" },
      { name: "Figma", custom: "figma", color: "#F24E1E" },
    ],
  },
];

function BrandMark({ type }) {
  if (type === "tailwind") {
    return (
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 19C12 13 16.5 10 23 10C31 10 33 16 37 17C39 17.5 41 17 43 15C41 21 36.5 24 30 24C22 24 20 18 16 17C14 16.5 12 17 10 19ZM5 32C7 26 11.5 23 18 23C26 23 28 29 32 30C34 30.5 36 30 38 28C36 34 31.5 37 25 37C17 37 15 31 11 30C9 29.5 7 30 5 32Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (type === "express") {
    return (
      <span className="font-mono text-[27px] font-bold tracking-[-3px]">
        ex
      </span>
    );
  }

  if (type === "mongodb") {
    return (
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 4C18 13 12 19 13 28C14 36 19 41 23 44L24 47L26 44C31 40 35 34 35 27C35 18 29 11 24 4Z"
          fill="currentColor"
        />
        <path
          d="M24 12V43"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "mongoose") {
    return (
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 38V10L17 24L24 12L31 24L40 10V38"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "vscode") {
    return (
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M34 5L12 23L5 18L2 21V27L5 30L12 25L34 43L45 38V10L34 5Z"
          fill="currentColor"
        />
        <path
          d="M34 13V35L19 24L34 13Z"
          fill="white"
        />
      </svg>
    );
  }

  if (type === "figma") {
    return (
      <svg
        viewBox="0 0 48 48"
        className="h-10 w-10"
        aria-hidden="true"
      >
        <path
          d="M16 4H24V18H16C12 18 9 15 9 11C9 7 12 4 16 4Z"
          fill="#F24E1E"
        />
        <path
          d="M24 4H32C36 4 39 7 39 11C39 15 36 18 32 18H24V4Z"
          fill="#FF7262"
        />
        <path
          d="M9 25C9 21 12 18 16 18H24V32H16C12 32 9 29 9 25Z"
          fill="#A259FF"
        />
        <circle cx="31.5" cy="25" r="7" fill="#1ABCFE" />
        <path
          d="M16 32H24V39C24 43 21 46 17 46C13 46 10 43 10 39C10 35 13 32 16 32Z"
          fill="#0ACF83"
        />
      </svg>
    );
  }

  return null;
}

function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="bg-[var(--bg)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="What I Work With"
          title="Technologies & Skills"
          description="The tools and technologies I'm learning and using to build practical web applications."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.12,
              },
            },
          }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <motion.article
                key={group.number}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: reduceMotion ? 0 : 35,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -6,
                        transition: { duration: 0.25 },
                      }
                }
                className="group rounded-2xl border border-[var(--border)] bg-white p-7 shadow-[var(--shadow-sm)] transition-shadow duration-300 hover:shadow-[var(--shadow-md)] sm:p-9"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[0.2em] text-[var(--accent)]">
                    {group.number}
                  </span>

                  <GroupIcon className="text-2xl text-[var(--color-sage)]" />
                </div>

                <h3 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
                  {group.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                  {group.description}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={
                          reduceMotion
                            ? {}
                            : {
                                y: -4,
                                transition: { duration: 0.2 },
                              }
                        }
                        className="flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-2 py-4 text-center transition-colors duration-300 hover:border-[var(--accent)] hover:bg-white"
                      >
                        {skill.custom ? (
                          <span
                            className="flex h-10 w-10 items-center justify-center"
                            style={{ color: skill.color }}
                          >
                            <BrandMark type={skill.custom} />
                          </span>
                        ) : (
                          <SkillIcon
                            className="text-3xl sm:text-4xl"
                            style={{ color: skill.color }}
                            aria-hidden="true"
                          />
                        )}

                        <span className="text-xs font-semibold text-[var(--text)] sm:text-sm">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <p className="mt-8 text-sm leading-7 text-[var(--text-muted)]">
          Continuously learning, practicing, and improving through projects.
        </p>
      </Container>
    </section>
  );
}

export default Skills;
