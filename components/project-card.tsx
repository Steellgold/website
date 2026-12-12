"use client";

import { useDiscordPresence } from "@/components/discord-presence-provider";
import { SkillBadge } from "@/components/skill-badge";
import { Icon_ChromeWebStore, Icon_Npm } from "@/components/tech-icons";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getPresenceAppEntry } from "@/config/discord-presence";
import { type Project, type ProjectImage } from "@/config/projects";
import { getMatchingPresenceActivities } from "@/lib/discord-workspace-match";
import { cn } from "@/lib/utils";
import { RiArrowLeftSLine, RiArrowRightSLine, RiAwardFill, RiGithubFill } from "@remixicon/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { CSSProperties, FC, MouseEvent, useEffect, useState } from "react";

type ProjectCardProps = { project: Project; showBanner?: boolean; maxTechnologies?: number; priorityBanner?: boolean };

const imageSrc = (image: ProjectImage): string => (typeof image === "string" ? image : image.src);

const imageAlt = (image: ProjectImage, locale: "en" | "fr"): string | null => {
  if (typeof image === "string" || !image.alt) return null;
  return image.alt[locale] ?? image.alt.en;
};

const formatElapsedShort = (start: number | null | undefined, now: number): string | null => {
  if (!start) return null;

  const totalMinutes = Math.max(0, Math.floor((now - start) / 60000));
  if (totalMinutes < 1) return "now";
  if (totalMinutes < 60) return `${totalMinutes}m`;

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
};

export const ProjectCard: FC<ProjectCardProps> = ({ project, showBanner = false, maxTechnologies, priorityBanner = false }) => {
  const locale = useLocale() as "en" | "fr";
  const t = useTranslations("projects");
  const hasAward = Boolean(project.awards && project.awards.length > 0);
  const presence = useDiscordPresence();
  const matchingActivities = getMatchingPresenceActivities(presence, project);
  const isCurrentlyActive = matchingActivities.length > 0;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeActivity = isCurrentlyActive ? matchingActivities[activeIndex % matchingActivities.length] : undefined;
  const activeEntry = activeActivity ? (getPresenceAppEntry(activeActivity) ?? null) : null;
  const [now, setNow] = useState(() => Date.now());
  const images = project.images ?? [];
  const visibleTechnologies = maxTechnologies ? project.technologies.slice(0, maxTechnologies) : project.technologies;
  const hiddenTechnologies = maxTechnologies ? project.technologies.slice(maxTechnologies) : [];
  const previewImage = showBanner && images[0] ? imageSrc(images[0]) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const currentImage = lightboxIndex !== null ? images[lightboxIndex] : null;
  const currentAlt = currentImage ? imageAlt(currentImage, locale) : null;

  const goPrev = () => setLightboxIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
  const goNext = () => setLightboxIndex((i) => (i === null ? i : (i + 1) % images.length));
  const close = () => setLightboxIndex(null);
  const stopPropagation = (event: MouseEvent) => event.stopPropagation();
  const openLightbox = () => images.length > 0 && setLightboxIndex(0);

  useEffect(() => {
    if (!isCurrentlyActive) return;

    const tickInterval = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(tickInterval);
  }, [isCurrentlyActive]);

  useEffect(() => {
    if (matchingActivities.length < 2) return;

    const cycleInterval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % matchingActivities.length);
    }, 5000);
    return () => clearInterval(cycleInterval);
  }, [matchingActivities.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex]);

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border",
        previewImage ? "bg-card" : "bg-card/40",
        isCurrentlyActive && "ring-1",
        isCurrentlyActive && previewImage && "transition-shadow duration-300 hover:ring-0"
      )}
      style={isCurrentlyActive ? ({ "--tw-ring-color": `${activeEntry!.color}99` } as CSSProperties) : undefined}
    >
      {previewImage && (
        <div
          className="absolute inset-x-0 top-0 h-48 cursor-pointer overflow-hidden"
          onClick={openLightbox}
          role="button"
          tabIndex={0}
          aria-label={`View ${project.name} screenshots`}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              openLightbox();
            }
          }}
        >
          <Image
            src={previewImage}
            alt=""
            fill
            className="object-cover opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={priorityBanner}
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent from-0% via-black/15 via-35% to-card to-60% dark:via-black/70" />
        </div>
      )}

      <div className={cn("relative z-10 flex h-full flex-col gap-2 px-4 pb-4 sm:px-5 sm:pb-5", previewImage ? "pointer-events-none pt-32" : "pt-4 sm:pt-5")}>
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold whitespace-nowrap">
            <Link href={project.url} target="_blank" rel="noopener noreferrer">
              {project.name}
            </Link>
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            {hasAward && project.githubUrl ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
                  >
                    <RiGithubFill className="h-3.5 w-3.5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>{project.status}</TooltipContent>
              </Tooltip>
            ) : project.githubUrl ? (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
              >
                <RiGithubFill className="h-3 w-3" />
                {project.status}
              </Link>
            ) : (
              <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">{project.status}</span>
            )}

            {hasAward && (
              <Link
                href={project.awards![0]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-md bg-[#F3FF45] px-2 py-0.5 text-xs font-medium text-black"
              >
                <RiAwardFill className="h-3 w-3" />
                {t("awardBadge")}
              </Link>
            )}

            {project.chromeWebStoreUrl && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={project.chromeWebStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
                  >
                    <Icon_ChromeWebStore className="h-3.5 w-3.5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Chrome Web Store</TooltipContent>
              </Tooltip>
            )}

            {project.npmUrl && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={project.npmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-md border border-border text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
                  >
                    <Icon_Npm className="h-3.5 w-3.5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>npm</TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>

        {isCurrentlyActive && activeActivity && activeEntry && (
          <span
            className="pointer-events-auto flex w-full items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs"
            style={{ borderColor: `${activeEntry.color}40` }}
          >
            <activeEntry.icon className="h-3 w-3 shrink-0" style={{ color: activeEntry.color }} />
            {activeActivity.details && <span className="line-clamp-1 break-all">{activeActivity.details}</span>}
            <span className="ml-auto flex shrink-0 items-center gap-1.5">
              {formatElapsedShort(activeActivity.timestamps?.start, now) && (
                <span className="shrink-0 text-muted-foreground">{formatElapsedShort(activeActivity.timestamps?.start, now)}</span>
              )}
              {matchingActivities.length > 1 && (
                <span className="flex shrink-0 items-center gap-0.5">
                  {matchingActivities.map((activity, index) => (
                    <span
                      key={`${activity.name}-${index}`}
                      className={cn("h-1 w-1 rounded-full", index === activeIndex % matchingActivities.length ? "bg-foreground" : "bg-muted-foreground/30")}
                    />
                  ))}
                </span>
              )}
            </span>
          </span>
        )}

        <Link href={project.url} target="_blank" rel="noopener noreferrer" className="pointer-events-auto text-sm leading-relaxed text-muted-foreground">
          {project.description[locale] ?? project.description.en}
        </Link>

        <div className={cn("pointer-events-auto mt-auto flex gap-1.5 pt-1", maxTechnologies ? "flex-nowrap overflow-hidden" : "flex-wrap")}>
          {visibleTechnologies.map((tech) => (
            <SkillBadge key={tech} name={tech} minimized />
          ))}

          {hiddenTechnologies.length > 0 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="inline-flex shrink-0 items-center justify-center rounded-md border border-border bg-card px-1.5 py-1 text-xs text-muted-foreground">
                  +{hiddenTechnologies.length}
                </span>
              </TooltipTrigger>
              <TooltipContent>{hiddenTechnologies.join(", ")}</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      {images.length > 0 && (
        <Dialog open={lightboxIndex !== null} onOpenChange={(open) => !open && close()}>
          <DialogContent
            onClick={close}
            className="flex h-screen w-screen max-w-none items-center justify-center rounded-none border-0 bg-black/95 p-0 ring-0 sm:max-w-none"
          >
            <DialogTitle className="sr-only">{project.name}</DialogTitle>

            {lightboxIndex !== null && currentImage && (
              <>
                {images.length > 1 && (
                  <button
                    onClick={(event) => {
                      stopPropagation(event);
                      goPrev();
                    }}
                    className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 sm:left-6"
                    aria-label="Previous"
                  >
                    <RiArrowLeftSLine className="h-6 w-6 text-white" />
                  </button>
                )}

                <div
                  key={imageSrc(currentImage)}
                  onClick={stopPropagation}
                  className="relative h-full max-h-[85vh] w-full max-w-[92vw] animate-in duration-200 fade-in"
                >
                  <Image
                    src={imageSrc(currentImage)}
                    alt={currentAlt ?? `${project.name} screenshot ${lightboxIndex + 1}`}
                    fill
                    className="object-contain"
                    sizes="90vw"
                  />
                </div>

                {images.length > 1 && (
                  <button
                    onClick={(event) => {
                      stopPropagation(event);
                      goNext();
                    }}
                    className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 sm:right-6"
                    aria-label="Next"
                  >
                    <RiArrowRightSLine className="h-6 w-6 text-white" />
                  </button>
                )}

                <div onClick={stopPropagation} className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-0.5 px-4 text-center">
                  {currentAlt && <span className="text-sm text-white">{currentAlt}</span>}
                  <span className="text-xs text-white/60">
                    {lightboxIndex + 1} / {images.length}
                  </span>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};