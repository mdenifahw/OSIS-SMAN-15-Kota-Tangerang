import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { HierarchyView } from "@/components/HierarchyView";
import { FooterSection } from "@/components/FooterSection";

export const metadata: Metadata = {
  title: "Struktur & Hierarki Jabatan | OSIS SMAN 15 Kota Tangerang",
  description:
    "Susunan resmi struktur hierarki kepemimpinan dari Kepala Sekolah, Wakasek Kesiswaan, Pembina OSIS, BPH, Koordinator, hingga 7 Seksi Bidang OSIS SMAN 15 Kota Tangerang.",
};

export default function HierarkiPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HierarchyView />
      </main>
      <FooterSection />
    </div>
  );
}
