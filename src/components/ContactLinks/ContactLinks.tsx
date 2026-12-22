import type { ComponentType, SVGProps } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import { ExternalLinkIcon } from "../icons/ExternalLinkIcon";
import { GitHubIcon } from "../icons/GitHubIcon";
import { LinkedInIcon } from "../icons/LinkedInIcon";
import { Tooltip } from "../Tooltip/Tooltip";
import { useTooltip } from "../Tooltip/useTooltip";
import styles from "./ContactLinks.module.scss";

// data-model.md ContactLink
interface ContactLink {
  id: "github" | "linkedin";
  label: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const CONTACT_LINKS: readonly ContactLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/biancashiromoto",
    Icon: GitHubIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bshiromoto/",
    Icon: LinkedInIcon,
  },
];

function ContactLinkItem({ link }: { link: ContactLink }) {
  const { messages } = useLanguage();
  const tooltip = useTooltip();
  const { Icon } = link;

  return (
    <a
      className={styles.link}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${link.label} ${messages.newTabSuffix}`}
      {...tooltip.triggerProps}
    >
      <Icon className={styles.logo} />
      <Tooltip visible={tooltip.visible}>
        {link.label}
        <ExternalLinkIcon />
      </Tooltip>
    </a>
  );
}

/** Links de GitHub e LinkedIn do topo. Abrem em nova guia (FR-015 a FR-019). */
export function ContactLinks() {
  return (
    <>
      {CONTACT_LINKS.map((link) => (
        <ContactLinkItem key={link.id} link={link} />
      ))}
    </>
  );
}
