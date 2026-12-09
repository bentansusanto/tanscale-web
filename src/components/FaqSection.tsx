import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "starter-skills",
    question: "Apa saja isi Paket Starter Rp 189 ribu dan apa fungsi Skills-nya?",
    answer:
      "Anda mendapatkan web template siap pakai (cepat dan SEO-friendly) plus paket Skills untuk membantu generate copywriting produk, struktur halaman penawaran, dan penyesuaian konten jauh lebih cepat. Cukup sekali bayar dan langsung bisa dipakai.",
  },
  {
    id: "business-ads",
    question: "Di Paket Business Rp 4,5 juta, maksud bonus test ads Rp 500 ribu selama 10 hari itu bagaimana?",
    answer:
      "Selain web app fullstack dengan fitur custom berbasis template yang sudah jadi, kami berikan bonus setup marketing ads sekaligus saldo Rp 500 ribu untuk test ads selama 10 hari. Tujuannya agar website Anda tidak cuma selesai dibuat, tapi langsung teruji traffic dan konversinya.",
  },
  {
    id: "scale-ai",
    question: "Fitur AI apa saja yang termasuk di Paket Scale mulai Rp 10 juta?",
    answer:
      "Paket Scale mencakup integrasi AI Chatbot untuk menjawab pertanyaan pembeli 24 jam, AI Analytics untuk membaca pola traffic dan konversi, serta AI Follow Up otomatis ke calon pembeli atau pelanggan lama agar repeat order meningkat—digabung dengan fitur custom fullstack dan marketing ads.",
  },
  {
    id: "seller-marketplace",
    question: "Saya sekarang baru jualan di marketplace, apakah cocok pakai Tanscale?",
    answer:
      "Justru itu fokus utama kami. Website sendiri membantu Anda punya etalase profesional, menyimpan database pelanggan, menghindari ketergantungan penuh pada algoritma marketplace, dan mempermudah repeat order lewat follow up.",
  },
  {
    id: "artikel-seo",
    question: "Apakah website-nya nanti mudah ditambah artikel untuk SEO?",
    answer:
      "Bisa. Website dibangun di atas Astro dengan struktur heading, meta tag, dan sitemap otomatis. Anda tinggal menambah file artikel baru sehingga peluang ditemukan lewat pencarian Google jauh lebih besar.",
  },
];

export function FaqSection() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="starter-skills"
      className="w-full rounded-2xl border border-white/10 bg-[#0b0b0c] px-6"
    >
      {faqs.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
