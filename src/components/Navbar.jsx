import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event) => { if (event.matches) setOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  const navigate = (event, href) => {
    setOpen(false);
    // The menu disappears after navigation; move keyboard focus to the destination.
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      const destination = document.querySelector(href);
      destination?.focus({ preventScroll: true });
    }
  };

  const links = [
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav aria-label="Main navigation" className="fixed top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <a
          href="#home"
          className="text-foreground font-bold text-lg sm:text-xl tracking-tight flex items-center gap-1"
        >
          <span className="text-accent">&lt;</span>
          Allen
          <span className="text-accent">/&gt;</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-foreground/70 transition hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((a) => !a)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-white/5 p-2 text-foreground/80 transition hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Icon icon={open ? "mdi:close" : "mdi:menu"}/>
        </button>
      </div>

        <div id="mobile-menu" hidden={!open} className="md:hidden border-t border-border bg-background/95 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 sm:px-8 lg:px-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(event) => navigate(event, l.href)}
                className="rounded-xl px-3 py-3 text-sm text-foreground/80 transition hover:bg-white/5 hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
    </nav>
  );
};

export default Navbar;
