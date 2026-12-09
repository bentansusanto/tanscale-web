import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    id: "durasi",
    question: "Berapa lama pengerjaan satu website atau landing page?",
    answer:
      "Untuk landing page fokus konversi biasanya selesai dalam 5–7 hari kerja. Untuk website bisnis lengkap dengan halaman artikel dan integrasi tracking, rata-rata 10–14 hari kerja sejak materi awal disepakati.",
  },
  {
    id: "artikel-seo",
    question: "Apakah nanti saya bisa rutin menambah artikel sendiri untuk SEO?",
    answer:
      "Bisa. Karena kami menggunakan Astro dengan sistem Content Collections, setiap artikel otomatis punya struktur heading rapi, meta tag, sitemap XML, dan kecepatan muat tinggi. Anda cukup menulis dalam format Markdown atau lewat CMS ringan jika dibutuhkan.",
  },
  {
    id: "produk-digital",
    question: "Produk digital di Tanscale sistemnya sekali beli atau langganan?",
    answer:
      "Sekali bayar untuk akses selamanya, termasuk pembaruan minor pada versi tersebut. Setelah transaksi selesai, file dan dokumentasi pemakaian langsung bisa diunduh.",
  },
  {
    id: "belum-ada-materi",
    question: "Saya belum punya copywriting atau struktur halaman, apakah bisa dibantu?",
    answer:
      "Tentu. Di tahap awal kami selalu mulai dari sesi brief singkat untuk memetakan produk, target pembeli, dan keunggulan bisnis Anda. Dari situ kami bantu susun struktur halaman sekaligus draf copywriting-nya.",
  },
  {
    id: "pembayaran",
    question: "Bagaimana sistem pembayaran untuk jasa pembuatan web dan marketing?",
    answer:
      "Untuk proyek pembuatan website: DP 50% di awal pengerjaan, dan pelunasan 50% setelah versi staging Anda setujui sebelum tayang di domain utama. Untuk paket Growth Retainer dibayarkan di awal setiap bulan tanpa kontrak mengikat jangka panjang.",
  },
];

export function FaqSection() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="durasi"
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
