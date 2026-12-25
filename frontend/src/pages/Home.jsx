import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
  FiArrowUp,
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend
} from "react-icons/fi";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { profile } from "../data.js";
import { usePageMeta } from "../seo.js";
import LoadingScreen from "../components/LoadingScreen.jsx";
import {
  Hero,
  About,
  Skills,
  Experience,
  Projects,
  Education,
  Resume,
  Contact
} from "../sections/Sections.jsx";

const ThreeBackground = lazy(() => import("../components/ThreeBackground.jsx"));

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" }
];

export default function Home() {
  usePageMeta({
    title: "Anurag Nishad Portfolio — MERN Stack Developer",
    robots: "index, follow, max-image-preview:large",
    canonicalPath: "/"
  });

  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showBg, setShowBg] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  const handleLoaderDone = useCallback(() => {
    setShowBg(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section in navbar using IntersectionObserver.
  useEffect(() => {
    const ids = navLinks.map((l) => l.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5]
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const footerLinks = useMemo(() => navLinks.filter((l) => l.id !== "home"), []);

  return (
    <div className="site-shell">
      <LoadingScreen onDone={handleLoaderDone} />

      {/* Interactive 3D Background */}
      <Suspense fallback={<div className="bg-ambient" aria-hidden="true" />}>
        {showBg ? (
          <ThreeBackground theme={theme} />
        ) : (
          <div className="bg-ambient" aria-hidden="true" />
        )}
      </Suspense>

      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />

      {/* Glassmorphism Sticky Navbar */}
      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <a
          href="#home"
          className="logo"
          aria-label="Anurag Nishad Home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="logo-mark" aria-hidden="true">AN</span>
          <span className="logo-wordmark">
            ANURAG <b>NISHAD</b>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className={menuOpen ? "links open" : "links"}
        >
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={activeSection === l.id ? "active" : ""}
              aria-current={activeSection === l.id ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
              {activeSection === l.id && (
                <motion.span
                  className="nav-active-pill"
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="icon-btn"
            onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="icon-btn burger"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Resume />
        <Contact />
      </main>

      {/* Premium Glassmorphism Footer */}
      <footer className="premium-footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-top-content">
              <span className="footer-eyebrow">OPEN TO OPPORTUNITIES</span>
              <h2>
                Let&apos;s build something <span>extraordinary.</span>
              </h2>
              <p>
                Looking for a passionate MERN Stack Developer? Let&apos;s connect and discuss your next project or role.
              </p>
            </div>

            <a href="#contact" className="footer-contact-btn">
              Let&apos;s Talk <FiSend />
            </a>
          </div>

          <div className="footer-content">
            <div className="footer-about">
              <div className="footer-brand">
                <div className="footer-logo-icon">AN</div>
                <div>
                  <h2>ANURAG NISHAD</h2>
                  <small>MERN STACK DEVELOPER</small>
                </div>
              </div>

              <p>
                Building modern, responsive, and scalable full-stack web applications with React.js, Node.js, Express.js, and MongoDB.
              </p>

              <div className="footer-social">
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                )}

                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                )}

                {profile.instagram && (
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                  </a>
                )}

                <a href={`mailto:${profile.email}`} aria-label="Email">
                  <FiMail />
                </a>

                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  aria-label="Phone"
                >
                  <FiPhone />
                </a>
              </div>
            </div>

            <div className="footer-navigation">
              <h3>Explore</h3>
              <div className="footer-nav-list">
                {footerLinks.map((l) => (
                  <a key={l.id} href={`#${l.id}`}>
                    <span>↗</span> {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-contact-info">
              <h3>Get In Touch</h3>

              <a href={`mailto:${profile.email}`}>
                <FiMail />
                <span>{profile.email}</span>
              </a>

              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                <FiPhone />
                <span>{profile.phone}</span>
              </a>

              <div className="footer-location">
                <FiMapPin />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Anurag Nishad. All rights reserved.</p>
            <p>Crafted with React, Three.js &amp; MERN Stack.</p>
            <a href="/admin" rel="nofollow">Admin Login ↗</a>
          </div>
        </div>
      </footer>

      {showTop && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-label="Back to top"
          className="top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FiArrowUp />
        </motion.button>
      )}
    </div>
  );
}
