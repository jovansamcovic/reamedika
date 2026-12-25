"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { ARTICLES, TOPICS, type Article } from "@/src/5-entities/article";
import { oldSite } from "@/src/6-shared/config";
import { ButtonLink } from "@/src/6-shared/ui/button";

/** Početna: tri najnovija teksta. */
export function ArticlesHome() {
  const t = useTranslations("Blog");

  return (
    <section aria-labelledby="blog-naslov" className="border-t border-line">
      <div className="flex min-h-14 items-center justify-between px-4 md:px-6">
        <h2 id="blog-naslov" className="ui-up text-[16px] font-medium">
          {t("homeTitle")}
        </h2>
        <ButtonLink href="/blog" variant="mist" className="my-1.5">
          {t("all")}
        </ButtonLink>
      </div>
      <ul className="grid border-t border-line md:grid-cols-3">
        {ARTICLES.slice(0, 3).map((article) => (
          <li key={article.path} className="border-line max-md:border-b md:border-r md:last:border-r-0">
            <ArticleLink article={article} className="flex h-full flex-col justify-between gap-6 px-4 py-6 hover:bg-butter md:min-h-[260px] md:px-6">
              <span className="text-[14px] text-berry">{article.topic}</span>
              <span className="text-[clamp(23px,2.3vw,32px)] leading-[1.15] tracking-[-0.015em]">{article.title}</span>
            </ArticleLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Svi tekstovi, po temama. */
export function Articles() {
  const t = useTranslations("Blog");
  const [topic, setTopic] = useState<Article["topic"] | null>(null);
  const shown = topic ? ARTICLES.filter((article) => article.topic === topic) : ARTICLES;

  return (
    <>
      <div role="group" aria-label={t("topics")} className="ui-scroll flex gap-1.5 px-4 py-1 pb-6 md:px-6">
        {[null, ...TOPICS].map((item) => (
          <button
            key={item ?? "sve"}
            type="button"
            onClick={() => setTopic(item)}
            aria-pressed={item === topic}
            className="min-h-11 flex-none rounded-[4px] bg-mist px-4 whitespace-nowrap transition-colors hover:bg-butter aria-pressed:bg-ink aria-pressed:text-white"
          >
            {item ?? t("everything")}
          </button>
        ))}
      </div>
      <ul className="border-t border-line">
        {shown.map((article) => (
          <li key={article.path} className="border-b border-line">
            <ArticleLink article={article} className="flex items-baseline justify-between gap-6 px-4 py-4 hover:bg-butter md:px-6">
              <span className="text-[clamp(19px,2vw,27px)] leading-tight tracking-[-0.01em]">{article.title}</span>
              <span className="text-[14px] whitespace-nowrap text-ash">{article.topic}</span>
            </ArticleLink>
          </li>
        ))}
      </ul>
    </>
  );
}

function ArticleLink({ article, className, children }: { article: Article; className: string; children: React.ReactNode }) {
  const t = useTranslations("Blog");
  return (
    <a href={oldSite(article.path)} target="_blank" rel="noopener" className={`no-underline transition-colors focus-visible:-outline-offset-2 ${className}`}>
      {children}
      <span className="sr-only">{t("newTab")}</span>
    </a>
  );
}
