import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  FiDownload,
  FiEye,
  FiPhone,
  FiMail,
  FiMapPin,
  FiX,
  FiGithub,
  FiExternalLink,
  FiCopy,
  FiCheck,
  FiArrowRight,
  FiCode,
  FiServer,
  FiDatabase,
  FiTool,
  FiLayers,
  FiSend,
  FiTerminal,
  FiCompass,
  FiTarget
} from "react-icons/fi";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaGraduationCap,
  FaBookOpen,
  FaSchool,
  FaBriefcase,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaGitAlt
} from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

import {
  profile,
  skills,
  education,
  experience,
  defaultProjects
} from "../data.js";
import { api } from "../api.js";
import TiltCard3D from "../components/TiltCard3D.jsx";
import ProjectVisual from "../components/ProjectVisual.jsx";

const HeroScene3D = lazy(() => import("../components/HeroScene3D.jsx"));

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <Reveal className="section-head">
    {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
    <h2 className="title">{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </Reveal>
);

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (!words?.length) return;
    const word = words[i % words.length];

    let holdTimer;
    const tick = window.setTimeout(
      () => {
        if (!del) {
          const next = word.slice(0, text.length + 1);
          setText(next);
          if (next.length === word.length) {
            holdTimer = window.setTimeout(() => setDel(true), 1200);
          }
        } else {
          const next = word.slice(0, text.length - 1);
          setText(next);
          if (next.length === 0) {
            setDel(false);
            setI((prev) => prev + 1);
          }
        }
      },
      del ? 38 : 82
    );

    return () => {
      window.clearTimeout(tick);
      window.clearTimeout(holdTimer);
    };
  }, [text, del, i, words]);

  return text;
}

/* =====================================================
   HERO SECTION — INTERACTIVE 3D DEVELOPER WORKSPACE
===================================================== */
export function Hero() {
  const typed = useTyping(profile.titles);
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform"
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-text">
        <div className="hero-badge hero-stagger">
          <span className="status-dot pulse-dot" aria-hidden="true" />
          <span>Available for MERN Stack Opportunities</span>
        </div>

        <p className="hero-hello hero-stagger">Hello, I&apos;m</p>

        <h1 className="hero-name hero-stagger">
          <span className="grad">{profile.name}</span>
        </h1>

        <p className="typed hero-stagger" aria-live="polite">
          <span className="typed-prefix">&gt;_</span> {typed}
          <span className="caret" aria-hidden="true">|</span>
        </p>

        <p className="hero-tagline hero-stagger">
          Building Modern &amp; Scalable Web Applications
        </p>

        <p className="hero-intro muted hero-stagger">
          {profile.summary}
        </p>

        <div className="hero-cta row hero-stagger">
          <a className="btn btn-primary" href="#projects">
            View Projects <FiArrowRight />
          </a>

          <a
            className="btn btn-glass"
            href={profile.resume}
            download="Anurag_Nishad_Resume.pdf"
          >
            <FiDownload /> Download Resume
          </a>

          <a className="btn btn-ghost-neon" href="#contact">
            Contact Me
          </a>
        </div>

        <div className="hero-socials row social hero-stagger">
          <span className="social-label">Connect:</span>
          {profile.linkedin && (
            <a
              aria-label="LinkedIn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
          )}
          {profile.github && (
            <a
              aria-label="GitHub"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <FaGithub />
            </a>
          )}
          {profile.instagram && (
            <a
              aria-label="Instagram"
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <FaInstagram />
            </a>
          )}
          <a aria-label="Email" href={`mailto:${profile.email}`} title="Email">
            <FiMail />
          </a>
          <a
            aria-label="Phone"
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            title="Phone"
          >
            <FiPhone />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <Suspense
          fallback={
            <div className="hero-3d-loading" aria-hidden="true">
              <div className="loader-ring loader-ring-outer" />
              <span>Initializing 3D Workspace...</span>
            </div>
          }
        >
          <HeroScene3D />
        </Suspense>
      </div>
    </section>
  );
}

/* =====================================================
   ABOUT SECTION — 3D PROFILE CARD + JOURNEY
===================================================== */
export function About() {
  const realStats = [
    { label: "Core Stack", value: "MERN", sub: "Full-Stack Focus" },
    { label: "Projects Built", value: `${defaultProjects.length}+`, sub: "In Portfolio" },
    { label: "Training Roles", value: `${experience.length}`, sub: "Hands-On Experience" },
    { label: "Diploma IT", value: "2026", sub: "Govt. Polytechnic Aurai" }
  ];

  const floatingIcons = [
    { icon: <FaReact />, color: "#61dafb", label: "React.js", cls: "fi-1" },
    { icon: <FaNodeJs />, color: "#5fa04e", label: "Node.js", cls: "fi-2" },
    { icon: <SiMongodb />, color: "#4ade80", label: "MongoDB", cls: "fi-3" },
    { icon: <SiExpress />, color: "#c4b5fd", label: "Express.js", cls: "fi-4" }
  ];

  return (
    <section id="about">
      <SectionHeading
        eyebrow="01 // ABOUT ME"
        title="Developer Profile"
        subtitle="Passionate about turning ideas into clean, responsive, full-stack web experiences."
      />

      <div className="about-layout">
        {/* Interactive 3D Profile Card */}
        <Reveal>
          <TiltCard3D className="profile-3d-card glass-card" maxTilt={10}>
            <div className="profile-holo-wrap">
              <div className="profile-holo-ring" aria-hidden="true" />
              <img
                className="profile-holo-photo"
                src={profile.photo}
                alt="Anurag Nishad - MERN Stack Developer"
                width="260"
                height="260"
                loading="lazy"
                decoding="async"
              />
              {floatingIcons.map((item) => (
                <span
                  key={item.label}
                  className={`floating-tech-chip ${item.cls}`}
                  style={{ color: item.color }}
                  title={item.label}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              ))}
            </div>

            <div className="profile-card-meta">
              <h3>{profile.name}</h3>
              <span className="profile-role">MERN Stack Developer</span>
              <p className="profile-loc">
                <FiMapPin /> {profile.location}
              </p>

              <div className="profile-card-links">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mini-social"
                >
                  <FaLinkedin /> LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mini-social"
                >
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>
          </TiltCard3D>
        </Reveal>

        {/* Right Side Details */}
        <div className="about-details">
          <Reveal delay={0.08}>
            <TiltCard3D className="glass-card summary-card" maxTilt={5}>
              <div className="summary-heading">
                <div className="summary-icon">
                  <FiTerminal />
                </div>
                <div>
                  <h4>MERN Stack Development Journey</h4>
                  <span className="summary-subtitle">Full-Stack Web Engineering</span>
                </div>
              </div>
              <p className="summary-description">{profile.summary}</p>
              <div className="about-pillars">
                <div className="pillar-item">
                  <span className="pillar-icon"><FiCompass /></span>
                  <div>
                    <b>Technical Interests</b>
                    <p>React.js interfaces, Node.js &amp; Express.js REST APIs, and MongoDB CRUD architectures.</p>
                  </div>
                </div>
                <div className="pillar-item">
                  <span className="pillar-icon"><FiLayers /></span>
                  <div>
                    <b>Development Approach</b>
                    <p>Clean component structure, responsive layouts, version control with Git &amp; GitHub, and practical problem solving.</p>
                  </div>
                </div>
                <div className="pillar-item">
                  <span className="pillar-icon"><FiTarget /></span>
                  <div>
                    <b>Career Objective</b>
                    <p>Contribute to real-world software teams while continuously sharpening Full Stack engineering skills.</p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </Reveal>

          <div className="stats-grid">
            {realStats.map((stat, idx) => (
              <Reveal key={stat.label} delay={0.12 + idx * 0.06}>
                <TiltCard3D className="stat-card glass-card" maxTilt={9}>
                  <span className="stat-value grad-sm">{stat.value}</span>
                  <b className="stat-label">{stat.label}</b>
                  <small className="stat-sub">{stat.sub}</small>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   TECHNICAL SKILLS — 3D INTERACTIVE CARDS
===================================================== */
const groupIcons = {
  Frontend: <FiCode />,
  Backend: <FiServer />,
  Database: <FiDatabase />,
  Tools: <FiTool />
};

const skillMeta = {
  HTML5: { icon: <FaHtml5 />, color: "#e34f26" },
  CSS3: { icon: <FaCss3Alt />, color: "#38bdf8" },
  JavaScript: { icon: <FaJs />, color: "#facc15" },
  "React.js": { icon: <FaReact />, color: "#61dafb" },
  Bootstrap: { icon: <FaBootstrap />, color: "#a855f7" },
  "Responsive Web Design": { icon: <FiLayers />, color: "#22d3ee" },
  "Node.js": { icon: <FaNodeJs />, color: "#4ade80" },
  "Express.js": { icon: <SiExpress />, color: "#c4b5fd" },
  "REST API": { icon: <FiServer />, color: "#38bdf8" },
  MongoDB: { icon: <SiMongodb />, color: "#22c55e" },
  Git: { icon: <FaGitAlt />, color: "#fb923c" },
  GitHub: { icon: <FaGithub />, color: "#e2e8f0" },
  "VS Code": { icon: <VscVscode />, color: "#38bdf8" }
};

export function Skills() {
  return (
    <section id="skills">
      <SectionHeading
        eyebrow="02 // TECH ARSENAL"
        title="Technical Skills"
        subtitle="Core technologies and tools I use to design, build, and ship modern web applications."
      />

      <div className="skills-grid">
        {skills.map((group, idx) => (
          <Reveal key={group.group} delay={idx * 0.08}>
            <TiltCard3D className="skill-3d-card glass-card" maxTilt={9}>
              <div className="skill-card-head">
                <span className="skill-group-icon">{groupIcons[group.group] || <FiCode />}</span>
                <div>
                  <h3>{group.group}</h3>
                  <small>{group.items.length} Technologies</small>
                </div>
              </div>

              <div className="skill-items">
                {group.items.map((item) => {
                  const meta = skillMeta[item] || { icon: <FiCode />, color: "#22d3ee" };
                  return (
                    <div key={item} className="skill-chip">
                      <span className="skill-chip-icon" style={{ color: meta.color }}>
                        {meta.icon}
                      </span>
                      <span className="skill-chip-name">{item}</span>
                    </div>
                  );
                })}
              </div>

              <div className="skill-glow-line" aria-hidden="true" />
            </TiltCard3D>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* =====================================================
   EXPERIENCE — 3D ANIMATED VERTICAL TIMELINE
===================================================== */
export function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 45%"]
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" ref={ref}>
      <SectionHeading
        eyebrow="03 // EXPERIENCE & TRAINING"
        title="Work Experience"
        subtitle="Practical internship and industrial training experience in full-stack and web development."
      />

      <div className="v-timeline">
        <div className="v-timeline-track" aria-hidden="true">
          <motion.div className="v-timeline-fill" style={{ scaleY: lineScale }} />
        </div>

        {experience.map((x, i) => (
          <motion.div
            key={x.role}
            className="v-timeline-item"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <span className="v-timeline-node" aria-hidden="true">
              <FaBriefcase />
            </span>

            <TiltCard3D className="glass-card timeline-card" maxTilt={6}>
              <div className="timeline-meta">
                <span className="pill glow-pill">{x.period}</span>
              </div>
              <h3>{x.role}</h3>
              <p className="timeline-company">{x.company}</p>
              <ul className="list">
                {x.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* =====================================================
   PROJECTS — PREMIUM 3D SHOWCASE
===================================================== */
export function Projects() {
  const [list, setList] = useState(defaultProjects);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    api("/projects")
      .then((d) => {
        if (Array.isArray(d) && d.length) setList(d);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!detail) return;
    const onKey = (e) => {
      if (e.key === "Escape") setDetail(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detail]);

  const ActionBtn = ({ href, icon, label }) =>
    href ? (
      <a
        className="btn small btn-primary"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {icon} {label}
      </a>
    ) : (
      <span className="btn small disabled" title="Link will be added soon">
        {icon} {label}: coming soon
      </span>
    );

  return (
    <section id="projects">
      <SectionHeading
        eyebrow="04 // SELECTED WORK"
        title="Featured Projects"
        subtitle="Real-world full-stack and frontend projects from my portfolio repository and database."
      />

      <div className="projects-grid">
        {list.map((p, i) => (
          <Reveal key={p._id || p.title} delay={i * 0.08}>
            <TiltCard3D className="project-3d-card glass-card" maxTilt={7}>
              <div className="project-visual-wrap">
                <ProjectVisual project={p} />
              </div>

              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="muted project-desc">{p.description}</p>

                <div className="badges">
                  {p.tech?.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-actions row">
                  <ActionBtn
                    href={p.liveUrl}
                    icon={<FiExternalLink />}
                    label="Live Demo"
                  />
                  <ActionBtn
                    href={p.githubUrl}
                    icon={<FiGithub />}
                    label="GitHub"
                  />
                  <button
                    type="button"
                    className="btn small btn-ghost-neon"
                    onClick={() => setDetail(p)}
                  >
                    Details
                  </button>
                </div>
              </div>
            </TiltCard3D>
          </Reveal>
        ))}
      </div>

      {detail && (
        <div
          className="modal"
          onClick={() => setDetail(null)}
          role="dialog"
          aria-modal="true"
          aria-label={detail.title}
        >
          <motion.div
            className="modal-box detail-modal glass-card"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="icon-btn close"
              aria-label="Close"
              onClick={() => setDetail(null)}
            >
              <FiX />
            </button>

            <ProjectVisual project={detail} />
            <h3>{detail.title}</h3>
            <p className="muted">{detail.description}</p>
            <div className="badges">
              {detail.tech?.map((t) => (
                <span key={t} className="badge">
                  {t}
                </span>
              ))}
            </div>
            <div className="row" style={{ marginTop: 20 }}>
              <ActionBtn
                href={detail.liveUrl}
                icon={<FiExternalLink />}
                label="Live Demo"
              />
              <ActionBtn
                href={detail.githubUrl}
                icon={<FiGithub />}
                label="GitHub"
              />
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}

/* =====================================================
   EDUCATION — 3D TIMELINE
===================================================== */
const eduIcons = {
  grad: <FaGraduationCap />,
  book: <FaBookOpen />,
  school: <FaSchool />
};

export function Education() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 45%"]
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="education" ref={ref}>
      <SectionHeading
        eyebrow="05 // ACADEMIC BACKGROUND"
        title="Education"
        subtitle="My academic foundation in Information Technology and science."
      />

      <div className="v-timeline">
        <div className="v-timeline-track" aria-hidden="true">
          <motion.div className="v-timeline-fill" style={{ scaleY: lineScale }} />
        </div>

        {education.map((e, i) => (
          <motion.div
            key={e.title}
            className="v-timeline-item"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <span className="v-timeline-node" aria-hidden="true">
              {eduIcons[e.icon] || <FaGraduationCap />}
            </span>

            <TiltCard3D className="glass-card timeline-card" maxTilt={6}>
              <div className="timeline-meta">
                <span className="pill glow-pill">{e.year}</span>
                <span className="pill alt">{e.level}</span>
              </div>
              <h3>{e.title}</h3>
              <p className="timeline-company">{e.place}</p>
              <p className="muted" style={{ margin: 0 }}>
                <FiMapPin /> {e.loc}
              </p>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* =====================================================
   RESUME SECTION — DOWNLOAD + PREVIEW MODAL
===================================================== */
export function Resume() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return;
    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setShow(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [show]);

  return (
    <section id="resume">
      <SectionHeading
        eyebrow="06 // CURRICULUM VITAE"
        title="Resume"
        subtitle="Download my latest resume or preview it right inside the browser."
      />

      <Reveal>
        <TiltCard3D className="glass-card resume-cta-card" maxTilt={4}>
          <div className="resume-cta-text">
            <h3>Anurag_Nishad_Resume.pdf</h3>
            <p className="muted">
              MERN Stack Developer • Diploma in Information Technology • Updated CV
            </p>
          </div>
          <div className="row" style={{ marginTop: 0 }}>
            <a
              className="btn btn-primary"
              href={profile.resume}
              download="Anurag_Nishad_Resume.pdf"
            >
              <FiDownload /> Download Resume
            </a>
            <button
              type="button"
              className="btn btn-ghost-neon"
              onClick={() => setShow(true)}
            >
              <FiEye /> Preview Resume
            </button>
          </div>
        </TiltCard3D>
      </Reveal>

      {show && (
        <div
          className="modal resume-preview-modal"
          onClick={() => setShow(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <div
            className="modal-box wide"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="icon-btn close"
              aria-label="Close"
              onClick={() => setShow(false)}
            >
              <FiX />
            </button>
            <iframe
              title="Resume preview"
              src={`${profile.resume}#page=1&zoom=page-fit`}
              className="pdf"
            />
          </div>
        </div>
      )}
    </section>
  );
}

/* =====================================================
   COPY BUTTON
===================================================== */
function CopyBtn({ text }) {
  const [ok, setOk] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setOk(true);
      window.setTimeout(() => setOk(false), 1500);
    } catch {
      // Ignore clipboard failures in restricted browsers
    }
  };

  return (
    <button
      type="button"
      className="icon-btn sm"
      aria-label={`Copy ${text}`}
      onClick={copy}
    >
      {ok ? <FiCheck /> : <FiCopy />}
    </button>
  );
}

/* =====================================================
   CONTACT SECTION — PRESERVES MONGODB BACKEND API
===================================================== */
export function Contact() {
  const empty = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  };

  const [f, setF] = useState(empty);
  const [state, setState] = useState({ status: "idle", msg: "" });

  const submit = async (e) => {
    e.preventDefault();

    if (
      !f.name.trim() ||
      !/^\S+@\S+\.\S+$/.test(f.email.trim()) ||
      !/^\+?[0-9\s()-]{10,15}$/.test(f.phone.trim()) ||
      f.message.trim().length < 10
    ) {
      return setState({
        status: "error",
        msg: "Please enter your name, valid email, valid phone number, and a message of at least 10 characters."
      });
    }

    setState({ status: "loading", msg: "" });

    try {
      await api("/contact", {
        method: "POST",
        body: {
          name: f.name.trim(),
          email: f.email.trim(),
          phone: f.phone.trim(),
          subject: f.subject.trim(),
          message: f.message.trim()
        }
      });

      setF(empty);
      setState({
        status: "ok",
        msg: "Message sent successfully! Thank you for reaching out."
      });
    } catch (err) {
      setState({
        status: "error",
        msg: err.message || "Something went wrong. Please try again."
      });
    }
  };

  const set = (k) => (e) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
  };

  const info = [
    {
      label: "Phone",
      icon: <FiPhone />,
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      action: "Call",
      copy: true
    },
    {
      label: "Email",
      icon: <FiMail />,
      value: profile.email,
      href: `mailto:${profile.email}`,
      action: "Email",
      copy: true
    },
    {
      label: "Location",
      icon: <FiMapPin />,
      value: profile.location,
      href: "https://www.google.com/maps?q=Sultanpur,+Uttar+Pradesh",
      action: "Map",
      copy: false
    }
  ];

  return (
    <section id="contact">
      <SectionHeading
        eyebrow="07 // GET IN TOUCH"
        title="Contact Me"
        subtitle="Have a project idea, internship, or developer role? Send a message directly to my inbox."
      />

      <div className="contact-grid">
        <div className="contact-side">
          <Reveal className="contact-intro">
            <h3>Let&apos;s build something together</h3>
            <p className="muted">
              Messages submitted through this form are saved securely via my Express &amp; MongoDB backend API.
            </p>
          </Reveal>

          {info.map((it, k) => (
            <Reveal key={it.label} delay={k * 0.08}>
              <TiltCard3D className="info-card glass-card" maxTilt={6}>
                <span className="info-icon">{it.icon}</span>
                <div className="info-text">
                  <small>{it.label}</small>
                  <b>{it.value}</b>
                </div>
                <div className="info-actions">
                  {it.copy && <CopyBtn text={it.value} />}
                  <a
                    className="btn small btn-ghost-neon"
                    href={it.href}
                    target={it.copy ? undefined : "_blank"}
                    rel={it.copy ? undefined : "noopener noreferrer"}
                  >
                    {it.action}
                  </a>
                </div>
              </TiltCard3D>
            </Reveal>
          ))}

          <Reveal delay={0.26} className="contact-socials">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-pill"
            >
              <FaLinkedin /> LinkedIn Profile ↗
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-pill"
            >
              <FaGithub /> GitHub Profile ↗
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <TiltCard3D className="glass-card contact-form-card" maxTilt={3}>
            <form onSubmit={submit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="c-name">Full Name</label>
                  <input
                    id="c-name"
                    type="text"
                    placeholder="Your full name"
                    value={f.name}
                    onChange={set("name")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email Address</label>
                  <input
                    id="c-email"
                    type="email"
                    placeholder="you@example.com"
                    value={f.email}
                    onChange={set("email")}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="c-phone">Phone Number</label>
                  <input
                    id="c-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={f.phone}
                    onChange={set("phone")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="c-subject">Subject</label>
                  <input
                    id="c-subject"
                    type="text"
                    placeholder="Project / Opportunity / Inquiry"
                    value={f.subject}
                    onChange={set("subject")}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  placeholder="Tell me about your project or opportunity..."
                  rows="5"
                  value={f.message}
                  onChange={set("message")}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={state.status === "loading"}
              >
                <FiSend />
                {state.status === "loading" ? "Sending Message..." : "Send Message"}
              </button>

              {state.msg && (
                <p
                  className={state.status === "ok" ? "form-feedback ok" : "form-feedback err"}
                  role="status"
                >
                  {state.msg}
                </p>
              )}
            </form>
          </TiltCard3D>
        </Reveal>
      </div>

      <Reveal className="glass-card map-card" delay={0.14}>
        <h4>
          <FiMapPin /> {profile.location}
        </h4>
        <iframe
          title="Map of Sultanpur, Uttar Pradesh"
          className="map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Sultanpur,+Uttar+Pradesh&output=embed"
        />
      </Reveal>
    </section>
  );
}
