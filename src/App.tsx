import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { Navbar, SectionId } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Reveal } from './components/Reveal';
import { SafeImage } from './components/SafeImage';
import { portfolioData, ProjectCategory, ProjectItem } from './data/portfolioData';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Web & Apps',
  'AI Prototypes',
  'Brand & SEO',
];

const SECTION_IDS: SectionId[] = ['about', 'experience', 'projects', 'skills', 'contact'];

export default function App() {
  const { profile, metricsStrip, about, experience, projects, skills, contact } = portfolioData;

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Internship Opportunity');
  const [messageBody, setMessageBody] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return next;
    });
  };

  // Highlight active section in sticky navbar using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -58% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScrollTop = () => {
      if (window.scrollY < 180) {
        setActiveSection(null);
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return projects;
    return projects.filter((p) => p.category === selectedFilter);
  }, [projects, selectedFilter]);

  const featuredShowcaseProjects = useMemo(() => projects.slice(0, 4), [projects]);
  const activeHeroProject = featuredShowcaseProjects[heroSlideIndex] ?? projects[0];

  const isEmailPlaceholder = contact.email.startsWith('[');
  const hasRealLinkedin = Boolean(contact.linkedinUrl && !contact.linkedinUrl.startsWith('['));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `[Portfolio] ${inquiryType} — from ${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Poojan,\n\nName: ${senderName}\nEmail: ${senderEmail}\nTopic: ${inquiryType}\n\n${messageBody}`
    );

    if (isEmailPlaceholder) {
      const draft = `To: ${contact.email}\nSubject: [Portfolio] ${inquiryType} — from ${senderName}\n\n${messageBody}`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(draft).catch(() => {});
      }
      setFormNotice(
        'Your draft message is ready and copied to clipboard. Update the placeholder email in src/data/portfolioData.ts to activate direct mailto sending.'
      );
      return;
    }

    const mailtoHref = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoHref;
    setFormNotice('Opening your email client with your pre-filled message.');
  };

  return (
    <div id="top" className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar
        brandName={profile.name}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main>
        {/* 1. HERO SECTION */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Identity, positioning statement, and primary actions */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {profile.degree}
                  <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                  {profile.college}
                </p>

                <h1 className="mt-4 max-w-2xl text-balance text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-zinc-50">
                  {profile.name}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
                  {profile.heroStatement}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus-visible:ring-offset-zinc-950"
                  >
                    <span>{profile.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:focus-visible:ring-offset-zinc-950"
                  >
                    {profile.secondaryCta}
                  </a>
                </div>
              </div>

              <p className="mt-8 border-t border-zinc-200 pt-4 text-xs leading-relaxed text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                {profile.availabilityLine}
              </p>
            </div>

            {/* Right column: Matching-height featured work showcase using real uploaded visuals */}
            <div className="flex flex-col lg:col-span-5">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeHeroProject)}
                  className="group relative flex-1 overflow-hidden bg-zinc-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:bg-zinc-900"
                >
                  <div className="aspect-[16/10] w-full lg:h-full lg:min-h-[260px]">
                    <SafeImage
                      src={activeHeroProject.thumbnail}
                      alt={activeHeroProject.thumbnailAlt}
                      eager
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="flex items-center justify-between gap-4 border-t border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(activeHeroProject)}
                    className="min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                  >
                    <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">
                      Featured · {activeHeroProject.typeLabel}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400">
                      {activeHeroProject.title}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setHeroSlideIndex(
                          (prev) =>
                            (prev - 1 + featuredShowcaseProjects.length) %
                            featuredShowcaseProjects.length
                        )
                      }
                      aria-label="Previous featured project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHeroSlideIndex((prev) => (prev + 1) % featuredShowcaseProjects.length)
                      }
                      aria-label="Next featured project"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column summary strip below hero split */}
          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 md:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-800">
            {metricsStrip.map((item) => (
              <div
                key={item.label}
                className="bg-white px-5 py-4 dark:bg-zinc-900/90"
              >
                <div className="tabular-nums text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl dark:text-zinc-50">
                  {item.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section
          id="about"
          className="border-t border-zinc-200 bg-white py-16 sm:py-24 dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <p className="font-serif text-sm italic text-blue-600 dark:text-blue-400">
                    01. About
                  </p>
                  <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                    {about.heading}
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <div className="max-w-2xl space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {about.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <dl className="mt-10 grid gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-2 dark:border-zinc-800">
                    {about.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. EXPERIENCE TIMELINE SECTION */}
        <section
          id="experience"
          className="border-t border-zinc-200 py-16 sm:py-24 dark:border-zinc-800"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <p className="font-serif text-sm italic text-blue-600 dark:text-blue-400">
                    02. Experience
                  </p>
                  <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                    Hands-on roles across operations, campus leadership &amp; trade.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    From hospitality inventory workflows on AppSheet to college sponsorships and
                    family business trade in Ratlam.
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <ol className="relative space-y-10 border-s border-zinc-200 ps-6 sm:ps-8 dark:border-zinc-800">
                    {experience.map((item) => (
                      <li key={item.id} className="relative">
                        {/* Clean timeline node */}
                        <span
                          aria-hidden="true"
                          className="absolute -start-[29px] sm:-start-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-zinc-50 dark:border-blue-400 dark:bg-zinc-950"
                        />

                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                            {item.role}
                          </h3>
                          <span className="tabular-nums text-xs font-medium text-zinc-500 whitespace-nowrap shrink-0 dark:text-zinc-400">
                            {item.period}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                          <span>{item.organization}</span>
                          {item.location && (
                            <>
                              <span aria-hidden="true" className="text-zinc-400">
                                ·
                              </span>
                              <span className="font-normal text-zinc-500 dark:text-zinc-400">
                                {item.location}
                              </span>
                            </>
                          )}
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {item.summary}
                        </p>

                        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {item.highlights.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. PROJECTS / CASE STUDIES SECTION */}
        <section
          id="projects"
          className="border-t border-zinc-200 bg-white py-16 sm:py-24 dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-serif text-sm italic text-blue-600 dark:text-blue-400">
                    03. Projects &amp; Case Studies
                  </p>
                  <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                    Selected builds, brand decks &amp; SEO work.
                  </h2>
                </div>

                {/* Interactive category filter buttons */}
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const active = selectedFilter === option;
                    return (
                      <button
                        key={option}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setSelectedFilter(option)}
                        className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          active
                            ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                            : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.04}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-zinc-700">
                    {/* Thumbnail */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Open case study: ${project.title}`}
                      className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:border-zinc-800 dark:bg-zinc-900"
                    >
                      <SafeImage
                        src={project.thumbnail}
                        alt={project.thumbnailAlt}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      {/* Quiet unboxed metadata line */}
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span>{project.typeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.yearOrTag}</span>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-zinc-900 dark:text-zinc-50">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm dark:hover:text-blue-400"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                        {project.summary}
                      </p>

                      <div className="mt-4 border-t border-zinc-200/80 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Tools: </span>
                        <span>{project.tools.join(' · ')}</span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-blue-600 whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          <span>View case study</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <div className="flex items-center gap-2">
                          {project.pdfUrl && (
                            <a
                              href={project.pdfUrl}
                              download
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>PDF</span>
                            </a>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                            >
                              <span>Live</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SKILLS & TOOLS SECTION */}
        <section
          id="skills"
          className="border-t border-zinc-200 py-16 sm:py-24 dark:border-zinc-800"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div>
                <p className="font-serif text-sm italic text-blue-600 dark:text-blue-400">
                  04. Skills &amp; Tools
                </p>
                <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                  Capabilities across strategy, partnerships &amp; execution.
                </h2>
              </div>

              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {skills.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/70"
                  >
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {group.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-800 whitespace-nowrap dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. CONTACT SECTION */}
        <section
          id="contact"
          className="border-t border-zinc-200 bg-white py-16 sm:py-24 dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-12">
                {/* Direct details */}
                <div className="lg:col-span-5">
                  <p className="font-serif text-sm italic text-blue-600 dark:text-blue-400">
                    05. Contact
                  </p>
                  <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
                    {contact.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                    {contact.subheading}
                  </p>

                  <div className="mt-8 space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <Mail
                          className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        {isEmailPlaceholder ? (
                          <span className="truncate text-sm text-zinc-700 dark:text-zinc-300">
                            {contact.email}
                          </span>
                        ) : (
                          <a
                            href={`mailto:${contact.email}`}
                            className="truncate text-sm font-medium text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                          >
                            {contact.email}
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        {emailCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <Linkedin
                        className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      {hasRealLinkedin ? (
                        <a
                          href={contact.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="truncate text-sm font-medium text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                        >
                          {contact.linkedinDisplay}
                        </a>
                      ) : (
                        <span className="truncate text-sm text-zinc-700 dark:text-zinc-300">
                          {contact.linkedinDisplay}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-zinc-600 dark:text-zinc-400">
                        {contact.locationNote}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mailto contact form */}
                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleContactSubmit}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/70"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          Your name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="e.g., Riya Sharma"
                          className="mt-1.5 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                        >
                          Your email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="mt-1.5 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        What are you reaching out about?
                      </label>
                      <select
                        id="contact-topic"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                      >
                        <option value="Internship Opportunity">Internship Opportunity</option>
                        <option value="Entry-Level Role">Entry-Level Role</option>
                        <option value="Digital Marketing / Strategy Project">
                          Digital Marketing / Strategy Project
                        </option>
                        <option value="General Conversation">General Conversation</option>
                      </select>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={messageBody}
                        onChange={(e) => setMessageBody(e.target.value)}
                        placeholder="Share a quick note about the role, team, or project..."
                        className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white p-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                      />
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus-visible:ring-offset-zinc-900"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send via email</span>
                      </button>

                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Opens your default email client.
                      </span>
                    </div>

                    {formNotice && (
                      <p
                        role="status"
                        className="mt-4 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-xs leading-relaxed text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                      >
                        {formNotice}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-zinc-400">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.baseCity}
          </p>
          <a
            href="#top"
            className="font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Back to top
          </a>
        </div>
      </footer>

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
