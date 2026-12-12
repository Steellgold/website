import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/config/projects";
import { lastik } from "@/lib/font";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { FC } from "react";

const FEATURED_COUNT = 4;

export const ProjectsSection: FC = () => {
  const t = useTranslations("projects");
  const featuredProjects = [...PROJECTS].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, FEATURED_COUNT);

  return (
    <section className="mt-12 flex w-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className={cn("text-2xl sm:text-3xl", lastik.className)}>{t("title")}</h2>
        <Link href="/projects" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          {t("viewAll")} ({PROJECTS.length})
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.name} project={project} showBanner={index < 2} maxTechnologies={8} priorityBanner={index === 0} />
        ))}
      </div>
    </section>
  );
};