import { getArticles } from "@/lib/blog";
import { lastik } from "@/lib/font";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";
import { FC } from "react";

export const BlogSection: FC = async () => {
  const t = await getTranslations("blog");
  const locale = await getLocale();
  const articles = await getArticles();

  if (articles.length === 0) return null;

  return (
    <section className="mt-12 flex w-full flex-col gap-3">
      <h2 className={cn("text-2xl sm:text-3xl", lastik.className)}>{t("title")}</h2>

      <div className="flex flex-col">
        {articles.map((article, index) => {
          const translation = article.translations.find((item) => item.language === locale);
          const title = translation?.title ?? article.title;

          return (
            <Link
              key={article.slug}
              href={`/posts/${article.slug}`}
              className={cn(
                "flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between",
                "transition-colors hover:text-muted-foreground",
                index !== articles.length - 1 && "border-b border-border"
              )}
            >
              <span>{title}</span>
              <span className="text-sm whitespace-nowrap text-muted-foreground">
                {format(new Date(article.publishedAt ?? article.createdAt), "MMM d, yyyy")}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};