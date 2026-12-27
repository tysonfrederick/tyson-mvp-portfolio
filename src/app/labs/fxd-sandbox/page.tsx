import type { Metadata } from "next";
import FxdSandbox from "@/components/labs/FxdSandbox";

export const metadata: Metadata = {
  title: "FXD Sandbox UI — Tyson Frederick",
  description:
    "Interactive Somatic UI shell for a multimodal RAG pipeline. Frontend prototype with simulated traces; Supabase/pgvector backend queued.",
};

export default function FxdSandboxPage() {
  return (
    <main className="min-h-screen bg-[#07090d] font-sans">
      <FxdSandbox />
    </main>
  );
}
