const links = [
  { href: "https://github.com/Nstrange18", label: "GitHub" },
  { href: "https://www.linkedin.com/in/nwuba-allen-96941230b/", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p className="text-sm text-muted">© {new Date().getFullYear()} Allen Nwuba</p>
        <div className="flex flex-wrap items-center gap-6 text-sm text-foreground/65">
          {links.map(({ href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-foreground">{label}</a>)}
          <a href="#home" className="inline-flex min-h-11 items-center hover:text-foreground">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
