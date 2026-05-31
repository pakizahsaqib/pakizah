"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeader } from "@/components/layout/section-header";
import { SiteContainer } from "@/components/layout/site-container";
import { ProjectPreview } from "@/components/visuals/project-preview";
import { projects, type Project } from "@/data/site";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-white/15">
        <div className="px-6 pb-5 pt-6">
          <h3 className="font-mono text-lg font-bold tracking-[-0.02em] text-foreground">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>
        <ProjectPreview
          name={project.name}
          previewUrl={project.previewUrl}
          className="mt-auto rounded-none border-0"
        />
      </article>
    </Link>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-border py-20 md:py-28">
      <SiteContainer>
        <FadeIn>
          <SectionHeader
            label="Portfolio"
            title="Selected work"
            description="SaaS platforms, AI products, and developer tools — built and shipped in production."
            align="center"
            className="mx-auto max-w-2xl"
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={0.05 * index}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
