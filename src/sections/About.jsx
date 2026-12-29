
import { motion, useReducedMotion } from "motion/react";
import Container from "../components/Container";
import heroPortrait from "../assets/hero-portrait.png";

function About() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--bg)] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* Left Side - About Content */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative z-10"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[var(--accent)]/40 px-5 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              <span className="text-sm font-semibold tracking-wide text-[var(--text)]">
                About Me
              </span>
            </div>

            <h2 className="font-display text-5xl font-bold leading-[1.12] tracking-tight text-[var(--text)] sm:text-6xl lg:text-[72px]">
              About{" "}
              <span className="text-[var(--accent)]">Me</span>
            </h2>

            <p className="mt-5 text-lg font-medium tracking-wide text-[var(--text-muted)] sm:text-xl">
              Developer
              <span className="mx-3 text-[var(--accent)]">•</span>
              Learner
              <span className="mx-3 text-[var(--accent)]">•</span>
              Dreamer
            </p>

            <div className="mt-8 max-w-xl space-y-5">
              <p className="text-base leading-8 text-[var(--text-muted)] sm:text-lg">
                I'm Kshitiz Shrestha, a BSc CSIT student passionate about
                full-stack development. I enjoy turning ideas into practical
                digital solutions and creating meaningful web experiences.
              </p>

              <p className="text-base leading-8 text-[var(--text-muted)] sm:text-lg">
                Currently, I'm developing my skills in the MERN stack,
                exploring modern technologies, and building projects to
                strengthen my practical knowledge.
              </p>

              <p className="text-base leading-8 text-[var(--text-muted)] sm:text-lg">
                My goal is to become a skilled full-stack developer,
                contribute to meaningful projects, and gain real-world
                experience through internship opportunities.
              </p>
            </div>

            {/* Know More Button */}
            <div className="mt-9">
              <a
                href="#skills"
                className="inline-flex items-center gap-3 rounded-full bg-[var(--color-navy)] px-8 py-4 text-sm font-semibold !text-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                Know More
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Bottom Details */}
            <div className="mt-12 grid gap-6 border-t border-[var(--border)] pt-7 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Currently focused on
                </p>
                <p className="mt-2 font-semibold text-[var(--text)]">
                  Full-Stack Web Development
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Looking forward to
                </p>
                <p className="mt-2 font-semibold text-[var(--text)]">
                  Internship & Practical Experience
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Editorial Portrait Design */}
          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[480px] lg:ml-auto"
          >
            {/* Offset Copper Frame */}
            <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-tl-[110px] rounded-br-[100px] bg-[var(--accent)] sm:translate-x-7 sm:translate-y-7" />

            {/* Outer Border Frame */}
            <div className="absolute -inset-3 -translate-x-2 -translate-y-2 rounded-tl-[110px] rounded-br-[100px] border border-[var(--color-navy)]/30" />

            {/* Portrait */}
            <div className="relative z-10 overflow-hidden rounded-tl-[110px] rounded-br-[100px] border-[8px] border-white bg-[#EAE4DA] shadow-[var(--shadow-lg)] sm:border-[10px]">
              <img
                src={heroPortrait}
                alt="Portrait of Kshitiz Shrestha"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>

            {/* Vertical Editorial Label */}
            <div className="absolute -left-4 top-1/2 z-20 hidden -translate-y-1/2 -rotate-90 rounded-full border border-[var(--border)] bg-white px-5 py-2.5 shadow-sm sm:block">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--color-navy)]">
                The Person Behind The Code
              </p>
            </div>

            {/* Bottom Caption */}
            <motion.div
              whileHover={
                reduceMotion
                  ? {}
                  : {
                      x: 5,
                      transition: { duration: 0.25 },
                    }
              }
              className="absolute -bottom-7 -right-2 z-20 border border-[var(--border)] bg-white px-6 py-5 shadow-[var(--shadow-md)] sm:-right-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Building & Learning
              </p>
              <p className="mt-1 font-semibold text-[var(--text)]">
                One project at a time.
              </p>
            </motion.div>

            {/* Decorative Number */}
            <div className="absolute -right-2 -top-8 z-0 font-display text-7xl font-bold text-[var(--color-navy)]/10 sm:-right-5 sm:text-8xl">
              01
            </div>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}

export default About;
