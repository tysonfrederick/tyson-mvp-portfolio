export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between md:px-12">
        <p className="text-zinc-500">© 2026 Tyson Frederick</p>
        <div className="flex gap-6">
          <a
            href="mailto:tyson.j.frederick@gmail.com"
            className="transition-colors hover:text-zinc-100"
          >
            tyson.j.frederick@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/tysonfrederick/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-100"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
