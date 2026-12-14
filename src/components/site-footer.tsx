import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/settings", label: "Settings" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 text-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <Link href="/" className="font-semibold tracking-tight">
              WorkBot
            </Link>
            <p className="text-muted-foreground">
              Enterprise workflows, handled.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex gap-6">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="text-muted-foreground">© 2026 WorkBot</p>
      </div>
    </footer>
  );
}
