import { Link } from "@tanstack/react-router";
import { Menu, PawPrint, X } from "lucide-react";
import { useState } from "react";
import logoAsset from "@/assets/pawmatch-logo.png.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/adopt", label: "Adopt a Pet" },
  { to: "/report", label: "Report a Stray" },
  { to: "/volunteer", label: "Volunteer" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30 bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-4 pb-3">
        <Link to="/" className="group flex items-center gap-2" onClick={() => setOpen(false)}>
          <img
            src={logoAsset.url}
            alt=""
            className="h-12 w-auto rounded-xl transition-transform group-hover:rotate-[-6deg]"
          />
          <span className="flex flex-col leading-none">
            <span className="font-brand text-3xl font-extrabold text-foreground">
              Paw<span className="text-primary">Match</span>
            </span>
            <span className="font-script text-lg text-foreground">
              Every paw deserves a match!
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-4 py-2 font-brand font-semibold text-foreground transition-colors hover:bg-secondary"
              activeProps={{ className: "bg-secondary" }}
              activeOptions={{ exact: true }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-foreground hover:bg-secondary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-8" /> : <Menu className="size-8" />}
        </button>
      </div>

      {open && (
        <nav
          className="absolute inset-x-0 top-full border-b border-border bg-background px-5 pb-5 shadow-card md:hidden"
          aria-label="Mobile"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 font-brand text-lg font-semibold text-foreground hover:bg-secondary"
              activeProps={{ className: "bg-secondary" }}
              activeOptions={{ exact: true }}
            >
              <PawPrint className="size-5 fill-foreground" aria-hidden />
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
