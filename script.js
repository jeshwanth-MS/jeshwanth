/* =========================================================
   CSS VARIABLES (Updated automatically by script.js!)
   ========================================================= */
:root {
  --accent-color: #14b8a6;
  --bg-color: #090d16;
  --card-color: #111827;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --border-color: rgba(255, 255, 255, 0.08);
}

/* =========================================================
   GLOBAL RESET & SMOOTH SCROLLING
   ========================================================= */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

body {
  background-color: var(--bg-color);
  color: var(--text-main);
  line-height: 1.6;
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.highlight {
  color: var(--accent-color);
}

/* =========================================================
   STICKY NAVBAR
   ========================================================= */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(9, 13, 22, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
}

.nav-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.nav-logo {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-main);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-links a:hover {
  color: var(--accent-color);
}

/* =========================================================
   HERO SECTION
   ========================================================= */
.hero {
  padding: 6rem 0 4.5rem;
  text-align: left;
}

.badge {
  display: inline-block;
  padding: 0.4rem 0.9rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-color);
  background-color: var(--card-color);
  border: 1px solid var(--accent-color);
  border-radius: 999px;
  margin-bottom: 1.25rem;
}

.hero h1 {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1rem;
}

.bio {
  font-size: 1.15rem;
  color: var(--text-muted);
  max-width: 620px;
  margin-bottom: 2rem;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

/* =========================================================
   BUTTONS
   ========================================================= */
.btn {
  display: inline-block;
  padding: 0.75rem 1.4rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease, background-color 0.2s ease;
  border: 2px solid var(--accent-color);
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background-color: var(--accent-color);
  color: #090d16;
}

.btn-primary:hover {
  opacity: 0.9;
}

.btn-outline {
  background-color: transparent;
  color: var(--accent-color);
}

.btn-outline:hover {
  background-color: var(--card-color);
}

/* =========================================================
   GENERAL SECTIONS
   ========================================================= */
.section {
  padding: 4rem 0;
  border-top: 1px solid var(--border-color);
}

.section-title {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1.75rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.section-title::before {
  content: "";
  display: inline-block;
  width: 6px;
  height: 24px;
  background-color: var(--accent-color);
  border-radius: 4px;
}

/* =========================================================
   SKILLS PILLS
   ========================================================= */
.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.skill-pill {
  background-color: var(--card-color);
  color: var(--text-main);
  border: 1px solid var(--border-color);
  padding: 0.65rem 1.2rem;
  border-radius: 999px;
  font-weight: 500;
  font-size: 0.95rem;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.skill-pill:hover {
  border-color: var(--accent-color);
  transform: translateY(-2px);
}

/* =========================================================
   PROJECTS 3-CARD GRID
   ========================================================= */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.project-card {
  background-color: var(--card-color);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 1.5rem;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent-color);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
}

.project-card h3 {
  font-size: 1.2rem;
  color: var(--accent-color);
  margin-bottom: 0.6rem;
}

.project-card p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* =========================================================
   HOBBIES & INTERACTIVE INPUT
   ========================================================= */
.add-hobby-box {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.75rem;
  flex-wrap: wrap;
}

.add-hobby-box input {
  flex: 1;
  min-width: 220px;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: var(--card-color);
  color: var(--text-main);
  font-size: 0.95rem;
  outline: none;
}

.add-hobby-box input:focus {
  border-color: var(--accent-color);
}

.hobbies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 1rem;
}

.hobby-card {
  background-color: var(--card-color);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 1rem 1.2rem;
  font-size: 1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.hobby-card:hover {
  border-color: var(--accent-color);
  transform: translateY(-3px);
}

/* =========================================================
   FOOTER
   ========================================================= */
.footer {
  border-top: 1px solid var(--border-color);
  padding: 2.5rem 0;
  margin-top: 2rem;
  color: var(--text-muted);
  font-size: 0.95rem;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.social-links {
  display: flex;
  gap: 1.25rem;
}

.social-links a {
  color: var(--text-main);
  text-decoration: none;
  font-weight: 500;
  border-bottom: 1px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.social-links a:hover {
  color: var(--accent-color);
  border-color: var(--accent-color);
}

/* =========================================================
   MOBILE RESPONSIVENESS
   ========================================================= */
@media (max-width: 600px) {
  .nav-container {
    justify-content: center;
    text-align: center;
  }

  .hero {
    padding: 4rem 0 3rem;
  }

  .footer-content {
    justify-content: center;
    text-align: center;
  }
}