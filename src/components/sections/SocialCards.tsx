import Image from "next/image";
import type { ReactNode } from "react";
import type { Dictionary } from "@/content";
import { siteConfig } from "@/config/site";
import { getGitHubLanguages, getGitHubProfile } from "@/lib/github";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  DocumentIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/icons";

type Cards = Dictionary["contact"]["cards"];

const linkClass =
  "mt-auto inline-flex min-h-11 items-center text-sm font-medium text-accent hover:text-accent-hover";

const langColors = [
  "bg-lang-1",
  "bg-lang-2",
  "bg-lang-3",
  "bg-lang-4",
] as const;

function Card({
  icon,
  label,
  primary = false,
  children,
}: {
  icon: ReactNode;
  label: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <article
      className={`flex w-[280px] shrink-0 flex-col gap-3 rounded-[18px] border bg-bg p-5 transition-colors hover:border-violet focus-within:border-violet motion-reduce:transition-none sm:w-[320px] ${primary ? "border-accent" : "border-line"}`}
    >
      <div className="flex items-center gap-2 text-sm font-medium text-muted">
        <span className="text-accent">{icon}</span>
        {label}
      </div>
      {children}
    </article>
  );
}

function ExternalLabel({ children }: { children: ReactNode }) {
  return (
    <>
      {children} <span aria-hidden="true">&nbsp;↗</span>
    </>
  );
}

export async function GitHubCard({ dict }: { dict: Cards }) {
  const [profile, languages] = await Promise.all([
    getGitHubProfile(),
    getGitHubLanguages(),
  ]);

  return (
    <Card icon={<GitHubIcon />} label="GitHub">
      {profile ? (
        <div className="flex items-center gap-3">
          <Image
            src={profile.avatarUrl}
            alt=""
            width={48}
            height={48}
            className="size-12 rounded-full border border-line-strong"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold">
              {profile.name ?? profile.login}
            </p>
            <p className="truncate font-mono text-xs text-subtle">
              @{profile.login}
            </p>
          </div>
        </div>
      ) : (
        <p className="font-semibold">@{siteConfig.githubUser}</p>
      )}
      <p className="line-clamp-2 text-sm leading-relaxed text-muted">
        {profile?.bio ?? dict.githubFallback}
      </p>
      {languages ? (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-subtle">{dict.languagesLabel}</p>
          <div
            role="img"
            aria-label={`${dict.languagesLabel}: ${languages.map((l) => `${l.name} ${l.percent}%`).join(", ")}`}
            className="flex h-2 gap-0.5 overflow-hidden rounded-full"
          >
            {languages.map((l, i) => (
              <span
                key={l.name}
                className={`h-full ${langColors[i]}`}
                style={{ width: `${l.percent}%` }}
              />
            ))}
          </div>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
            {languages.map((l, i) => (
              <li key={l.name} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${langColors[i]}`}
                />
                {l.name} {l.percent}%
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {profile ? (
        <p className="font-mono text-xs text-subtle">
          {dict.repos(profile.publicRepos)}
        </p>
      ) : null}
      <a
        href={profile?.url ?? siteConfig.github}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <ExternalLabel>{dict.viewProfile}</ExternalLabel>
      </a>
    </Card>
  );
}

export function LinkedInPostCard({ dict }: { dict: Cards }) {
  return (
    <Card icon={<LinkedInIcon />} label="LinkedIn">
      <p className="font-mono text-xs text-subtle">{dict.latestPost}</p>
      <blockquote className="line-clamp-4 text-sm leading-relaxed text-fg">
        {dict.postExcerpt}
      </blockquote>
      <a
        href={siteConfig.linkedinActivity}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <ExternalLabel>{dict.postCta}</ExternalLabel>
      </a>
    </Card>
  );
}

export function LinkedInProfileCard({ dict }: { dict: Cards }) {
  return (
    <Card icon={<LinkedInIcon />} label="LinkedIn">
      <p className="font-semibold">{siteConfig.name}</p>
      <p className="text-sm leading-relaxed text-muted">
        {siteConfig.linkedinHeadline}
      </p>
      <p className="text-sm leading-relaxed text-muted">
        <span className="text-subtle">{dict.linkedinTopicsLabel}: </span>
        {dict.linkedinTopics}
      </p>
      <a
        href={siteConfig.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <ExternalLabel>{dict.viewProfile}</ExternalLabel>
      </a>
    </Card>
  );
}

export function EmailCard({ dict }: { dict: Cards }) {
  return (
    <Card icon={<MailIcon />} label={dict.emailLabel} primary>
      <p className="break-all text-lg font-semibold">{siteConfig.email}</p>
      <p className="text-sm text-muted">{dict.availability}</p>
      <div className="mt-auto flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-bg transition-colors hover:bg-accent-hover"
        >
          {dict.emailCta}
        </a>
        <CopyButton
          text={siteConfig.email}
          label={dict.copy}
          copiedLabel={dict.copied}
        />
      </div>
    </Card>
  );
}

export function CvCard({ dict, href }: { dict: Cards; href: string }) {
  return (
    <Card icon={<DocumentIcon />} label={dict.cvLabel}>
      <p className="font-semibold">{siteConfig.name}</p>
      <a href={href} download className={linkClass}>
        {dict.cvCta}
      </a>
    </Card>
  );
}
