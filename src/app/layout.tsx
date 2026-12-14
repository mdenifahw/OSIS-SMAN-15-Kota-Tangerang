import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "OSIS SMAN 15 Kota Tangerang | Portal Resmi",
    template: "%s | OSIS SMAN 15 Kota Tangerang",
  },
  description:
    "Website profil resmi OSIS SMA Negeri 15 Kota Tangerang. Informasi tata kelola organisasi, hierarki kepengurusan, program kerja unggulan, sambutan, dan wadah aspirasi siswa.",
  openGraph: {
    title: "OSIS SMAN 15 Kota Tangerang | Portal Resmi",
    description:
      "Wadah aspirasi, inovasi, dan kepemimpinan siswa SMA Negeri 15 Kota Tangerang.",
    type: "website",
    locale: "id_ID",
    siteName: "OSIS SMAN 15 Kota Tangerang",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
