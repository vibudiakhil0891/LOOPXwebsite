import React, { useState } from "react";
import "./Launchpad.css";

const projects = [
  { n: "01", title: "Learning Management System", img: "/images/services/web.jpg",
    desc: "Develop a complete LMS platform with student registration, courses, payments, learning modules, assessments and administration.",
    tech: ["Python / Java", "React", "SQL", "APIs"] },
  { n: "02", title: "Sports Management Application", img: "/images/services/mobile.jpg",
    desc: "Build a sports platform with player profiles, team management, match scheduling, scorecards and location-based features.",
    tech: ["Flutter", "Python", "APIs", "Database"] },
  { n: "03", title: "AI-Powered Application", img: "/images/services/ai.jpg",
    desc: "Develop an intelligent application using Generative AI, LLMs, RAG and AI agents.",
    tech: ["Python", "GenAI", "LLM", "APIs"] },
  { n: "04", title: "Business Management Platform", img: "/images/services/consulting.jpg",
    desc: "Develop business applications with CRM, employee management, reporting and workflow automation.",
    tech: ["React", "Python", "SQL", "Cloud"] },
];

const journey = ["Understanding project requirements", "Preparing UI/UX designs", "Frontend development",
  "Backend development", "Database integration", "API development", "Testing and debugging",
  "Deployment and documentation"];

const steps = [
  ["Student Registration", "Students register for the Launchpad program."],
  ["Technical Training", "Students learn the technologies required for their selected project."],
  ["Project Allocation", "Students are assigned to project teams and receive project requirements."],
  ["Development from Scratch", "Students work on actual development tasks with mentors."],
  ["Testing and Deployment", "Teams test, debug and deploy the application."],
  ["Project Presentation", "Students demonstrate their completed work and receive project documentation and applicable certificates."],
];

const techCats = [
  ["Generative AI", ["GenAI", "LLM", "RAG", "AI Agents"]],
  ["Full-Stack Development & Python", ["Python", "React", "Flutter", "Java"]],
  ["Data Analytics", ["SQL", "Database", "Reporting"]],
  ["Cloud Computing & DevOps", ["Cloud", "APIs", "Deployment"]],
  ["Software Testing", ["Testing", "Debugging", "QA"]],
];

const why = [
  ["💻", "Real Coding Experience", "Work on actual development tasks."],
  ["🧭", "Developer Mentorship", "Learn with guidance from developers."],
  ["👥", "Team Collaboration", "Experience collaborative development."],
  ["🚀", "Deployment Experience", "Understand how applications go live."],
  ["🗂️", "Project Portfolio", "Showcase your actual contributions."],
  ["🏅", "Project Certification", "Receive certification based on completion requirements."],
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector(".site-header");
  const hh = header ? header.getBoundingClientRect().height : 0;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - hh, behavior: "smooth" });
}

export default function Launchpad() {
  const [form, setForm] = useState({ name: "", email: "", mobile: "", college: "", degree: "", tech: "", project: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function chooseProject(title) {
    setForm((f) => ({ ...f, project: title }));
    scrollToId("lp-register");
  }

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || form.mobile.replace(/\D/g, "").length < 10
        || !form.college.trim() || !form.degree.trim() || !form.tech || !form.project) {
      setError("Please fill all fields with a valid email and 10-digit mobile number.");
      return;
    }
    setError("");
    const msg = `Hello LOOPX Technologies! I want to apply for LoopX Launchpad.\n\nName: ${form.name}\nEmail: ${form.email}\nMobile: ${form.mobile}\nCollege: ${form.college}\nDegree / Graduation year: ${form.degree}\nInterested technology: ${form.tech}\nPreferred project: ${form.project}`;
    window.open(`https://wa.me/918867648189?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <main className="lp">
      <section className="lp-hero">
        <div className="lp-wrap lp-hero-grid">
          <div>
            <p className="lp-eyebrow">LOOPX LAUNCHPAD</p>
            <h1>DON'T JUST LEARN TECHNOLOGY. <span>BUILD IT.</span></h1>
            <p className="lp-tagline">Build Real. Learn Real. Launch Your Future.</p>
            <p className="lp-sub">Experience real-time software development with LoopX Launchpad. Work on
              real-world software projects, collaborate with developers, build applications from scratch and
              experience the complete software development lifecycle.</p>
            <div className="lp-cta">
              <button className="lp-btn lp-btn-primary" onClick={() => scrollToId("lp-projects")}>Explore Live Projects</button>
              <button className="lp-btn lp-btn-ghost" onClick={() => scrollToId("lp-register")}>Join LoopX Launchpad</button>
            </div>
            <div className="lp-highlights">
              {[["01", "Real-time Projects"], ["02", "Industry Mentorship"], ["03", "Deployment Experience"]].map(([n, t]) => (
                <div key={n} className="lp-highlight"><strong>{n}</strong><span>{t}</span></div>
              ))}
            </div>
          </div>
          <div className="lp-hero-img"><img src="/images/loopx-home-hero.png" alt="Students building real software at LoopX" /></div>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <p className="lp-eyebrow dark">WHAT IS LOOPX LAUNCHPAD?</p>
          <h2>From Learning to Building Real Software</h2>
          <p className="lp-lead">LoopX Launchpad is a practical project development initiative by LoopX Technologies
            Innovation Private Limited. Students get an opportunity to participate in real-world software
            development activities under the guidance of experienced developers and mentors.</p>
          <div className="lp-journey">
            {journey.map((j, i) => <div key={j} className="lp-journey-item"><strong>{String(i + 1).padStart(2, "0")}</strong>{j}</div>)}
          </div>
        </div>
      </section>

      <section className="lp-section lp-dark" id="lp-projects">
        <div className="lp-wrap">
          <p className="lp-eyebrow">SHOWCASE PROJECT CATEGORIES</p>
          <h2>Explore Our Real-Time Projects</h2>
          <p className="lp-lead light">Showcase project categories students can build from scratch to deployment.</p>
          <div className="lp-projects">
            {projects.map((p) => (
              <article key={p.n} className="lp-card">
                <img src={p.img} alt={p.title} loading="lazy" />
                <div className="lp-card-body">
                  <span className="lp-num">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="lp-tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                  <button className="lp-link" onClick={() => chooseProject(p.title)}>View Project Details →</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <p className="lp-eyebrow dark">HOW STUDENTS WORK ON PROJECTS</p>
          <h2>Your Journey, Step by Step</h2>
          <div className="lp-timeline">
            {steps.map(([t, d], i) => (
              <div key={t} className="lp-step"><span className="lp-step-num">{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section lp-tint">
        <div className="lp-wrap">
          <p className="lp-eyebrow dark">TECHNOLOGIES STUDENTS WILL WORK WITH</p>
          <h2>Five Domains. Real Tools.</h2>
          <div className="lp-tech">
            {techCats.map(([t, items]) => (
              <div key={t} className="lp-tech-card"><h3>{t}</h3>
                <div className="lp-tags">{items.map((x) => <span key={x}>{x}</span>)}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-wrap">
          <p className="lp-eyebrow dark">WHY LOOPX LAUNCHPAD?</p>
          <h2>Not a Training Institute. A Real IT Experience.</h2>
          <div className="lp-why">
            {why.map(([icon, t, d]) => (
              <div key={t} className="lp-why-card"><span className="lp-why-icon">{icon}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section lp-dark" id="lp-register">
        <div className="lp-wrap lp-register">
          <div>
            <p className="lp-eyebrow">STUDENT REGISTRATION</p>
            <h2>Your IT Career Starts with Building Something Real.</h2>
            <p className="lp-lead light">Register for LoopX Launchpad and take your first step towards
              professional software development.</p>
            <p className="lp-contact">info@loopxtechnologies.com<br />+91 88676 48189</p>
          </div>
          <form className="lp-form" onSubmit={submit} noValidate>
            <input placeholder="Student name *" value={form.name} onChange={set("name")} />
            <input placeholder="Email address *" type="email" value={form.email} onChange={set("email")} />
            <input placeholder="Mobile number *" type="tel" value={form.mobile} onChange={set("mobile")} />
            <input placeholder="College name *" value={form.college} onChange={set("college")} />
            <input placeholder="Degree / Graduation year *" value={form.degree} onChange={set("degree")} />
            <select value={form.tech} onChange={set("tech")}>
              <option value="">Interested technology *</option>
              {techCats.map(([t]) => <option key={t}>{t}</option>)}
            </select>
            <select value={form.project} onChange={set("project")}>
              <option value="">Preferred project *</option>
              {projects.map((p) => <option key={p.n}>{p.title}</option>)}
            </select>
            {error && <p className="lp-error">{error}</p>}
            {sent && <p className="lp-success">Thank you! Your application details opened in WhatsApp — please press send to complete your registration.</p>}
            <button className="lp-btn lp-btn-primary lp-submit" type="submit">Apply for Launchpad</button>
          </form>
        </div>
      </section>
    </main>
  );
}
