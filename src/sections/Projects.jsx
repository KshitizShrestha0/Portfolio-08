import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { apiRequest } from "../lib/api";

import edunexaPreview from "../assets/edunexa-preview.png";
import nexoraPreview from "../assets/nexora-preview.png";
import calculatorPreview from "../assets/calculator-preview.png";
import todolistPreview from "../assets/todolist-preview.png";

const projectDetails = {
  Edunexa: {
    displayName: "Edunexa",
    category: "Student Management Platform",
    description:
      "A student-focused platform to manage academic activities, assignments, examinations, notes, fees, and communication.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "JWT",
    ],
    live: "https://edunexa-lemon-two.vercel.app/login",
    status: "Live Project",
    preview: edunexaPreview,
  },

  Nexora: {
    displayName: "Nexora",
    category: "Real-Time Chat Application",
    description:
      "A full-stack application with real-time messaging, online presence, and seamless communication features.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Cloudinary",
      "JWT",
    ],
    live: "https://nexora-phi-lyart.vercel.app/",
    status: "In Development",
    preview: nexoraPreview,
  },

 calculator: {
  displayName: "Calculator App",
  category: "Calculator Application",
  description:
    "A responsive calculator application built with React, Tailwind CSS, and JavaScript.",
  technologies: ["React", "Tailwind CSS", "JavaScript"],
  live: "",
  status: "Completed",
  preview: calculatorPreview,
},

  Todolist: {
    displayName: "To-Do List",
    category: "Task Management Application",
    description:
      "A responsive task management application built with React, Tailwind CSS, and Redux to organize and manage daily tasks.",
    technologies: ["React", "Tailwind CSS", "Redux Toolkit", "JavaScript"],
    live: "",
    status: "Completed",
    preview: todolistPreview,
  },
};

const actionClass =
  "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--color-navy)] px-4 py-3 text-sm font-semibold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] hover:!text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

function Projects() {
  const reduceMotion = useReducedMotion();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest("/projects/public");

        if (isMounted) {
          setProjects(data.projects || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || "Unable to load projects. Please try again later."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const getProjectData = (project, index) => {
    const details = projectDetails[project.name] || {};

    // Use the manually defined project technologies instead of
    // relying only on GitHub's primary language.
    const technologies =
      details.technologies?.length > 0
        ? details.technologies
        : [
            ...(project.language ? [project.language] : []),
            ...(Array.isArray(project.topics) ? project.topics : []),
          ];

    return {
      ...project,
      displayName: details.displayName || project.name,
      number: String(index + 1).padStart(2, "0"),
      category: details.category || "GitHub Project",
      description:
        project.description ||
        details.description ||
        "A software project built to explore and improve practical development skills.",
      technologies: [...new Set(technologies)],
      live: details.live || "",
      status: details.status || "GitHub Project",
      preview: details.preview || null,
    };
  };

  return (
    <section
      id="projects"
      className="bg-[var(--surface)] py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I've Built"
          description="Practical projects where I turn ideas into working web applications and improve my development skills."
        />

        {loading ? (
          <div className="py-20 text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
            <p className="text-sm text-[var(--text-muted)]">
              Loading projects...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
            <p className="font-semibold text-red-700">
              Unable to load projects
            </p>
            <p className="mt-2 text-sm text-red-600">{error}</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-6 py-14 text-center">
            <h3 className="text-xl font-semibold text-[var(--text)]">
              No projects available yet
            </h3>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Projects will appear here when they are published.
            </p>
          </div>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.12,
                },
              },
            }}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((item, index) => {
              const project = getProjectData(item, index);

              return (
                <motion.article
                  key={project._id}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: reduceMotion ? 0 : 30,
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
                  whileHover={reduceMotion ? {} : { y: -6 }}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_18px_45px_rgba(23,36,58,0.09)]"
                >
                  {/* Project Screenshot */}
                  {project.preview && (
                    <div className="aspect-video overflow-hidden border-b border-[var(--border)] bg-white">
                      <img
                        src={project.preview}
                        alt={`${project.displayName} application screenshot`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  {/* Project Header */}
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-6 py-5 sm:px-7">
                    <span className="text-xs font-bold tracking-[0.2em] text-[var(--accent)]">
                      PROJECT / {project.number}
                    </span>

                    <span className="rounded-full border border-[var(--border)] bg-white px-3 py-1.5 text-[10px] font-semibold text-[var(--text-muted)]">
                      {project.status}
                    </span>
                  </div>

                  {/* Project Content */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-sage)]">
                        {project.category}
                      </p>

                      <h3 className="mt-4 break-words text-2xl font-bold tracking-tight text-[var(--color-navy)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-3xl">
                        {project.displayName}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">
                        {project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="mt-8">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-sage)]">
                          Technologies
                        </span>
                        <span className="h-px flex-1 bg-[var(--border)]" />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.length > 0 ? (
                          project.technologies.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-md border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              {technology}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-[var(--text-muted)]">
                            Not specified
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={actionClass}
                          aria-label={`View ${project.displayName} source code on GitHub`}
                        >
                          <FaGithub className="text-base" />
                          Check Code
                          <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      ) : (
                        <span className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#E8E4DC] px-3 py-2 text-xs font-semibold text-[var(--text-muted)]">
                          Code Unavailable
                        </span>
                      )}

                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={actionClass}
                          aria-label={`View ${project.displayName} live demo`}
                        >
                          <FaExternalLinkAlt className="text-xs" />
                          Live Demo
                        </a>
                      ) : (
                        <span className="flex min-h-11 flex-1 items-center justify-center rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--text-muted)]">
                          Demo Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </Container>
    </section>
  );
}

export default Projects;
