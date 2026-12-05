import React, { useState } from "react";
import {
  Sparkles,
  Flame,
  TrendingUp,
  Feather,
  Award,
  Clock,
  Heart,
  Pencil,
  Palette,
  Check,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Calendar,
  Users,
  Trophy,
  Mail,
  Instagram,
  MessageCircle,
  ShieldCheck,
  Star,
  Info,
  Send,
} from "lucide-react";
import {
  DoodleMascotLogo,
  DoodleHeroMascot,
  Day1Vs100Card,
  BrushDividerTop,
  BrushDividerBottom,
  SquiggleUnderline,
} from "../components/DoodleIllustrations";
import {
  navLinks,
  bentoItems,
  whyParentsItems,
  missionPills,
  skillsData,
  dailySteps,
  weeklyRhythm,
  offlineEvents,
  pricingPlans,
  includedInEveryPlan,
  faqItems,
} from "../data/landingContent";

const whyIconMap = {
  sparkles: Sparkles,
  flame: Flame,
  trending: TrendingUp,
  feather: Feather,
  award: Award,
  clock: Clock,
  heart: Heart,
};

const eventIconMap = {
  trophy: Trophy,
  users: Users,
  mail: Mail,
  sparkles: Sparkles,
  instagram: Instagram,
};

const skillIconMap = {
  drawing: Pencil,
  painting: Palette,
  calligraphy: Feather,
};

const bentoToneStyles = {
  yellow: "bg-[#FFF8E1] border-[#FFE082] text-[#43245D]",
  coral: "bg-[#FFF1F1] border-[#FFC9C9] text-[#43245D]",
  teal: "bg-[#EAFBF9] border-[#B2EAE4] text-[#43245D]",
  violet: "bg-[#F5EEFD] border-[#DEC6FA] text-[#43245D]",
  purple: "bg-[#43245D] border-[#5C367C] text-white",
};

export default function LandingPage({ onNavigateToRegister }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("all");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  const handleJoinClick = (e, query = "") => {
    if (onNavigateToRegister) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onNavigateToRegister(query);
    }
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    setSupportSubmitted(true);
  };

  const closeSupportModal = () => {
    setSupportModalOpen(false);
    setTimeout(() => setSupportSubmitted(false), 250);
  };

  const visibleSkills =
    activeSkillTab === "all"
      ? skillsData
      : skillsData.filter((s) => s.id === activeSkillTab);

  return (
    <div className="min-h-screen paper-grain text-[#2D1840] overflow-x-clip">
      {/* A. STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-[#FFFBF5]/92 backdrop-blur-md border-b border-[#EDE5F3] shadow-[0_4px_20px_rgba(67,36,93,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="Doodle Nest home"
          >
            <DoodleMascotLogo className="w-11 h-11 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105" />
            <div className="leading-tight">
              <span className="font-display text-xl sm:text-2xl font-bold text-[#43245D] block tracking-tight">
                Doodle Nest
              </span>
              <span className="text-[11px] font-bold text-[#7A5D94] tracking-wide hidden sm:block">
                Draw. Paint. Write. Giggle.
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-[#43245D]/85 hover:text-[#43245D] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#FFB800] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="/register"
              onClick={(e) => handleJoinClick(e)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFB800] hover:bg-[#FFC72C] text-[#43245D] font-extrabold text-sm shadow-[0_6px_18px_rgba(255,184,0,0.32)] hover:-translate-y-0.5 transition-all"
            >
              <span>Join Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#F6F1FA] border border-[#E6D9F2] text-[#43245D] hover:bg-[#EDE5F3] transition cursor-pointer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFBF5] border-t border-[#EDE5F3] px-4 py-5 shadow-xl">
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl text-base font-bold text-[#43245D] hover:bg-[#F6F1FA] transition"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/register"
                onClick={(e) => handleJoinClick(e)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FFB800] text-[#43245D] font-extrabold text-base shadow-md"
              >
                <span>Join Now — Starts 1 Jan</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* B. HERO SECTION */}
      <section id="top" className="relative pt-8 pb-16 sm:pt-12 sm:pb-24">
        {/* Decorative studio blobs */}
        <div
          className="absolute top-8 left-[-60px] w-64 h-64 rounded-full bg-[#FFB800]/12 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-8 right-[-60px] w-80 h-80 rounded-full bg-[#9B5DE5]/12 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6F1FA] border border-[#E5D5F3] text-[#43245D] text-xs sm:text-sm font-extrabold mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#9B5DE5]" />
              <span>Home of the 100-Day Little Picassos Challenge</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#43245D] leading-[1.07] tracking-tight">
              Little hands. Big dreams.{" "}
              <span className="relative inline-block text-[#43245D]">
                <span className="relative z-10">100 days.</span>
                <SquiggleUnderline
                  color="#FFB800"
                  className="w-full h-3.5 sm:h-4 -mt-1.5 relative z-0"
                />
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#563F6B] leading-relaxed max-w-xl mx-auto lg:mx-0">
              A creative home for children aged{" "}
              <strong className="text-[#43245D]">5–14</strong> to build a joyful
              daily habit in{" "}
              <span className="font-bold text-[#E04E4E]">Drawing</span>,{" "}
              <span className="font-bold text-[#1A9E91]">Painting</span>, and{" "}
              <span className="font-bold text-[#7C3AED]">Calligraphy</span>
              —guided by <strong className="text-[#43245D]">Doodle</strong>, our
              purple art buddy with a beret, paintbrush, and palette.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
              <a
                href="/register"
                onClick={(e) => handleJoinClick(e)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FFB800] hover:bg-[#FFC72C] text-[#43245D] font-extrabold text-base shadow-[0_12px_26px_rgba(255,184,0,0.36)] hover:-translate-y-0.5 transition-all"
              >
                <span>Join the 100-Day Challenge (Starts 1 Jan)</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#skills"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white hover:bg-[#F6F1FA] text-[#43245D] font-extrabold text-base border-2 border-[#E2D3EF] hover:border-[#9B5DE5] transition-all"
              >
                <span>Explore the 3 Skills</span>
              </a>
            </div>

            {/* Parent Reassurance Micro-badges */}
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-[#6A527D]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#2EC4B6]" />
                Starts from zero (beginners welcome)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#2EC4B6]" />
                Short 20–30 min daily lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#2EC4B6]" />
                Weekly live Q&amp;A
              </span>
            </div>
          </div>

          {/* Right Visual: Doodle Mascot + Floating Badges + Interactive Day 1 vs Day 100 Card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="relative bg-[#F6F1FA] rounded-3xl p-6 sm:p-8 border-2 border-[#E7D8F4] shadow-[0_22px_55px_rgba(67,36,93,0.1)] sketch-dot-grid">
              {/* Floating Art Badges */}
              <div className="absolute -top-3.5 left-5 sm:left-8 px-4 py-2 rounded-2xl bg-[#FFB800] text-[#43245D] font-display font-bold text-sm shadow-md border-2 border-white animate-float-slow">
                🎨 100 Days
              </div>

              <div className="absolute top-6 right-4 sm:right-6 px-3.5 py-2 rounded-2xl bg-white text-[#43245D] font-bold text-xs sm:text-sm shadow-md border border-[#E8DCF3] animate-float-reverse">
                👧🏽👦🏻 Ages 5–14
              </div>

              <div className="absolute bottom-16 left-3 sm:left-5 px-3.5 py-2 rounded-2xl bg-[#2EC4B6] text-white font-bold text-xs sm:text-sm shadow-md border-2 border-white animate-float-reverse">
                ⏱️ 20–30 Mins/Day
              </div>

              <div className="flex flex-col items-center pt-3">
                <DoodleHeroMascot className="w-56 sm:w-64 md:w-72 h-auto drop-shadow-sm" />
                <div className="mt-1 px-4 py-1.5 rounded-full bg-white/90 border border-[#E4D3F2] text-xs font-extrabold text-[#43245D] shadow-sm">
                  Meet Doodle — your child&apos;s daily art buddy!
                </div>
              </div>
            </div>

            {/* Interactive Day 1 vs Day 100 Transformation Card */}
            <Day1Vs100Card />
          </div>
        </div>
      </section>

      {/* C. PROGRAMME AT A GLANCE (BENTO GRID) */}
      <section id="about" className="py-16 sm:py-20 bg-white border-y border-[#EFE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6F1FA] text-[#43245D] text-xs font-extrabold uppercase tracking-wider">
              Programme at a Glance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#43245D] mt-3">
              Everything parents want to know in one look
            </h2>
            <p className="mt-3 text-[#654E7A] text-base sm:text-lg">
              Built for busy families and curious young artists—clear structure,
              gentle pacing, and a celebration you can hold in your hands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {bentoItems.map((item) => (
              <div
                key={item.id}
                className={`${item.span} ${bentoToneStyles[item.tone]} rounded-3xl p-6 sm:p-7 border-2 shadow-[0_10px_28px_rgba(67,36,93,0.06)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`text-xs font-extrabold uppercase tracking-wider ${
                        item.tone === "purple" ? "text-[#FFB800]" : "text-[#7A5D94]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                        item.tone === "purple"
                          ? "bg-white/15 text-white"
                          : "bg-white text-[#43245D] shadow-xs"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                    {item.value}
                  </h3>
                </div>

                <p
                  className={`mt-3 text-sm sm:text-base leading-relaxed ${
                    item.tone === "purple" ? "text-white/85" : "text-[#5B456F]"
                  }`}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. WHY PARENTS CHOOSE DOODLE NEST */}
      <section className="py-16 sm:py-24 bg-[#F6F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#43245D] text-xs font-extrabold uppercase tracking-wider shadow-xs">
              For Thoughtful Parents
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#43245D] mt-3">
              Why parents choose Doodle Nest
            </h2>
            <p className="mt-3 text-[#654E7A] text-base sm:text-lg">
              More than an art class—it&apos;s a gentle daily ritual that builds
              patience, focus, and pride.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyParentsItems.map((item, idx) => {
              const Icon = whyIconMap[item.iconName] || Sparkles;
              const isLast = idx === whyParentsItems.length - 1;
              return (
                <div
                  key={item.title}
                  className={`bg-white rounded-3xl p-6 sm:p-7 border border-[#EAE0F3] shadow-[0_10px_30px_rgba(67,36,93,0.06)] hover:-translate-y-1 transition-all duration-300 ${
                    isLast ? "sm:col-span-2 lg:col-span-3 lg:max-w-2xl lg:mx-auto lg:w-full" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
                      style={{
                        backgroundColor: item.bg,
                        borderColor: `${item.accent}40`,
                        color: item.accent,
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#43245D]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#5E4873] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. VISION & MISSION BANNER (DEEP #43245D SECTION) */}
      <section className="relative bg-[#F6F1FA]">
        <BrushDividerTop fill="#43245D" />
        <div className="bg-[#43245D] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Subtle studio glow */}
          <div
            className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-[#9B5DE5]/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-[#FFB800]/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#FFB800] text-xs font-extrabold uppercase tracking-widest">
              Our Vision &amp; Mission
            </span>

            <blockquote className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight mt-6">
              &ldquo;Every child should know the joy of saying,{" "}
              <span className="text-[#FFB800]">&lsquo;I made this.&rsquo;</span>&rdquo;
            </blockquote>

            <p className="mt-5 text-lg sm:text-xl text-[#E9DDF5] font-medium max-w-3xl mx-auto leading-relaxed">
              &ldquo;We want your child to grow up knowing that talent is built a
              little every day, not only born.&rdquo;
            </p>

            {/* 6 Mission Pills */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-left">
              {missionPills.map((pill, index) => (
                <div
                  key={pill.title}
                  className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-3.5 transition-colors backdrop-blur-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#FFB800] text-[#43245D] font-display font-bold text-xs flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <span className="font-display font-semibold text-base text-white">
                      {pill.title}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80 pl-8">
                    {pill.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <BrushDividerBottom fill="#43245D" />
      </section>

      {/* F. THE THREE SKILLS */}
      <section id="skills" className="py-16 sm:py-24 paper-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6F1FA] text-[#43245D] text-xs font-extrabold uppercase tracking-wider">
              The 3 Skills
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#43245D] mt-3">
              Choose one, two, or all three 100-day paths
            </h2>
            <p className="mt-3 text-[#654E7A] text-base sm:text-lg">
              Each skill has its own full 100-day curriculum with daily lessons,
              weekly themes, and a Day 1 vs. Day 100 transformation.
            </p>
          </div>

          {/* Interactive Skill Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {[
              { id: "all", label: "View All 3 Skills", dot: "#43245D" },
              { id: "drawing", label: "Drawing", dot: "#FF6B6B" },
              { id: "painting", label: "Painting", dot: "#2EC4B6" },
              { id: "calligraphy", label: "Calligraphy", dot: "#9B5DE5" },
            ].map((tab) => {
              const active = activeSkillTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSkillTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-extrabold transition-all cursor-pointer border-2 ${
                    active
                      ? "bg-[#43245D] text-white border-[#43245D] shadow-md"
                      : "bg-white text-[#43245D] border-[#E8DCF3] hover:border-[#9B5DE5]"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: active ? "#FFB800" : tab.dot }}
                  />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Skill Cards */}
          <div
            className={`grid gap-6 ${
              activeSkillTab === "all"
                ? "grid-cols-1 lg:grid-cols-3"
                : "grid-cols-1 max-w-3xl mx-auto"
            }`}
          >
            {visibleSkills.map((skill) => {
              const SkillIcon = skillIconMap[skill.id] || Sparkles;
              return (
                <article
                  key={skill.id}
                  className="bg-white rounded-3xl p-6 sm:p-8 border-2 shadow-[0_14px_35px_rgba(67,36,93,0.07)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                  style={{ borderColor: skill.borderColor }}
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs font-extrabold"
                          style={{
                            backgroundColor: skill.softBg,
                            color: skill.accent,
                          }}
                        >
                          {skill.subtitle}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#43245D] mt-2.5">
                          {skill.name}
                        </h3>
                        <p className="text-sm font-bold text-[#6C5682] mt-0.5">
                          {skill.tagline}
                        </p>
                      </div>

                      <div
                        className="w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 shadow-xs"
                        style={{
                          backgroundColor: skill.softBg,
                          color: skill.accent,
                        }}
                      >
                        <SkillIcon className="w-6 h-6" />
                      </div>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-[#553F6A] leading-relaxed">
                      {skill.summary}
                    </p>

                    {/* Highlights */}
                    <ul className="mt-5 space-y-2.5">
                      {skill.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#43245D] font-medium"
                        >
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                            style={{ backgroundColor: skill.accent }}
                          >
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Supplies box */}
                    <div
                      className="mt-6 rounded-2xl p-4 border text-xs sm:text-sm"
                      style={{
                        backgroundColor: skill.softBg,
                        borderColor: skill.borderColor,
                      }}
                    >
                      <p className="font-extrabold text-[#43245D]">
                        Supplies needed:
                      </p>
                      <p className="mt-1 text-[#553F6A] leading-relaxed">
                        {skill.supplies}
                      </p>
                      {skill.parentTip && (
                        <p className="mt-2 pt-2 border-t border-[#B7EFE9] text-[#2B5954] font-semibold">
                          Parent tip: {skill.parentTip}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Outcome + CTA */}
                  <div className="mt-6 pt-5 border-t border-[#F0E8F6]">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#7A5D94]">
                      Outcome by Day 100
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#43245D]">
                      {skill.outcome}
                    </p>
                    <a
                      href={`/register?skills=${skill.id}`}
                      onClick={(e) => handleJoinClick(e, `skills=${skill.id}`)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-sm text-white transition hover:brightness-105"
                      style={{ backgroundColor: skill.accent }}
                    >
                      <span>Start {skill.name} Path</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. HOW A DAY & WEEK WORKS */}
      <section
        id="how-it-works"
        className="py-16 sm:py-24 bg-white border-y border-[#EFE7F5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6F1FA] text-[#43245D] text-xs font-extrabold uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#43245D] mt-3">
              A simple 4-step daily habit (not homework!)
            </h2>
            <p className="mt-3 text-[#654E7A] text-base sm:text-lg">
              Designed so children look forward to picking up their sketchbook
              every single day.
            </p>
          </div>

          {/* 4-Step Connected Loop */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Connector line on desktop */}
            <div
              className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-[#D6C2E8] z-0"
              aria-hidden="true"
            />

            {dailySteps.map((step) => (
              <div
                key={step.step}
                className="relative z-10 bg-[#FFFBF5] rounded-3xl p-6 border-2 border-[#EDE5F3] shadow-[0_8px_24px_rgba(67,36,93,0.05)] hover:-translate-y-1 transition-transform"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-lg text-white shadow-sm"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.step}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E6D9F2] text-xs font-extrabold text-[#43245D]">
                    {step.time}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#43245D]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#5E4873] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Weekly Rhythm Strip */}
          <div className="mt-12 bg-[#F6F1FA] rounded-3xl p-6 sm:p-8 border-2 border-[#E6D9F2]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#43245D]">
                  Your Weekly Rhythm
                </h3>
                <p className="text-sm text-[#5E4873]">
                  A balanced 7-day flow that keeps creativity fresh without burnout.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#DECFF0] text-xs sm:text-sm font-extrabold text-[#43245D] shadow-xs">
                <Award className="w-4 h-4 text-[#FFB800]" />
                <span>Milestone Badges: Day 10 • 30 • 50 • 75 • 100</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {weeklyRhythm.map((item) => (
                <div
                  key={item.days}
                  className="rounded-2xl p-4 bg-white border border-[#E8DCF3] flex flex-col justify-between"
                >
                  <span
                    className="inline-block w-max px-2.5 py-1 rounded-full text-xs font-extrabold"
                    style={{ backgroundColor: item.bg, color: item.accent }}
                  >
                    {item.days}
                  </span>
                  <div className="mt-3">
                    <h4 className="font-display text-lg font-bold text-[#43245D]">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#66507B] mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. BEYOND THE SCREEN: OFFLINE EVENTS, EXPO & REWARDS */}
      <section id="events" className="py-16 sm:py-24 bg-[#F6F1FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#43245D] text-xs font-extrabold uppercase tracking-wider shadow-xs">
              Beyond the Screen
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#43245D] mt-3">
              Real-world events, postal showcases &amp; Picasso awards
            </h2>
            <p className="mt-3 text-[#654E7A] text-base sm:text-lg">
              Creativity deserves a real stage—from monthly workshops and postal
              exhibitions to a Grand Art Expo for the whole family.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offlineEvents.map((ev, index) => {
              const Icon = eventIconMap[ev.iconName] || Star;
              return (
                <div
                  key={ev.title}
                  className={`bg-white rounded-3xl p-6 sm:p-7 border border-[#E6D9F2] shadow-[0_12px_30px_rgba(67,36,93,0.06)] hover:-translate-y-1 transition-all duration-300 ${
                    index === 3 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: ev.accent }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#F6F1FA] text-[#43245D] text-xs font-extrabold">
                      {ev.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#43245D]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#5E4873] leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. SIMPLE PRICING SECTION */}
      <section id="pricing" className="py-16 sm:py-24 paper-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6F1FA] text-[#43245D] text-xs font-extrabold uppercase tracking-wider">
              Simple Pricing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#43245D] mt-3">
              Pay once for the full 100 days
            </h2>
            <p className="mt-3 text-[#654E7A] text-base sm:text-lg">
              Just ₹25 a day for a full guided art lesson—add a second skill for
              only ₹10 more per day, and the third for another ₹10.
            </p>
          </div>

          {/* 3 Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 ${
                  plan.featured
                    ? "bg-[#43245D] text-white border-4 border-[#FFB800] shadow-[0_24px_55px_rgba(67,36,93,0.28)]"
                    : "bg-white text-[#43245D] border-2 border-[#E8DCF3] shadow-[0_12px_32px_rgba(67,36,93,0.06)]"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#FFB800] text-[#43245D] font-display font-bold text-xs uppercase tracking-wider shadow-md whitespace-nowrap">
                    ★ Best Value — All 3 Skills
                  </div>
                )}

                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${
                      plan.featured
                        ? "bg-white/15 text-[#FFB800]"
                        : "bg-[#F6F1FA] text-[#7A5D94]"
                    }`}
                  >
                    {plan.dailyTime}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold mt-4">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      plan.featured ? "text-white/80" : "text-[#67517C]"
                    }`}
                  >
                    {plan.skillsDetail}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl sm:text-5xl font-bold">
                      {plan.total}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        plan.featured ? "text-[#FFB800]" : "text-[#7A5D94]"
                      }`}
                    >
                      / 100 days ({plan.perDay}/day)
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-xs font-bold ${
                      plan.featured ? "text-[#A7F3D0]" : "text-[#2EC4B6]"
                    }`}
                  >
                    {plan.highlight}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm">
                    <li className="flex items-center gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          plan.featured ? "text-[#FFB800]" : "text-[#2EC4B6]"
                        }`}
                      />
                      <span>{plan.skillsLabel} (100 daily lessons)</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          plan.featured ? "text-[#FFB800]" : "text-[#2EC4B6]"
                        }`}
                      />
                      <span>Weekly live Q&amp;A + selected feedback</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          plan.featured ? "text-[#FFB800]" : "text-[#2EC4B6]"
                        }`}
                      />
                      <span>Day 1 vs. Day 100 comparison &amp; Certificate</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          plan.featured ? "text-[#FFB800]" : "text-[#2EC4B6]"
                        }`}
                      />
                      <span>Offline workshops, Postal Showcase &amp; Expo</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={`/register?${plan.query}`}
                  onClick={(e) => handleJoinClick(e, plan.query)}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-extrabold text-base transition-all ${
                    plan.featured
                      ? "bg-[#FFB800] hover:bg-[#FFC72C] text-[#43245D] shadow-lg"
                      : "bg-[#43245D] hover:bg-[#573177] text-white"
                  }`}
                >
                  <span>Choose {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>

          {/* Included in Every Plan + Good to Know */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DCF3] shadow-sm">
              <div className="flex items-center gap-2.5 mb-5">
                <ShieldCheck className="w-6 h-6 text-[#2EC4B6]" />
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#43245D]">
                  Included in Every Plan — No Hidden Costs
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {includedInEveryPlan.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#4D3761]">
                    <span className="w-5 h-5 rounded-full bg-[#EAFBF9] text-[#2EC4B6] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#F6F1FA] rounded-3xl p-6 sm:p-8 border border-[#E4D5F2]">
              <div className="flex items-center gap-2.5 mb-4">
                <Info className="w-5 h-5 text-[#9B5DE5]" />
                <h3 className="font-display text-xl font-bold text-[#43245D]">
                  Good to Know
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-[#543E69] leading-relaxed">
                <li>
                  <strong className="text-[#43245D]">Supplies:</strong> Art
                  supplies are not included in the fee. We share a clear,
                  budget-friendly supply list before Day 1 so you can buy
                  locally.
                </li>
                <li>
                  <strong className="text-[#43245D]">Batch Start:</strong>{" "}
                  First batch begins on <strong>1 January</strong>.
                </li>
                <li>
                  <strong className="text-[#43245D]">Payments:</strong> UPI,
                  debit/credit cards, and net banking accepted.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* J. INTERACTIVE FAQ ACCORDION */}
      <section id="faq" className="py-16 sm:py-24 bg-white border-t border-[#EFE7F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F6F1FA] text-[#43245D] text-xs font-extrabold uppercase tracking-wider">
              Parent FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#43245D] mt-3">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[#654E7A] text-base sm:text-lg">
              Clear answers before your child picks up their first pencil.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  data-open={isOpen}
                  className="faq-item rounded-3xl border-2 border-[#EDE5F3] bg-[#FFFBF5] overflow-hidden transition-colors hover:border-[#D7C1EC]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-lg sm:text-xl font-semibold text-[#43245D]">
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "bg-[#43245D] text-white rotate-180"
                          : "bg-[#F6F1FA] text-[#43245D]"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </button>

                  <div className="faq-content">
                    <div className="faq-inner">
                      <div className="px-6 pb-5 text-sm sm:text-base text-[#5A446F] leading-relaxed">
                        <p>{item.answer}</p>
                        {item.hasSupportCta && (
                          <div className="mt-4 flex flex-wrap gap-3">
                            <a
                              href="https://wa.me/919999999999?text=Hi%20Doodle%20Nest!%20I%20have%20a%20question%20about%20the%20100-Day%20Little%20Picassos%20Challenge."
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-white font-bold text-xs sm:text-sm shadow-xs hover:brightness-105 transition"
                            >
                              <MessageCircle className="w-4 h-4" />
                              Chat on WhatsApp
                            </a>
                            <button
                              type="button"
                              onClick={() => setSupportModalOpen(true)}
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#43245D] text-white font-bold text-xs sm:text-sm hover:bg-[#573177] transition cursor-pointer"
                            >
                              <Send className="w-3.5 h-3.5" />
                              Open Parent Support Form
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* K. FINAL CTA BANNER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl bg-[#43245D] text-white px-6 py-12 sm:px-12 sm:py-16 overflow-hidden shadow-[0_24px_60px_rgba(67,36,93,0.24)] text-center">
            {/* Playful paint & confetti accents */}
            <div
              className="absolute -top-8 -left-8 w-36 h-36 rounded-full bg-[#FFB800]/20 blur-xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-10 -right-8 w-44 h-44 rounded-full bg-[#2EC4B6]/20 blur-xl pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="hidden sm:block absolute top-8 left-10 text-2xl text-[#FFB800] animate-float-slow select-none"
              aria-hidden="true"
            >
              ✦
            </span>
            <span
              className="hidden sm:block absolute bottom-8 right-12 text-3xl text-[#FF6B6B] animate-float-reverse select-none"
              aria-hidden="true"
            >
              ✧
            </span>
            <span
              className="hidden sm:block absolute top-10 right-16 w-4 h-4 rounded-full bg-[#2EC4B6] animate-gentle-pulse"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#FFB800] text-xs font-extrabold uppercase tracking-wider mb-5">
                <Calendar className="w-4 h-4" />
                <span>Next Batch Starts 1 January</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                Give your child 100 days to shine.
              </h2>

              <p className="mt-4 text-lg sm:text-xl text-[#E8DAF4]">
                A few minutes a day. A lifetime of creativity.
              </p>

              <div className="mt-8">
                <a
                  href="/register"
                  onClick={(e) => handleJoinClick(e)}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#FFB800] hover:bg-[#FFC72C] text-[#43245D] font-extrabold text-base sm:text-lg shadow-[0_12px_30px_rgba(255,184,0,0.35)] hover:-translate-y-0.5 transition-all"
                >
                  <span>Join the 100-Day Challenge | Starts 1 January</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#43245D] text-white pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <DoodleMascotLogo className="w-12 h-12" />
                <div>
                  <span className="font-display text-2xl font-bold block">
                    Doodle Nest
                  </span>
                  <span className="text-xs font-bold text-[#FFB800] tracking-wide">
                    Draw. Paint. Write. Giggle.
                  </span>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/80 max-w-sm leading-relaxed">
                Home of the 100-Day Little Picassos Challenge—helping children
                aged 5–14 build a joyful daily habit in Drawing, Painting, and
                Calligraphy.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-lg font-bold text-[#FFB800] mb-3">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm text-white/85">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#FFB800] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/register"
                    onClick={(e) => handleJoinClick(e)}
                    className="font-bold text-[#FFB800] hover:underline"
                  >
                    Register Your Young Artist →
                  </a>
                </li>
              </ul>
            </div>

            {/* Support & Social */}
            <div className="md:col-span-4">
              <h3 className="font-display text-lg font-bold text-[#FFB800] mb-3">
                Parent Support &amp; Community
              </h3>
              <p className="text-sm text-white/80 mb-4">
                Have a question before enrolling? Reach out anytime—we love
                helping parents pick the right path.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/919999999999?text=Hi%20Doodle%20Nest!%20I%20would%20like%20to%20know%20more%20about%20the%20100-Day%20Little%20Picassos%20Challenge."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white font-extrabold text-xs sm:text-sm hover:brightness-105 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Support</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSupportModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Support Form</span>
                </button>

                <a
                  href="#events"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition"
                >
                  <Instagram className="w-4 h-4 text-[#FFB800]" />
                  <span>Batch Instagram</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
            <p>
              © {new Date().getFullYear()} Doodle Nest — 100-Day Little Picassos
              Challenge.
            </p>
            <p>Draw. Paint. Write. Giggle.</p>
          </div>
        </div>
      </footer>

      {/* PARENT SUPPORT MODAL */}
      {supportModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#231033]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-2 border-[#EDE5F3] relative">
            <button
              type="button"
              onClick={closeSupportModal}
              aria-label="Close support form"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F6F1FA] text-[#43245D] flex items-center justify-center hover:bg-[#EDE5F3] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {supportSubmitted ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-full bg-[#EAFBF9] text-[#2EC4B6] flex items-center justify-center mx-auto mb-4">
                  <Check className="w-7 h-7" />
                </div>
                <h3
                  id="support-modal-title"
                  className="font-display text-2xl font-bold text-[#43245D]"
                >
                  Message Received!
                </h3>
                <p className="mt-2 text-sm text-[#5E4873]">
                  Thank you for reaching out. Our Doodle Nest parent team will
                  reply to you shortly.
                </p>
                <button
                  type="button"
                  onClick={closeSupportModal}
                  className="mt-6 px-6 py-3 rounded-full bg-[#FFB800] text-[#43245D] font-extrabold text-sm cursor-pointer"
                >
                  Back to Doodle Nest
                </button>
              </div>
            ) : (
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#9B5DE5]">
                  Parent Support
                </span>
                <h3
                  id="support-modal-title"
                  className="font-display text-2xl font-bold text-[#43245D] mt-1"
                >
                  Ask Doodle Nest Anything
                </h3>
                <p className="text-sm text-[#654E7A] mt-1 mb-5">
                  Send us a quick note about age groups, supplies, or schedules.
                </p>

                <form onSubmit={handleSupportSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#43245D] mb-1">
                      Parent Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-2xl border border-[#DFD0EC] bg-[#FFFBF5] text-sm font-medium focus:outline-none focus:border-[#43245D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#43245D] mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-3 rounded-2xl border border-[#DFD0EC] bg-[#FFFBF5] text-sm font-medium focus:outline-none focus:border-[#43245D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#43245D] mb-1">
                      Your Question
                    </label>
                    <textarea
                      rows="3"
                      required
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 rounded-2xl border border-[#DFD0EC] bg-[#FFFBF5] text-sm font-medium focus:outline-none focus:border-[#43245D]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-[#FFB800] hover:bg-[#FFC72C] text-[#43245D] font-extrabold text-sm shadow-md transition cursor-pointer"
                  >
                    Send Support Request
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
