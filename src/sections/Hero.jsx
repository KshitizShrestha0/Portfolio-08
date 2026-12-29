
import Container from "../components/Container";
import heroPortrait from "../assets/hero-portrait.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-[var(--bg)] py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">

          {/* Hero Content */}
          <div className="relative z-10 max-w-2xl">

            {/* Developer Label */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--accent)]" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)] sm:text-sm">
                Aspiring Full-Stack Developer
              </p>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl font-bold leading-[1.12] tracking-[-0.045em] text-[var(--text)] sm:text-6xl lg:text-[68px]">
              Hello, I'm
              <span className="mt-1 block font-semibold text-[var(--accent)]">
                Kshitiz Shrestha.
              </span>
              <span className="mt-2 block font-sans text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[55px]">
                I build for the web.
              </span>
            </h1>

            {/* Introduction */}
            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--text-muted)] sm:text-lg">
              I'm a BSc CSIT student passionate about web development.
              Currently learning modern technologies and building practical
              projects while working towards becoming a skilled full-stack
              developer.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">

              <a
                href="#projects"
              className="inline-flex items-center gap-3 rounded-lg bg-[var(--color-navy)] px-7 py-4 text-sm font-semibold !text-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                Explore Projects
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-lg border border-[var(--border)] bg-white px-7 py-4 text-sm font-semibold text-[var(--text)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                Get in Touch
                <span aria-hidden="true">→</span>
              </a>

            </div>

            {/* Availability */}
            <div className="mt-12 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-sage)] opacity-30" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-sage)]" />
              </span>

              <p className="text-sm font-medium text-[var(--text-muted)]">
                Open to internship opportunities
              </p>
            </div>
          </div>

          {/* Hero Portrait */}
          <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">

            {/* Decorative Background */}
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[var(--color-sage)]/40 sm:-right-8 sm:-top-8" />

            <div className="absolute -bottom-6 -left-6 h-36 w-36 rounded-full bg-[#EADFD1]/70 blur-2xl" />

            {/* Portrait Frame */}
            <div className="relative overflow-hidden rounded-t-[48%] rounded-b-2xl border-[10px] border-white bg-[#EAE4DA] shadow-[var(--shadow-lg)] sm:border-[14px]">

              <img
                src={heroPortrait}
                alt="Kshitiz Shrestha, aspiring full-stack developer"
                className="aspect-[4/5] w-full object-cover object-center"
                fetchPriority="high"
              />

            </div>

            {/* Floating Caption */}
            <div className="absolute -bottom-5 -left-3 rounded-xl border border-[var(--border)] bg-white px-5 py-4 shadow-[var(--shadow-md)] sm:-left-10">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                Building & Learning
              </p>
              <p className="mt-1 font-semibold text-[var(--text)]">
                One project at a time.
              </p>
            </div>

            {/* Decorative Label */}
            <div className="absolute -right-2 top-12 hidden rounded-full border border-[var(--border)] bg-white/90 px-4 py-2 text-xs font-semibold tracking-wide text-[var(--text-muted)] shadow-sm sm:block">
              Developer Portfolio
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;
