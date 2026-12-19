import { Bot, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { ActionButton } from '@/components/landing/shared';

type Props = {
    onAskAI: () => void;
};

const faqs = [
    {
        question: 'Apa itu BizFlow?',
        answer: 'BizFlow adalah platform digital semua-in-satu yang dirancang untuk membantu Anda membangun, menjalankan, dan mengembangkan bisnis dari satu tempat. Di dalamnya sudah tersedia kasir, pencatatan produk dan stok, pembukuan keuangan, hingga laporan penjualan otomatis yang bisa dipantau kapan saja. Tidak berhenti di pencatatan, BizFlow juga dilengkapi AI Agent yang siap menjadi konsultan bisnis pribadi Anda — mulai dari membantu merencanakan ide usaha, menganalisis arus kas, membaca peluang pasar, sampai membuatkan foto produk, caption promosi, dan mengunggahnya ke media sosial secara otomatis. Semua fitur tersebut dirancang agar mudah dipakai, bahkan jika Anda belum memiliki pengalaman mengelola bisnis atau latar belakang teknis sekalipun. Tujuannya sederhana: Anda fokus pada pertumbuhan usaha, sementara urusan administrasi dan promosi dibantu oleh sistem.',
    },
    {
        question: 'Layanan BizFlow ditujukan untuk siapa?',
        answer: 'BizFlow ditujukan untuk dua kelompok utama. Pertama, para pemula yang baru ingin memulai usaha dan belum memiliki bisnis yang berjalan — Anda bisa memakai BizFlow sejak tahap riset ide, simulasi modal, perhitungan titik impas, hingga menyusun rencana bisnis yang realistis bersama AI Agent. Kedua, pelaku UMKM yang sudah berjalan tetapi masih mengelola penjualan, stok, dan keuangan secara manual atau terpisah-pisah, sehingga ingin lebih rapi, efisien, dan siap naik skala. Selain itu, BizFlow juga cocok untuk pemilik usaha jasa, toko kuliner, warung, hingga bisnis rumahan yang ingin memanfaatkan teknologi modern tanpa perlu menyewa tim IT atau konsultan mahal. Prinsipnya, BizFlow dirancang untuk siapa pun yang ingin usahanya lebih terarah, terukur, dan tumbuh secara berkelanjutan.',
    },
    {
        question:
            'Apa saja fitur di BizFlow? Harus bisa bisnis dulu untuk memakainya?',
        answer: 'BizFlow menyatukan dua pilar besar dalam satu platform. Pilar pertama adalah manajemen bisnis: penjualan & kasir yang terhubung langsung dengan stok, katalog produk, pencatatan pemasukan dan pengeluaran, serta laporan otomatis yang bisa diunduh kapan saja. Pilar kedua adalah AI Agent dan konten: AI Chat 24/7 sebagai konsultan bisnis, rekomendasi jenis usaha yang cocok beserta skor kelayakannya, analisis keuangan dan arus kas, analisis penjualan dan peluang pasar, pembuatan foto produk serta video pendek berbasis AI, ide dan caption promosi otomatis, hingga auto-post ke empat kanal sekaligus yaitu Instagram, TikTok, YouTube, dan Facebook. Mengenai pertanyaan apakah harus sudah bisa berbisnis terlebih dahulu — tidak perlu. BizFlow justru banyak dipakai oleh pemula yang baru mulai, karena AI Agent akan mengajukan pertanyaan-pertanyaan sederhana terkait modal, minat, dan target pasar Anda, lalu memberikan panduan langkah demi langkah dari nol hingga bisnis siap dijalankan. Anda cukup belajar sambil jalan, dan setiap keputusan penting selalu disertai penjelasan yang mudah dipahami.',
    },
    {
        question: 'Berapa biaya paket di BizFlow?',
        answer: 'BizFlow menyediakan tiga pilihan paket yang bisa disesuaikan dengan skala usaha Anda. Paket Starter Rintis dibandrol Rp 99.000 per bulan dan cocok untuk pemula yang baru menyiapkan usaha pertama, sudah mencakup manajemen produk dan stok, kasir, laporan harian, ringkasan keuangan dasar, serta auto-post ke dua kanal media sosial. Paket UMKM Pro seharga Rp 249.000 per bulan ditujukan untuk usaha yang sudah berjalan dan ramai, dengan tambahan AI Chat konsultan tanpa batas, analisis keuangan dan pasar, rekomendasi bisnis cocok, foto dan video produk AI, serta auto-post ke empat kanal. Lalu paket Business Scale seharga Rp 499.000 per bulan untuk tim yang siap berkembang lebih jauh, dilengkapi akses beberapa akun, laporan lintas periode, prioritas antrean riset AI, dan dukungan berdedikasi. Perlu diketahui bahwa harga bulanan yang tertera adalah total biaya paket selama 12 bulan yang dibagi rata per bulan, dan pembayaran dilakukan penuh di awal dengan harga promo. Setelah masa aktif berakhir, perpanjangan mengikuti harga normal, dan Anda bisa membatalkan atau menaikkan paket kapan saja tanpa biaya tersembunyi.',
    },
    {
        question: 'Masih butuh info? Tanya BizFlow Agent.',
        answer: 'Jika masih ada yang ingin ditanyakan — misalnya bingung memilih paket yang paling pas dengan kondisi usaha Anda, ingin simulasi menghitung modal dan potensi keuntungan, atau sekadar penasaran bagaimana AI Agent bekerja untuk bisnis Anda — jangan ragu untuk langsung bertanya kepada BizFlow Agent. Cukup tekan tombol di bawah ini dan Anda akan diarahkan ke pratinjau interaktif AI Agent, tempat Anda bisa mencoba bertanya layaknya berbicara dengan konsultan bisnis pribadi. Anda juga bisa langsung membuat akun untuk menikmati masa coba dan menjelajahi seluruh fitur sesuai kecepatan Anda sendiri. Tim dukungan BizFlow siap membantu melalui email bila Anda membutuhkan penjelasan tambahan seputar pembayaran, tagihan, atau penggunaan platform.',
    },
];

export default function FaqSection({ onAskAI }: Props) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="scroll-mt-24 bg-[#FFFFFF] py-16 sm:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <div className="lg:col-span-5">
                   
                    <h2 className="mt-4 font-sans text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#111115] sm:text-4xl">
                        Tanya Jawab (FAQ) Platform BizFlow
                    </h2>
                    
                </div>

                <div className="lg:col-span-7">
                    <ul className="border-t border-[#E4E4E7]">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <li
                                    key={faq.question}
                                    className="border-b border-[#E4E4E7]"
                                >
                                    <button
                                        id={`faq-question-${index}`}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-answer-${index}`}
                                        onClick={() =>
                                            setOpenIndex(isOpen ? null : index)
                                        }
                                        className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left transition-colors duration-300 hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                                    >
                                        <span className="font-sans text-base leading-[1.5] font-medium text-[#111115] transition-colors duration-300 sm:text-lg">
                                            {faq.question}
                                        </span>
                                        <span
                                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out ${isOpen ? 'rotate-180 border-[#4F46E5] bg-[#4F46E5] text-white' : 'border-[#E4E4E7] bg-white text-[#4F46E5]'}`}
                                        >
                                            {isOpen ? (
                                                <Minus className="h-3.5 w-3.5" />
                                            ) : (
                                                <Plus className="h-3.5 w-3.5" />
                                            )}
                                        </span>
                                    </button>

                                    <div
                                        id={`faq-answer-${index}`}
                                        role="region"
                                        aria-labelledby={`faq-question-${index}`}
                                        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="pb-6 font-sans text-sm leading-[1.75] font-normal text-[#52525B] sm:text-base">
                                                {faq.answer}
                                                {index === faqs.length - 1 && (
                                                    <div>
                                                        <ActionButton
                                                            className="mt-5"
                                                            onClick={onAskAI}
                                                        >
                                                            <Bot className="h-4 w-4" />
                                                            Tanya BizFlow Agent
                                                        </ActionButton>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}
