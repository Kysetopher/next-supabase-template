import Link from "next/link";
import { Icon, type IconName } from "@chris/ui";

/** Slim icon-only nav for the protected app. Add a link here for each new page under `(protected)/`. */
const LINKS: { href: string; icon: IconName; label: string }[] = [
  { href: "/dashboard", icon: "layout-dashboard", label: "Dashboard" },
  { href: "/account", icon: "user", label: "Account" },
];

export function Sidebar() {
  return (
    <nav className="flex w-12 shrink-0 flex-col items-center gap-2 py-4">
      {LINKS.map(({ href, icon, label }) => (
        <Link
          key={href}
          href={href}
          aria-label={label}
          className="relative inline-flex h-9 w-9 items-center justify-center text-muted-foreground/70 transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Icon name={icon} className="size-5" />
        </Link>
      ))}
    </nav>
  );
}
