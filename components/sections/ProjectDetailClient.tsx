"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Project } from "@/types";
import Reveal from "@/components/animations/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import ImageCarousel from "@/components/ui/ImageCarousel";

interface ProjectDetailClientProps {
  project: Project;
}

export default function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const problemPoints =
    project.problemPoints?.length > 0
      ? project.problemPoints
      : project.problem
        ? [project.problem]
        : [];
  const solutionSummary = project.solutionSummary || project.solution || "";
  const features = project.features || [];
  const screenshots =
    project.screenshots?.length > 0
      ? project.screenshots
      : project.image
        ? [project.image]
        : [];

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <Reveal>
          <Link href="/projects">
            <motion.div
              className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-8 cursor-hover"
              whileHover={{ x: -5 }}
            >
              <ArrowLeft size={20} />
              <span>Back to Projects</span>
            </motion.div>
          </Link>
        </Reveal>

        <div className="mb-12">
          <Reveal>
            <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
              <div className="flex-1 min-w-[300px]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-2 bg-accent/20 text-accent text-sm font-semibold rounded-full">
                    {project.category}
                  </span>
                  <span className="text-text-secondary text-sm">{project.duration}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-heading font-bold gradient-text mb-4">
                  {project.title}
                </h1>
                <p className="text-xl text-text-secondary">{project.description}</p>
              </div>
              <div className="flex gap-3">
                {project.githubUrl && (
                  <MagneticButton href={project.githubUrl} className="flex items-center gap-2">
                    <Github size={20} />
                    Code
                  </MagneticButton>
                )}
                {project.liveUrl && (
                  <MagneticButton href={project.liveUrl} className="flex items-center gap-2">
                    <ExternalLink size={20} />
                    Live Demo
                  </MagneticButton>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <ImageCarousel images={screenshots} alt={project.title} />
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <Reveal>
              <GlassCard>
                <h2 className="text-2xl font-heading font-bold mb-4">Overview</h2>
                <p className="text-text-secondary leading-relaxed">{project.longDescription}</p>
              </GlassCard>
            </Reveal>

            {(project.problemIntro || problemPoints.length > 0) && (
              <Reveal>
                <GlassCard>
                  <h2 className="text-2xl font-heading font-bold mb-4">The Problem</h2>
                  {project.problemIntro && (
                    <p className="text-text-secondary leading-relaxed mb-4">
                      {project.problemIntro}
                    </p>
                  )}
                  {problemPoints.length > 0 && (
                    <ul className="space-y-3">
                      {problemPoints.map((point, index) => (
                        <li key={index} className="flex items-start gap-3 text-text-secondary">
                          <span className="text-accent mt-1 shrink-0">•</span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </GlassCard>
              </Reveal>
            )}

            {(solutionSummary || features.length > 0) && (
              <Reveal>
                <GlassCard>
                  <h2 className="text-2xl font-heading font-bold mb-4">The Solution</h2>
                  {solutionSummary && (
                    <p className="text-text-secondary leading-relaxed mb-5">{solutionSummary}</p>
                  )}
                  {features.length > 0 && (
                    <>
                      <h3 className="text-lg font-heading font-semibold mb-3">Features</h3>
                      <ul className="space-y-3">
                        {features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-3 text-text-secondary">
                            <span className="text-accent mt-1 shrink-0">✓</span>
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </GlassCard>
              </Reveal>
            )}

            {project.architecture && (
              <Reveal>
                <GlassCard>
                  <h2 className="text-2xl font-heading font-bold mb-4">Architecture</h2>
                  <p className="text-text-secondary leading-relaxed">{project.architecture}</p>
                </GlassCard>
              </Reveal>
            )}

            {project.challenges && project.challenges.length > 0 && (
              <Reveal>
                <GlassCard>
                  <h2 className="text-2xl font-heading font-bold mb-4">Key Challenges</h2>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-3 text-text-secondary">
                        <span className="text-accent mt-1">•</span>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            )}

            {project.results && project.results.length > 0 && (
              <Reveal>
                <GlassCard>
                  <h2 className="text-2xl font-heading font-bold mb-4">Results & Impact</h2>
                  <ul className="space-y-3">
                    {project.results.map((result, index) => (
                      <li key={index} className="flex items-start gap-3 text-text-secondary">
                        <span className="text-accent mt-1">✓</span>
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            )}
          </div>

          <div className="space-y-6">
            <Reveal delay={0.3}>
              <GlassCard>
                <h3 className="text-xl font-heading font-bold mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 bg-card-hover text-text-secondary text-sm rounded-lg border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.4}>
              <GlassCard>
                <h3 className="text-xl font-heading font-bold mb-4">Project Info</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-text-secondary text-sm mb-1">Category</p>
                    <p className="font-heading font-semibold">{project.category}</p>
                  </div>
                  <div>
                    <p className="text-text-secondary text-sm mb-1">Duration</p>
                    <p className="font-heading font-semibold">{project.duration}</p>
                  </div>
                  {project.githubUrl && (
                    <div>
                      <p className="text-text-secondary text-sm mb-1">Repository</p>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-accent hover:text-purple-400 transition-colors cursor-hover"
                      >
                        <Github size={16} />
                        View on GitHub
                      </a>
                    </div>
                  )}
                  {project.liveUrl && (
                    <div>
                      <p className="text-text-secondary text-sm mb-1">Live Site</p>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-accent hover:text-purple-400 transition-colors cursor-hover"
                      >
                        <ExternalLink size={16} />
                        Visit Website
                      </a>
                    </div>
                  )}
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
