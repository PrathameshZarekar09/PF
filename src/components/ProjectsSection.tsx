import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { Suspense, lazy, useState, type MouseEvent } from 'react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolio';

const ProjectPreviewCanvas = lazy(() =>
  import('./three/ProjectPreviewCanvas').then((m) => ({
    default: m.ProjectPreviewCanvas,
  })),
);

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
    >
      {/* Interactive 3D Procedural Preview */}
      <div
        onClick={() => onSelect(project)}
        className="relative h-60 w-full cursor-pointer overflow-hidden border-b border-white/10 bg-[#050814]"
      >
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center font-mono-code text-xs text-slate-500">
              LOADING_3D_PREVIEW...
            </div>
          }
        >
          <ProjectPreviewCanvas
            mode={project.previewMode}
            accentFrom={project.accentFrom}
            accentTo={project.accentTo}
          />
        </Suspense>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b18] via-transparent to-transparent" />

        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 backdrop-blur-md">
          <Layers className="h-3.5 w-3.5 text-cyan-300" />
          <span className="font-mono-code text-[11px] text-slate-200">
            Interactive 3D Preview
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project);
          }}
          aria-label={`Inspect ${project.title}`}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-slate-950/70 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-cyan-300"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-wider text-cyan-400">
            {project.tagline}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-200 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>

          <ul className="mt-4 space-y-1.5">
            {project.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs text-slate-400"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400/80" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 font-mono-code text-[11px] text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2 text-xs font-semibold text-white ring-1 ring-cyan-400/35 transition hover:ring-cyan-300"
            >
              Project Details
            </button>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            ) : (
              <span
                title="Add githubUrl in src/data/portfolio.ts"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/40 px-3.5 py-2 text-xs text-slate-500"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Repo Link Pending
              </span>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/25"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            ) : (
              <span
                title="Add demoUrl in src/data/portfolio.ts"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/40 px-3.5 py-2 text-xs text-slate-500"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo Pending
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 space-y-3"
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-cyan-400">
            03 // Featured Work
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Featured <span className="text-gradient-cosmic">Projects</span>
          </h2>
          <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
            Interactive WebXR experiences, scientific simulations, and quantum physics visualizations. Click any project to inspect its full breakdown.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-cyan-400/30"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-slate-950/80 text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="h-64 w-full border-b border-white/10 bg-[#050814] sm:h-72">
                <Suspense fallback={null}>
                  <ProjectPreviewCanvas
                    mode={selectedProject.previewMode}
                    accentFrom={selectedProject.accentFrom}
                    accentTo={selectedProject.accentTo}
                  />
                </Suspense>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <p className="font-mono-code text-xs uppercase tracking-wider text-cyan-400">
                    {selectedProject.tagline}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 font-mono-code text-xs uppercase tracking-widest text-slate-400">
                    Key Features
                  </h4>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-slate-900/60 p-3 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-mono-code text-xs uppercase tracking-widest text-slate-400">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 font-mono-code text-xs text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      <GithubIcon className="h-4 w-4" />
                      View on GitHub
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/50 px-4 py-2.5 text-xs text-slate-400">
                      <GithubIcon className="h-4 w-4" />
                      GitHub URL editable in src/data/portfolio.ts
                    </span>
                  )}

                  {selectedProject.demoUrl ? (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Launch Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/50 px-4 py-2.5 text-xs text-slate-400">
                      <ExternalLink className="h-4 w-4" />
                      Live Demo URL editable in src/data/portfolio.ts
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
