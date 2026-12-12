import { RiArrowLeftLine } from "@remixicon/react";
import Link from "next/link";
import { FC } from "react";

export const BackLink: FC = () => (
  <Link
    href="/"
    className="mb-8 inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
  >
    <RiArrowLeftLine className="h-4 w-4" />
    Gaëtan Huszovits
  </Link>
);