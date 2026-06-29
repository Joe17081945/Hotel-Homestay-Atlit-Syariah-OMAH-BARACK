/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, Facility, Review, FAQItem, AddOnService } from './types';

export const OMAH_BARACK_CONTACT = {
  name: "Hotel / Homestay Atlit Syariah OMAH BARACK",
  shortName: "OMAH BARACK",
  whatsapp: "081322436475",
  whatsappFormatted: "6281322436475",
  mapsUrl: "https://maps.app.goo.gl/1kvAmDJhCneJbQvi7",
  address: "Kecamatan Sleman, Kabupaten Sleman, Daerah Istimewa Yogyakarta",
  tagline: "Akomodasi Atlet & Keluarga Syariah Premium di Yogyakarta",
  description: "OMAH BARACK adalah homestay syariah premium pertama yang dirancang khusus untuk kenyamanan prima para atlet, pelatih, komunitas olahraga, serta keluarga tercinta. Menyatukan ketenangan spiritual syariah dengan fasilitas pemulihan fisik terbaik untuk performa olahraga juara.",
};

export const ROOMS: Room[] = [
  {
    id: "deluxe-single",
    name: "Deluxe Athlete Single",
    description: "Kamar modern dan tenang dengan ranjang single premium, ideal untuk atlet perorangan, pelatih, atau wasit yang membutuhkan istirahat maksimal sebelum pertandingan.",
    price: 250000,
    capacity: 1,
    size: 18,
    bed: "1 Single Bed King Koil®",
    features: [
      "AC Sejuk & Hening",
      "Smart TV dengan Netflix",
      "High Speed WiFi (Upto 100 Mbps)",
      "Meja Kerja Ergonomis",
      "Sajadah Tebal & Al-Qur'an",
      "Penunjuk Arah Kiblat Presisi",
      "Air Mineral Botol Kaca (Re-use)",
      "Amenities Mandi Ramah Lingkungan",
      "Kamar Mandi Dalam & Hot Shower"
    ],
    isAthleticSpecial: true,
    athleticFeatures: [
      "Deep-Tissue Foam Roller disediakan",
      "Resistance Band Set untuk pemanasan",
      "Protein Shaker Bottle & Mixer Cup",
      "Rak Gantung Jersey Olahraga Ekstra"
    ],
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "premium-twin",
    name: "Premium Athlete Twin",
    description: "Kamar luas dengan dua tempat tidur single terpisah kelas premium, sangat cocok untuk rekan setim atlet, sparring partner, atau saudara dalam perjalanan olahraga.",
    price: 350000,
    capacity: 2,
    size: 24,
    bed: "2 Single Beds King Koil®",
    features: [
      "AC PK Besar",
      "Smart TV 32\" dengan Youtube Premium",
      "Koneksi WiFi Stabil di Seluruh Kamar",
      "Sajadah & Mukena / Sarung",
      "Al-Qur'an & Jadwal Shalat Digital",
      "Lemari Pakaian Besar",
      "Aparatus Mandi Lengkap & Handuk Lembut",
      "Kamar Mandi Dalam dengan Shower Air Panas",
      "Teh, Kopi Herbal, & Teko Listrik"
    ],
    isAthleticSpecial: true,
    athleticFeatures: [
      "2 Set Foam Roller & Yoga Mat",
      "Gantungan Pengering Jersey Basah di Balkon",
      "Keranjang Pakaian Jersey Kotor Khusus",
      "Akses prioritas Mesin Cuci & Dapur Diet"
    ],
    imageUrl: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "championship-suite",
    name: "Championship Family Suite",
    description: "Unit kamar termewah dengan ranjang King size yang megah ditambah area santai yang lapang. Sempurna bagi atlet senior, official tim, atau keluarga besar yang mendampingi.",
    price: 550000,
    capacity: 4,
    size: 36,
    bed: "1 King Bed + 1 Sofa Bed Nyaman",
    features: [
      "Sistem AC Ganda",
      "Smart TV 43\" (Home Theater Ready)",
      "Balkon Teras Pribadi Menghadap Gunung",
      "Kitchenette (Dapur Kecil) & Kulkas Mini",
      "Sajadah Mewah Keluarga & Al-Qur'an Besar",
      "Perlengkapan Mandi Organik Premium",
      "Hair Dryer & Setrika Uap (By Request)",
      "Sofa Bed Ekstra yang Sangat Empuk",
      "Kamar Mandi Mewah, Bathtub & Air Panas"
    ],
    isAthleticSpecial: true,
    athleticFeatures: [
      "Massage Foam Roller & Lacrosse Ball Recovery",
      "Nutribullet® Blender untuk Smoothie & Juice",
      "Rak Penyimpanan Sepeda Balap Aman di Dalam Kamar",
      "Akses gratis 1x Layanan Ice Bath Terapi Otot"
    ],
    imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80"
  }
];

export const FACILITIES: Facility[] = [
  {
    id: "syariah-mushola",
    name: "Lingkungan 100% Syariah",
    description: "Setiap kamar dilengkapi penunjuk arah kiblat, sajadah, Al-Qur'an, dan air wudhu yang mengalir jernih. Bebas rokok, alkohol, dan wajib menunjukkan bukti nikah/keluarga demi ketenangan batin.",
    iconName: "Compass",
    category: "syariah"
  },
  {
    id: "atlit-recovery",
    name: "Fasilitas Recovery & Terapi Es",
    description: "Kami menyediakan persewaan kolam berendam es (Ice Bath) terapeutik untuk atlet guna mengurangi peradangan otot, serta area stretching lengkap dengan foam rollers dan resistance bands.",
    iconName: "Award",
    category: "athletic"
  },
  {
    id: "gen-laundry",
    name: "Cuci Jersey Olahraga Kilat",
    description: "Layanan pencucian baju olahraga express kurang dari 12 jam. Jersey tanding dicuci dengan deterjen antibakteri khusus untuk menjaga keawetan serat kain dry-fit Anda.",
    iconName: "Flame",
    category: "general"
  },
  {
    id: "atlit-kitchen",
    name: "Dapur Diet Sehat & Protein",
    description: "Dapur bersama premium yang higienis. Dilengkapi blender berdaya tinggi untuk smoothies protein, microwave, kompor modern, dan bumbu-bumbu sehat untuk menjaga kalori harian.",
    iconName: "Utensils",
    category: "athletic"
  },
  {
    id: "gen-wifi",
    name: "WiFi 100 Mbps Anti-Lag",
    description: "Koneksi internet serat optik berkecepatan ultra tinggi di seluruh sudut homestay. Sangat lancar untuk mengunduh video rekaman latihan, live-streaming, hingga rapat tim teknis.",
    iconName: "Wifi",
    category: "general"
  },
  {
    id: "syariah-hospitality",
    name: "Keamanan 24 Jam & Akses GOR",
    description: "Sistem keamanan modern terpantau CCTV. Terletak sangat strategis di pusat kota Sleman, dekat dengan Stadion Maguwoharjo, GOR bulutangkis, kolam renang, dan pusat fisioterapi.",
    iconName: "ShieldCheck",
    category: "general"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    author: "Bagus Adi P.",
    role: "Atlet Sepeda Nasional (Pelatda)",
    rating: 5,
    text: "Sangat bersyukur bisa menemukan Omah Barack. Kamarnya sangat bersahabat untuk pesepeda, sepeda balap mahal saya bisa disimpan aman di kamar tipe Suite. Fasilitas dapur sehatnya top, bisa bikin protein shake sendiri tiap subuh sebelum gowes.",
    date: "12 Juni 2026",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "review-2",
    author: "Siti Rahmawati",
    role: "Keluarga Atlet Bulutangkis Sleman",
    rating: 5,
    text: "Menginap di sini bersama anak yang sedang mengikuti kejuaraan provinsi di GOR Pangukan. Suasananya sangat islami, bersih sekali, dan menenangkan. Anak saya bisa tidur nyenyak tanpa terganggu kebisingan. Benar-benar homestay syariah teladan.",
    date: "28 Mei 2026",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "review-3",
    author: "Coach Ridwan",
    role: "Pelatih Tim Atletik Jawa Barat",
    rating: 5,
    text: "Sebagai pelatih, saya sangat peduli pada fase recovery atlet. Layanan Ice Bath berendam es kristal di halaman belakang Omah Barack sangat menolong anak-anak memulihkan otot paha setelah sprint 100 meter. Highly recommended untuk semua tim olahraga!",
    date: "5 Mei 2026",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Apakah pasangan non-keluarga boleh menginap dalam satu kamar?",
    answer: "Demi menjaga komitmen syariah, kami TIDAK mengizinkan pasangan non-mahram berada di satu kamar. Saat check-in, tamu berpasangan wajib menunjukkan kartu identitas sah dengan alamat yang sama, buku nikah resmi, atau dokumen keluarga pendukung.",
    category: "syariah"
  },
  {
    id: "faq-2",
    question: "Bagaimana cara menyewa fasilitas Ice Bath (Berendam Es) setelah latihan?",
    answer: "Fasilitas Ice Bath dapat dipesan langsung di website ini melalui opsi 'Layanan Tambahan' pada kalkulator pemesanan, atau melalui pesan chat WhatsApp admin kami minimal 3 jam sebelum digunakan agar kami dapat menyiapkan es kristal segar.",
    category: "atlit"
  },
  {
    id: "faq-3",
    question: "Apakah lokasi dekat dengan fasilitas olahraga penting di Sleman/Yogyakarta?",
    answer: "Sangat dekat! Omah Barack berlokasi strategis di Sleman, hanya berjarak 5-10 menit dari Stadion Tridadi, Stadion Maguwoharjo, GOR Pangukan, lapangan tenis outdoor, kolam renang prestasi, dan berbagai gym center terbaik.",
    category: "atlit"
  },
  {
    id: "faq-4",
    question: "Bagaimana sistem pembayaran dan deposit booking?",
    answer: "Setelah menyusun pesanan di kalkulator website, Anda akan diarahkan ke WhatsApp Admin. Kami mengonfirmasi ketersediaan kamar, lalu Anda dapat melakukan transfer DP (down payment) sebesar minimal 30% ke rekening resmi Omah Barack untuk mengunci tanggal.",
    category: "reservasi"
  },
  {
    id: "faq-5",
    question: "Apakah diperbolehkan membawa hewan peliharaan atau merokok di homestay?",
    answer: "Demi kebersihan, kenyamanan pernapasan para atlet, serta kebersihan syariah, kami melarang keras merokok di seluruh area dalam gedung, serta melarang membawa hewan peliharaan (pets) apa pun.",
    category: "umum"
  }
];

export const ADD_ONS: AddOnService[] = [
  {
    id: "addon-icebath",
    name: "Ice Bath Recovery Therapy (Terapi Es)",
    description: "Penyediaan kolam rendam portabel berisi es kristal kristal penuh untuk mendinginkan otot pasca-latihan (sangat penting untuk mencegah cedera atlet).",
    price: 60000,
    unit: "per_item"
  },
  {
    id: "addon-breakfast",
    name: "Catering Sarapan Tinggi Protein",
    description: "Menu bersih sehat terbuat dari dada ayam panggang/telur rebus, pisang ambon, roti gandum, madu, dan susu kedelai atau susu protein pilihan.",
    price: 35000,
    unit: "per_orang"
  },
  {
    id: "addon-laundry",
    name: "Sports Jersey Laundry Express",
    description: "Layanan cuci-kering jersey olahraga super cepat (kurang dari 12 jam) menggunakan sabun formula khusus antibakteri sehingga jersey segar dan wangi tanpa merusak bahan.",
    price: 25000,
    unit: "per_malam"
  }
];
