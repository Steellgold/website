"use client";

import { DiscordPresenceWidget } from "@/components/discord-presence";
import { SkillBadge } from "@/components/skill-badge";
import { Social_Malt } from "@/components/social-icons";
import { CV_URLS, PERSON, SOCIAL_LINKS } from "@/config/site";
import { lastik } from "@/lib/font";
import { cn } from "@/lib/utils";
import { RiDownloadLine, RiGithubFill, RiLinkedinBoxFill, RiTwitterXFill } from "@remixicon/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

export const HeaderSection: FC = () => {
  const t = useTranslations("header");
  const tCv = useTranslations("cv");
  const locale = useLocale() as "fr" | "en";

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex flex-row items-center gap-3 sm:gap-4">
          <div className="relative flex shrink-0 self-center sm:self-auto">
            <Image src={PERSON.image} alt="Gaëtan Huszovits" width={74} height={74} className="rounded-xl" />
          </div>

          <div className="flex min-w-0 flex-col text-left">
            <span className="text-md text-muted-foreground sm:text-lg">{t("hello")}</span>
            <h1 className={cn("text-3xl sm:text-4xl", lastik.className)}>Gaëtan Huszovits</h1>
          </div>
        </div>

        <Link
          href={CV_URLS[locale] ?? CV_URLS.en}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm transition-colors hover:bg-accent sm:flex"
        >
          <RiDownloadLine className="h-3.5 w-3.5" />
          <span>{tCv("view")}</span>
        </Link>
      </div>

      <div className="mt-1 text-muted-foreground sm:mt-2">
        <p>
          {t("fullStackDeveloper")} <SkillBadge name="TypeScript" size="xs" className="mx-0.5 align-middle" /> {t("fullStackDeveloperSuffix")}
        </p>
        <p>{t("pitch")}</p>
      </div>

      <div
        className={cn(
          "flex flex-row flex-wrap gap-2 *:bg-card *:hover:bg-accent",
          "*:flex *:flex-row *:items-center *:gap-2 *:px-2.5 *:py-1 *:text-sm",
          "*:rounded-md *:border *:border-border *:transition-colors"
        )}
      >
        <Link href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="group">
          <RiLinkedinBoxFill className="h-3.5 w-3.5 group-hover:text-[#0077B5]" />
          <span>LinkedIn</span>
        </Link>

        <Link href={SOCIAL_LINKS.malt} target="_blank" rel="noopener noreferrer" className="group">
          <Social_Malt className="h-3.5 w-3.5 group-hover:text-[#FC5656]" />
          <span>Malt</span>
        </Link>

        <Link href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="group">
          <RiGithubFill className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </Link>

        <Link href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer" className="group">
          <RiTwitterXFill className="h-3.5 w-3.5" />
          <span>X</span>
        </Link>
      </div>

      <DiscordPresenceWidget />
    </div>
  );
};