import Link from "next/link";

import { site } from "@/lib/site";
import { buttonClass } from "@chris/ui";

export function PublicHeader() {
  return (
    <header className="flex items-center gap-6 px-6 py-4">
      <Link href="/" className="text-sm font-medium">
        {site.name}
      </Link>
      <Link href="/login" className={`${buttonClass({ variant: "primary" })} ml-auto`}>
        Sign in
      </Link>
    </header>
  );
}
