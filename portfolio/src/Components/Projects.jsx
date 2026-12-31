import { FaRobot, FaPlane, FaCompass, FaGithub } from 'react-icons/fa';
import { HiArrowUpRight } from 'react-icons/hi2';
import { Link } from 'react-router-dom';
import cyclicalLogo from '../assets/cyclical-logo.svg';
import cyclicalTall from '../assets/cyclical-tall.webp';
import cyclicalWide from '../assets/cyclical-wide.webp';

const cyclical = {
  title: 'Cyclical',
  url: 'https://cyclical-ten.vercel.app',
  role: 'Full Stack Developer (Dec 2026 - Present)',
  points: [
    'Built an endurance training web app that brings workouts, sleep and recovery from Garmin and Intervals.icu into one dashboard.',
    'Developed an AI coach that plans a full race season and adapts to completed workouts, using LLM tool calling behind a rate-limited Cloudflare Worker.',
    'Designed a route builder that generates and ranks rides and runs by distance and climb, with live weather, cycling paths and transport data in Singapore.',
  ],
  tools: ['React', 'TypeScript', 'Vite', 'Cloudflare Workers', 'Firebase', 'OpenAI', 'Mapbox', 'Garmin API', 'Vercel'],
};

const projects = [
  {
    title: 'Educational Tutor Bot',
    icon: FaRobot,
    url: 'https://eduble-zeta.vercel.app/',
    github: 'https://github.com/keithfykai/Final-Year-Project---Educational-Tutor-Bot',
    role: 'Full Stack Developer (Jul 2025 - Present)',
    points: [
      'Designed and built an AI-powered, syllabus-aligned educational tutor using a RAG pipeline with vector search and LLM integration.',
      'Implemented full-stack architecture with user authentication and session management.',
      'Deployed Next.js frontend on Vercel and Flask backend on Google Cloud using Docker and CI/CD pipelines.',
    ],
    tools: ['Next.js', 'Flask', 'TypeScript', 'Python', 'Firebase', 'OpenAI', 'Docker', 'GCP', 'GitHub Actions'],
  },
  {
    title: 'TravelLog Mobile Application',
    icon: FaPlane,
    url: 'https://travel-log--xqwlt2zf11.expo.app',
    github: 'https://github.com/keithfykai/TravelLog',
    role: 'Team Lead / Full Stack Developer (Jan 2025 - Jun 2025)',
    points: [
      'Spearheaded development of a travel journal app with built-in expense tracking and daily sentiment logging.',
      'Designed schema for real-time storage and retrieval of geo-tagged entries and budget summaries.',
    ],
    tools: ['React Native', 'JavaScript', 'Node.js', 'Firebase Auth', 'HTML/CSS', 'Figma', 'Redux', 'Redux Toolkit'],
  },
  {
    title: 'GoWhere Web Application',
    icon: FaCompass,
    url: 'https://keithfykai.github.io/GoWhere/',
    github: 'https://github.com/keithfykai/GoWhere',
    role: 'Team Leader / Full Stack Developer (Aug 2023 - Dec 2023)',
    points: [
      'Developed a location discovery platform with ranking algorithms based on user activity and preferences.',
      'Designed backend services to aggregate user interaction logs and generate personalized recommendations.',
    ],
    tools: ['React.js', 'Node.js', 'Firebase Auth and Firestore', 'HTML/CSS', 'Figma'],
  },
];

function ProjectBody({ role, points, tools }) {
  return (
    <>
      <p className="mt-1 text-sm text-subtle">{role}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-brand">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tools">
        {tools.map((tool) => <li key={tool} className="glass-pill !px-2.5 !py-1 !text-xs text-subtle">{tool}</li>)}
      </ul>
    </>
  );
}

function CyclicalCard() {
  return (
    <article className="glass-card grid overflow-hidden rounded-[36px] p-2.5 lg:grid-cols-2">
      {/* The wide picture where the card is one broad column, the tall one on phones and side by side */}
      <picture>
        <source media="(min-width: 640px) and (max-width: 1023px)" srcSet={cyclicalWide} />
        <img
          className="w-full rounded-[27px] object-cover lg:h-full"
          src={cyclicalTall}
          alt="Cyclical showing a 30.4 km loop route on a map, with a readiness score of 78"
        />
      </picture>
      <div className="p-5 sm:p-8">
        <div className="flex items-center gap-3">
          <img className="size-11" src={cyclicalLogo} alt="" />
          <h2 className="title-section">{cyclical.title}</h2>
        </div>
        <ProjectBody {...cyclical} />
        <a href={cyclical.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">
          Open Cyclical <HiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

/* The homepage section: Cyclical in full, the others as short tiles that lead to the projects page. */
export function FeaturedProjects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="title-section">Projects</h2>
        <Link to="/keithfykai/projects" className="font-semibold text-accent hover:underline">
          See all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      <CyclicalCard />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {projects.map(({ title, icon }) => {
          const Icon = icon;
          return (
            <Link key={title} to="/keithfykai/projects" className="glass-card lift flex items-center gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-(--glass-field) text-xl text-accent">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="font-semibold leading-snug">{title}</h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20">
      <h1 className="title-page mb-10 text-center">Projects</h1>

      <CyclicalCard />

      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, icon, url, github, ...body }) => {
          const Icon = icon;
          return (
          <article key={title} className="glass-card lift flex flex-col p-6">
            <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-(--glass-field) text-2xl text-accent">
              <Icon aria-hidden="true" />
            </span>
            <h2 className="title-card">{title}</h2>
            <ProjectBody {...body} />
            <div className="mt-auto flex flex-wrap gap-5 pt-6 text-sm font-semibold text-accent">
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${title}: live demo`} className="inline-flex items-center gap-1.5 hover:underline">
                Live demo <HiArrowUpRight aria-hidden="true" />
              </a>
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${title}: view on GitHub`} className="inline-flex items-center gap-1.5 hover:underline">
                <FaGithub aria-hidden="true" /> GitHub
              </a>
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
