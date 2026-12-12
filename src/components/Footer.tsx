import { ArrowUp } from "lucide-react";
import { profileData } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border-hairline bg-paper py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="text-sm font-semibold text-ink">{profileData.name}</p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {profileData.role} · {profileData.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-ink-muted">
          <a
            href={`mailto:${profileData.email}`}
            className="transition-colors hover:text-ink"
          >
            {profileData.email}
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-mono text-ink transition-colors hover:text-accent"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
