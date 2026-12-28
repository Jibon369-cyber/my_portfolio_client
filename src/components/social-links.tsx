import { siteConfig, socialLinks } from "@/content/site";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XIcon,
} from "@/components/icons";

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  X: XIcon,
  WhatsApp: WhatsAppIcon,
} as const;

type SocialLinksProps = {
  showLabels?: boolean;
  className?: string;
  iconClassName?: string;
};

export function SocialLinks({
  showLabels = false,
  className = "",
  iconClassName = "size-4",
}: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialLinks.map((social) => {
        const Icon = iconMap[social.label as keyof typeof iconMap];
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.label}: ${social.handle}`}
              className={
                showLabels
                  ? "inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
                  : "inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/60 text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground"
              }
            >
              <Icon className={iconClassName} />
              {showLabels ? <span>{social.label}</span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function AvailabilityBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-brand/25 bg-brand-soft px-3.5 py-1.5 text-[0.7rem] font-medium text-brand ${className}`}
    >
      <span className="status-dot" aria-hidden="true" />
      {siteConfig.availability}
    </span>
  );
}
