export type BlogCopy = {
  title: string;
  excerpt: string;
  category: string;
  sections: { heading: string; body: string }[];
};

export type BlogPost = { slug: string; date: string; image: string; minutes: number; id: BlogCopy; en: BlogCopy };

export const blogPosts: BlogPost[] = [
  {
    "slug": "alasan-website-penting-untuk-bisnis",
    "date": "2026-01-12",
    "image": "/images/blog/alasan-website-penting-untuk-bisnis.png",
    "minutes": 4,
    "id": {
      "title": "5 Alasan Website Penting untuk Bisnis di 2026",
      "excerpt": "Media sosial saja tidak cukup. Ini alasan kenapa website tetap jadi aset digital paling penting untuk bisnis Anda.",
      "category": "Bisnis",
      "sections": [
        {
          "heading": "Kredibilitas di mata calon pelanggan",
          "body": "Sebelum membeli, kebanyakan orang akan mencari nama bisnis Anda di Google. Website yang profesional memberi kesan bahwa bisnis Anda serius dan bisa dipercaya, jauh lebih meyakinkan dibanding sekadar akun media sosial."
        },
        {
          "heading": "Kendali penuh atas citra brand",
          "body": "Di media sosial, tampilan profil Anda dibatasi oleh template platform. Website memberi kebebasan penuh untuk membangun identitas visual dan pengalaman pengguna sesuai karakter bisnis Anda."
        },
        {
          "heading": "Ditemukan lewat pencarian, bukan cuma feed",
          "body": "Website yang dioptimasi SEO bisa terus mendatangkan calon pelanggan baru lewat pencarian Google, bahkan saat Anda tidak sedang aktif memposting di media sosial."
        }
      ]
    },
    "en": {
      "title": "5 Reasons Your Business Needs a Website in 2026",
      "excerpt": "Social media alone isn't enough. Here's why a website is still your most important digital asset.",
      "category": "Business",
      "sections": [
        {
          "heading": "Credibility with potential customers",
          "body": "Before buying, most people look your business up on Google. A professional website signals that you are serious and trustworthy, far more than a social account alone."
        },
        {
          "heading": "Full control of your brand",
          "body": "Social platforms limit your profile to their templates. A website lets you shape the visual identity and experience around your business."
        },
        {
          "heading": "Found through search, not just feeds",
          "body": "An SEO-optimised website can keep bringing in new customers from Google, even when you aren't posting."
        }
      ]
    }
  },
  {
    "slug": "cara-memilih-jasa-buat-website",
    "date": "2026-01-20",
    "image": "/images/blog/cara-memilih-jasa-buat-website.png",
    "minutes": 5,
    "id": {
      "title": "Cara Memilih Jasa buat Website yang Tepat",
      "excerpt": "Banyak pilihan jasa buat website di luar sana. Berikut hal-hal yang perlu dicek sebelum memutuskan.",
      "category": "Tips",
      "sections": [
        {
          "heading": "Cek portofolio, bukan cuma harga",
          "body": "Harga murah tidak selalu berarti hemat. Lihat dulu portofolio dan hasil kerja sebelumnya untuk memastikan kualitas desain dan pengembangan sesuai standar yang Anda butuhkan."
        },
        {
          "heading": "Pastikan ada dukungan setelah website selesai",
          "body": "Website yang baik butuh maintenance. Tanyakan apakah jasa yang Anda pilih menyediakan dukungan setelah website live, termasuk untuk update konten dan perbaikan bug."
        },
        {
          "heading": "Perhatikan proses komunikasi",
          "body": "Proyek website melibatkan banyak keputusan kecil. Pilih tim yang komunikatif dan mudah dihubungi, supaya proses pengerjaan berjalan lancar tanpa miskomunikasi."
        }
      ]
    },
    "en": {
      "title": "How to Choose the Right Web Design Service",
      "excerpt": "There are many options out there. Here is what to check before you decide.",
      "category": "Tips",
      "sections": [
        {
          "heading": "Check the portfolio, not only the price",
          "body": "Cheap isn't always economical. Review previous work to make sure the design and build quality meet your standard."
        },
        {
          "heading": "Ask about support after launch",
          "body": "A good website needs maintenance. Ask whether support, content updates and bug fixes are available once the site is live."
        },
        {
          "heading": "Look at how they communicate",
          "body": "A website project involves many small decisions. Choose a responsive team so the work runs without misunderstandings."
        }
      ]
    }
  },
  {
    "slug": "apa-itu-seo-on-page",
    "date": "2026-02-02",
    "image": "/images/blog/apa-itu-seo-on-page.png",
    "minutes": 6,
    "id": {
      "title": "Apa itu SEO On-Page dan Kenapa Website Anda Membutuhkannya",
      "excerpt": "SEO on-page adalah fondasi agar website Anda mudah ditemukan di Google. Ini penjelasan singkatnya.",
      "category": "SEO",
      "sections": [
        {
          "heading": "Definisi singkat SEO on-page",
          "body": "SEO on-page adalah praktik mengoptimasi elemen di dalam halaman website — seperti judul, struktur heading, dan kecepatan loading — agar lebih mudah dipahami mesin pencari dan pengunjung."
        },
        {
          "heading": "Elemen dasar yang perlu diperhatikan",
          "body": "Beberapa elemen penting meliputi judul halaman yang jelas, deskripsi meta yang menarik, struktur heading yang rapi, serta gambar dengan teks alternatif yang deskriptif."
        },
        {
          "heading": "Dampaknya bagi bisnis Anda",
          "body": "Website dengan SEO on-page yang baik lebih berpeluang muncul di halaman pertama pencarian, yang berarti lebih banyak calon pelanggan menemukan bisnis Anda secara organik tanpa biaya iklan."
        }
      ]
    },
    "en": {
      "title": "What Is On-Page SEO and Why Your Website Needs It",
      "excerpt": "On-page SEO is the foundation for being found on Google. Here is a short explanation.",
      "category": "SEO",
      "sections": [
        {
          "heading": "On-page SEO in brief",
          "body": "On-page SEO means optimising elements inside your pages, such as titles, heading structure and loading speed, so search engines and visitors understand them."
        },
        {
          "heading": "The basics to get right",
          "body": "Key elements include clear page titles, appealing meta descriptions, tidy heading structure and images with descriptive alternative text."
        },
        {
          "heading": "What it means for your business",
          "body": "Good on-page SEO improves your chance of appearing on the first page of results, bringing organic customers without ad spend."
        }
      ]
    }
  },
  {
    "slug": "landing-page-vs-company-profile",
    "date": "2026-02-15",
    "image": "/images/blog/landing-page-vs-company-profile.png",
    "minutes": 4,
    "id": {
      "title": "Landing Page vs Company Profile, Mana yang Anda Butuhkan?",
      "excerpt": "Dua jenis website ini punya tujuan berbeda. Kenali perbedaannya sebelum menentukan paket yang tepat.",
      "category": "Tips",
      "sections": [
        {
          "heading": "Landing page untuk satu tujuan spesifik",
          "body": "Landing page dirancang untuk satu tujuan konversi, misalnya mengumpulkan leads dari iklan atau mempromosikan satu produk. Strukturnya singkat dan fokus mengarahkan pengunjung ke satu tindakan."
        },
        {
          "heading": "Company profile untuk citra menyeluruh",
          "body": "Company profile lebih cocok untuk bisnis yang ingin menampilkan profil lengkap — visi misi, layanan, tim, hingga portofolio — sebagai representasi resmi perusahaan di dunia online."
        },
        {
          "heading": "Cara menentukan pilihan",
          "body": "Jika tujuan Anda adalah kampanye iklan dengan target konversi jelas, landing page lebih tepat. Jika Anda ingin membangun kepercayaan jangka panjang, company profile adalah pilihan yang lebih sesuai."
        }
      ]
    },
    "en": {
      "title": "Landing Page vs Company Website: Which Do You Need?",
      "excerpt": "The two serve different goals. Know the difference before choosing a package.",
      "category": "Tips",
      "sections": [
        {
          "heading": "A landing page has one goal",
          "body": "A landing page is built for a single conversion, such as collecting ad leads or promoting one product. It is short and focused on one action."
        },
        {
          "heading": "A company website tells the whole story",
          "body": "It suits businesses that want to present a full profile, including services, team and work, as their official presence online."
        },
        {
          "heading": "How to decide",
          "body": "For an ad campaign with a clear conversion target, choose a landing page. To build long-term trust, a company website fits better."
        }
      ]
    }
  },
  {
    "slug": "tips-website-toko-online-meningkatkan-penjualan",
    "date": "2026-03-01",
    "image": "/images/blog/tips-website-toko-online-meningkatkan-penjualan.png",
    "minutes": 5,
    "id": {
      "title": "Tips Membuat Website Toko Online yang Meningkatkan Penjualan",
      "excerpt": "Sekadar punya toko online belum cukup. Ini beberapa hal yang bisa mendorong konversi penjualan.",
      "category": "E-commerce",
      "sections": [
        {
          "heading": "Proses checkout yang singkat",
          "body": "Semakin banyak langkah yang harus dilalui pelanggan untuk checkout, semakin besar peluang mereka membatalkan pembelian. Sederhanakan proses checkout sebisa mungkin."
        },
        {
          "heading": "Foto produk yang meyakinkan",
          "body": "Karena pelanggan tidak bisa melihat produk secara langsung, foto berkualitas tinggi dari berbagai sudut sangat membantu meyakinkan mereka untuk membeli."
        },
        {
          "heading": "Metode pembayaran yang lengkap",
          "body": "Sediakan berbagai metode pembayaran lokal yang familiar bagi target pasar Anda, agar tidak ada pelanggan yang batal membeli hanya karena metode pembayaran favoritnya tidak tersedia."
        }
      ]
    },
    "en": {
      "title": "Building an Online Store That Sells",
      "excerpt": "Having a store isn't enough. These details can lift your conversion.",
      "category": "E-commerce",
      "sections": [
        {
          "heading": "Keep checkout short",
          "body": "The more steps customers face, the more likely they are to abandon the purchase. Simplify checkout as much as you can."
        },
        {
          "heading": "Convincing product photos",
          "body": "Shoppers can't handle the product, so sharp photos from several angles help them feel confident."
        },
        {
          "heading": "Complete payment options",
          "body": "Offer the local payment methods your market already uses, so nobody leaves because their preferred option is missing."
        }
      ]
    }
  },
  {
    "slug": "kenapa-maintenance-website-penting",
    "date": "2026-03-10",
    "image": "/images/blog/kenapa-maintenance-website-penting.png",
    "minutes": 3,
    "id": {
      "title": "Kenapa Maintenance Website Tidak Boleh Diabaikan",
      "excerpt": "Website yang sudah live bukan berarti selesai. Ini alasan kenapa maintenance rutin tetap penting.",
      "category": "Maintenance",
      "sections": [
        {
          "heading": "Keamanan yang terus berubah",
          "body": "Ancaman keamanan di internet terus berkembang. Update rutin pada sistem website membantu menutup celah keamanan sebelum dimanfaatkan pihak yang tidak bertanggung jawab."
        },
        {
          "heading": "Performa yang tetap optimal",
          "body": "Seiring bertambahnya konten dan trafik, website bisa melambat jika tidak dirawat. Maintenance rutin membantu menjaga kecepatan loading tetap optimal bagi pengunjung."
        },
        {
          "heading": "Konten yang selalu relevan",
          "body": "Informasi seperti harga, produk, atau jadwal perlu selalu diperbarui agar pengunjung tidak mendapat informasi yang sudah tidak berlaku, yang bisa merusak kepercayaan mereka pada bisnis Anda."
        }
      ]
    },
    "en": {
      "title": "Why You Shouldn't Skip Website Maintenance",
      "excerpt": "Launching a website isn't the finish line. Here's why regular care matters.",
      "category": "Maintenance",
      "sections": [
        {
          "heading": "Security keeps changing",
          "body": "Online threats keep evolving. Regular updates close security gaps before they can be exploited."
        },
        {
          "heading": "Performance stays sharp",
          "body": "As content and traffic grow, a neglected site slows down. Maintenance keeps it fast for visitors."
        },
        {
          "heading": "Content stays accurate",
          "body": "Prices, products and schedules need updating so visitors don't see outdated information that damages their trust."
        }
      ]
    }
  }
];
