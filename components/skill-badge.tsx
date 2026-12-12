import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SKILLS, type SkillName } from "@/config/skills";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { FC } from "react";

type SkillBadgeProps = {
  name: SkillName;
  minimized?: boolean;
  size?: "default" | "xs";
  className?: string;
};

export const SkillBadge: FC<SkillBadgeProps> = ({ name, minimized = false, size = "default", className }) => {
  const { icon: Icon, url } = SKILLS[name];
  const iconClass = size === "xs" ? "w-3 h-3 shrink-0" : "w-3.5 h-3.5 shrink-0";
  const badgeClass = cn(
    "inline-flex items-center gap-1.5 rounded-md border border-border bg-card",
    "hover:bg-accent transition-colors",
    minimized && "text-xs px-1.5 py-1",
    !minimized && size === "xs" && "text-xs px-1.5 py-0.5",
    !minimized && size === "default" && "text-sm px-[9.5px] py-[5.5px]",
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