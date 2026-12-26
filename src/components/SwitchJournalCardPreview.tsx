export default function SwitchJournalCardPreview() {
  return (
    <div
      role="img"
      aria-label="SWITCH Issue 28 editorial preview featuring the essay A Human's Job"
      className="absolute inset-0 bg-zinc-950 p-4 md:p-6"
    >
      <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950 bg-[radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:16px_16px] p-4 md:p-6">
        <div className="flex items-start justify-between gap-4 text-[10px] uppercase tracking-widest text-zinc-500">
          <span>SWITCH // ISSUE 28</span>
          <span className="text-right">CADRE LAB · 2013</span>
        </div>

        <blockquote className="border-l-2 border-zinc-600 pl-4">
          <p className="text-xs text-zinc-400">
            Process: The Pixels of an Image — &quot;A Human&apos;s Job&quot;
          </p>
          <p className="mt-3 text-base font-medium leading-snug text-zinc-100 sm:text-lg">
            &quot;It is a human&apos;s job to be an artist. It is the
            artist&apos;s job to think about an idea, to think about the self, to
            think about consciousness.&quot;
          </p>
        </blockquote>

        <p className="text-[11px] text-zinc-500">
          WordPress CMS · 6 Departments · Peer-Reviewed Archive
        </p>
      </div>
    </div>
  );
}
