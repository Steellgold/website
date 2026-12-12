"use client";

import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/config/site";
import { lastik } from "@/lib/font";
import { cn } from "@/lib/utils";
import { RiCheckLine, RiExternalLinkLine, RiFileCopyLine } from "@remixicon/react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { FC, useState } from "react";

export const FreelanceSection: FC = () => {
  const t = useTranslations("freelance");
  const servicesPrimary = t.raw("servicesPrimary") as string[];
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="mt-12 flex w-full flex-col gap-4 rounded-lg border border-border bg-card/40 p-5 sm:p-6">
      <div className="flex flex-col gap-2">
        <h2 className={cn("text-2xl text-pretty sm:text-3xl", lastik.className)}>{t("title")}</h2>
        <p className="text-pretty text-muted-foreground">{t("pitch")}</p>
      </div>

      <ul className="flex flex-col gap-2">
        {servicesPrimary.map((service) => (
          <li key={service} className="flex items-center gap-2 text-sm">
            <RiCheckLine className="h-4 w-4 shrink-0 text-flag-blue" />
            {service}
          </li>
        ))}
      </ul>

      <div className="mt-2 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
        <span className="text-sm text-muted-foreground">{t("quoteNote")}</span>

        <div className="flex w-full flex-row gap-2 sm:ml-auto sm:w-auto">
          <Link
            href={SOCIAL_LINKS.malt}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:bg-accent sm:flex-none"
          >
            <span className="sm:hidden">Malt</span>
            <span className="hidden sm:inline">{t("maltCta")}</span>
            <RiExternalLinkLine className="h-3.5 w-3.5" />
          </Link>

          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-primary py-1.5 pr-1.5 pl-3 text-sm font-medium text-primary-foreground">
            <Link href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Link>
            <button
              onClick={handleCopy}
              aria-label="Copy email"
              className="flex h-6 w-6 items-center justify-center rounded-sm transition-colors hover:bg-primary-foreground/10"
            >
              {copied ? <RiCheckLine className="h-3.5 w-3.5" /> : <RiFileCopyLine className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};