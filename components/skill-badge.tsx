import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SKILLS, type SkillName } from "@/config/skills";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { FC } from "react";

type SkillBadgeProps = { name: SkillName; minimized?: boolean; size?: "default" | "xs"; className?: string };

export const SkillBadge: FC<SkillBadgeProps> = ({ name, minimized = false, size = "default", className }) => {
  const { icon: Icon, url } = SKILLS[name];
  const iconClass = size === "xs" ? "w-3 h-3 shrink-0" : "w-3.5 h-3.5 shrink-0";
  const badgeClass = cn(
    "inline-flex items-center gap-1.5 rounded-md border border-border bg-card",
    "transition-colors hover:bg-accent",
    minimized && "px-1.5 py-1 text-xs",
    !minimized && size === "xs" && "px-1.5 py-0.5 text-xs",
    !minimized && size === "default" && "px-[9.5px] py-[5.5px] text-sm",
    className
  );

  const link = (
    <Link href={url} target="_blank" rel="noopener noreferrer" title={name} aria-label={name} className={badgeClass}>
      <Icon className={iconClass} aria-hidden="true" />
      {!minimized && <span>{name}</span>}
    </Link>
  );

  if (!minimized) return link;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent>{name}</TooltipContent>
    </Tooltip>
  );
};