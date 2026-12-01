import type { CSSProperties } from "react";
import type { Dictionary } from "@/content";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";
import { Marquee } from "@/components/ui/Marquee";
import { TraceSection } from "@/components/ui/TraceSection";
import {
  CvCard,
  EmailCard,
  GitHubCard,
  LinkedInPostCard,
  LinkedInProfileCard,
} from "./SocialCards";

/** The "response" of the request: status line, heading and the contact carousel. */
export function Contact({
  dict,
  node,
}: {
  dict: Dictionary["contact"];
  node: Dictionary["nodes"]["contact"];
}) {
  return (
    <TraceSection
      id="contacto"
      labelledBy="contact-title"
      node={node}
      tone="ok"
    >
      <div
        data-reveal
        style={{ "--i": 0 } as CSSProperties}
        className="flex flex-col gap-8 rounded-[20px] border border-line bg-surface p-6 sm:p-10"
      >
        <div className="flex min-w-0 flex-col gap-3">
          <p className="font-mono text-[13px] text-ok">{dict.status}</p>
          <h2
            id="contact-title"
            className="text-3xl font-semibold tracking-[-0.02em] sm:text-[40px]"
          >
            {dict.title}
          </h2>
          <p className="text-lg text-muted">{dict.lead}</p>
        </div>
        <div
          role="group"
          aria-label={dict.directLabel}
          className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3"
        >
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-11 min-w-0 items-center text-lg font-semibold text-accent [overflow-wrap:anywhere] hover:text-accent-hover"
          >
            {siteConfig.email}
          </a>
          <CopyButton
            text={siteConfig.email}
            label={dict.cards.copy}
            copiedLabel={dict.cards.copied}
          />
          <ButtonLink
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <span aria-hidden="true">&nbsp;↗</span>
          </ButtonLink>
          {siteConfig.cvUrl ? (
            <ButtonLink href={siteConfig.cvUrl} download>
              {dict.cards.cvCta}
            </ButtonLink>
          ) : null}
        </div>
        <Marquee
          label={dict.cards.marqueeLabel}
          pauseLabel={dict.cards.pause}
          playLabel={dict.cards.play}
        >
          <GitHubCard dict={dict.cards} />
          <LinkedInPostCard dict={dict.cards} />
          <LinkedInProfileCard dict={dict.cards} />
          <EmailCard dict={dict.cards} />
          {siteConfig.cvUrl ? (
            <CvCard dict={dict.cards} href={siteConfig.cvUrl} />
          ) : null}
        </Marquee>
      </div>
    </TraceSection>
  );
}
