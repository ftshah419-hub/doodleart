import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  UserRound,
  GraduationCap,
  Phone,
  House,
  Palette,
  Check,
  Pencil,
  Feather,
  Sparkles,
} from "lucide-react";

const skills = [
  {
    id: "drawing",
    name: "Drawing",
    description: "Sketch & illustrate",
    Icon: Pencil,
  },
  {
    id: "painting",
    name: "Painting",
    description: "Explore colours",
    Icon: Palette,
  },
  {
    id: "calligraphy",
    name: "Calligraphy",
    description: "Beautiful lettering",
    Icon: Feather,
  },
];

function Field({ icon: Icon, children, className = "" }) {
  return (
    <label className={`field ${className}`}>
      <span className="field-icon">
        <Icon size={19} />
      </span>
      {children}
    </label>
  );
}

function getInitialSkillsFromSearch(search) {
  const params = new URLSearchParams(search || "");
  const skillsParam = params.get("skills");
  if (skillsParam) {
    const valid = skillsParam
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => ["drawing", "painting", "calligraphy"].includes(s));
    if (valid.length > 0) return valid;
  }

  const plan = params.get("plan");
  if (plan === "triple") return ["drawing", "painting", "calligraphy"];
  if (plan === "double") return ["drawing", "painting"];
  if (plan === "single") return ["drawing"];

  return [];
}

export default function RegisterPage({ onNavigateHome }) {
  const [selectedSkills, setSelectedSkills] = useState(() =>
    getInitialSkillsFromSearch(typeof window !== "undefined" ? window.location.search : "")
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const syncFromUrl = () => {
      const next = getInitialSkillsFromSearch(window.location.search);
      if (next.length > 0) {
        setSelectedSkills(next);
      }
    };
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const toggleSkill = (id) => {
    setSelectedSkills((current) =>
      current.includes(id)
        ? current.filter((skill) => skill !== id)
        : [...current, id]
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (selectedSkills.length === 0) {
      document
        .getElementById("skills-heading")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Connect your backend API here.
    setSubmitted(true);
  };

  const handleBackHome = (event) => {
    if (onNavigateHome) {
      event.preventDefault();
      onNavigateHome();
    }
  };

  if (submitted) {
    return (
      <div className="reg-root">
        <main className="success-screen">
          <div className="success-card">
            <div className="success-icon">
              <Check size={34} />
            </div>

            <p className="eyebrow">LITTLE PICASSOS · 100 DAYS OF ART</p>

            <h1>Your young artist is on the list!</h1>

            <p>
              Thank you for registering. Our team will contact you with the next
              steps.
            </p>

            <button
              className="primary-button"
              onClick={() => setSubmitted(false)}
            >
              Back to registration
            </button>

            <a
              href="/"
              onClick={handleBackHome}
              className="inline-flex items-center justify-center gap-2 mt-5 text-sm font-bold text-[#70428F] hover:text-[#43245D] transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Return to Doodle Nest Home</span>
            </a>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="reg-root">
      <main className="page-shell">
        {/* Background effects */}
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        {/* Back navigation */}
        <a href="/" onClick={handleBackHome} className="back-home">
          <ArrowLeft size={19} />
          <span>Back to Home</span>
        </a>

        <div className="layout">
          {/* LEFT BRANDING SECTION */}
          <section className="story-panel">
            <div className="challenge-pill">
              <Sparkles size={14} />
              100 DAYS OF ART CHALLENGE
            </div>

            <h1 className="campaign-title">
              <span>Little</span>
              <strong>Picassos</strong>
            </h1>

            <p className="story-tagline">
              Every child is an artist.
              <br />
              Let’s discover it!
            </p>

            <p className="story-copy">
              A 100-day creative journey to explore
              <br className="desktop-break" />
              drawing, painting and calligraphy!
            </p>

            {/* Decorative doodles */}
            <div className="doodle doodle-star">✦</div>
            <div className="doodle doodle-spark">✧</div>
            <div className="doodle doodle-crown">♧</div>

            <div className="floating-dot dot-a" />
            <div className="floating-dot dot-b" />

            {/* Full background illustration */}
            <div className="artist-background" aria-hidden="true" />
          </section>

          {/* RIGHT REGISTRATION SECTION */}
          <section className="form-wrap">
            <div className="form-glass">
              <div className="form-inner">
                <header className="form-heading">
                  <p className="mobile-eyebrow">100 DAYS OF ART CHALLENGE</p>

                  <h2>Register Your Young Artist!</h2>

                  <p>
                    Fill in the details below to enrol your child in the
                    challenge.
                  </p>
                </header>

                <form onSubmit={handleSubmit}>
                  {/* STUDENT DETAILS */}
                  <div className="section-heading">
                    <span className="section-icon">
                      <UserRound size={19} />
                    </span>

                    <h3>Student Details</h3>
                    <span className="heading-line" />
                  </div>

                  <div className="field-grid">
                    <Field icon={UserRound}>
                      <input
                        type="text"
                        name="guardianName"
                        placeholder="Parent / Guardian Name"
                        required
                      />
                    </Field>

                    <Field icon={UserRound}>
                      <input
                        type="text"
                        name="childName"
                        placeholder="Child's Full Name"
                        required
                      />
                    </Field>

                    <Field icon={GraduationCap}>
                      <select name="class" defaultValue="" required>
                        <option value="" disabled>
                          Select Class / Age Group
                        </option>
                        <option value="1-2">Ages 5–7 (Junior)</option>
                        <option value="3">Class 3 (Age 8)</option>
                        <option value="4">Class 4 (Age 9)</option>
                        <option value="5">Class 5 (Age 10)</option>
                        <option value="6-9">Ages 11–14 (Senior)</option>
                      </select>
                    </Field>

                    <Field icon={Phone}>
                      <input
                        type="tel"
                        name="phone"
                        inputMode="tel"
                        placeholder="Contact Number"
                        required
                      />
                    </Field>

                    <Field icon={House} className="address-field">
                      <textarea
                        name="address"
                        placeholder="Full Address"
                        rows="2"
                        required
                      />
                    </Field>
                  </div>

                  {/* SKILL SELECTION */}
                  <div
                    className="section-heading skills-heading"
                    id="skills-heading"
                  >
                    <span className="section-icon">
                      <Palette size={20} />
                    </span>

                    <h3>Choose Your Creative Skills</h3>
                    <span className="heading-line" />
                  </div>

                  <p className="skills-hint">
                    Choose one or more skills for your child.
                  </p>

                  <div className="skills-grid">
                    {skills.map(({ id, name, description, Icon }) => {
                      const active = selectedSkills.includes(id);

                      return (
                        <button
                          type="button"
                          key={id}
                          className={`skill-card ${active ? "selected" : ""}`}
                          aria-pressed={active}
                          onClick={() => toggleSkill(id)}
                        >
                          <span className="skill-check">
                            {active && <Check size={14} />}
                          </span>

                          <span className={`skill-art ${id}`}>
                            <Icon size={42} />
                          </span>

                          <span className="skill-name">{name}</span>

                          <span className="skill-description">
                            {description}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* SUBMIT */}
                  <button type="submit" className="primary-button">
                    <span>Register My Child</span>
                    <ArrowRight size={21} />
                  </button>

                  <p className="form-footnote">
                    <Sparkles size={14} />
                    Let’s make these 100 days creative and memorable!
                  </p>
                </form>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
