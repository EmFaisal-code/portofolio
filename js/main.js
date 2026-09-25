/**
 * Main Interactive Logic for Personal Portfolio
 * Crafted with Senior Standards & Authentic Junior Developer Identity
 */

// ==========================================
// 1. Multi-Language Dictionary (ID & EN)
// ==========================================
const translations = {
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_skills: "Keahlian",
    nav_projects: "Proyek",
    nav_experience: "Pengalaman",
    nav_contact: "Kontak",
    nav_resume: "Unduh CV",
    
    hero_badge: "Junior Software Developer • Fresh Graduate",
    hero_greeting: "Faisal, Software Developer.",
    hero_bio: "Lulusan baru Ilmu Komputer yang berfokus pada pengembangan web & backend berbasis PHP (Laravel & CodeIgniter), aplikasi Android native (Java & Room DB), serta otomasi tools After Effects bertenaga AI.",
    hero_btn_projects: "Lihat Karya Proyek",
    hero_btn_contact: "Hubungi Saya",
    hero_meta_grad: "Fresh Graduate Ilmu Komputer",
    hero_meta_stack: "PHP & Android Native",
    hero_meta_loc: "Pasar Minggu, Jakarta Selatan",

    term_level: "Junior Software Developer (Fresh Graduate)",
    term_focus: "PHP (Laravel & CI4), Android Native, Creative AI Tooling",
    term_status: "> status: lulus sidang • siap berkontribusi di industri",
    
    about_tag: "Tentang & Perjalanan Belajar",
    about_title: "Menempa Fondasi Rekayasa Perangkat Lunak",
    about_desc: "Perjalanan perkuliahan dari awal mengenal pemrograman hingga mampu merancang solusi perangkat lunak nyata dan berdaya guna.",
    bento_bio_title: "Pengembangan & Filosofi Belajar",
    bento_bio_p: "Saya adalah lulusan baru Ilmu Komputer yang telah menyelesaikan sidang sarjana dan bersiap untuk wisuda. Saya berfokus mendalami software development praktis di level Junior Developer dengan fondasi yang kuat pada ekosistem PHP (Laravel & CodeIgniter), aplikasi Android native (Java & Room DB), dan otomasi tools kreatif After Effects bertenaga AI.",
    bento_core_title: "Prinsip & Nilai Kerja",
    bento_status_title: "Ketersediaan Karir",
    bento_status_p: "Siap berkontribusi secara profesional untuk posisi Junior Developer, Web/Backend Engineer (PHP), Android Developer, atau proyek lepas (freelance).",
    bento_status_val: "> Terbuka untuk Posisi Junior & Entry-Level",
    bento_value_1: "Kejujuran Teknis & Disiplin Kode",
    bento_value_2: "Antusiasme Tinggi Belajar Hal Baru",
    bento_value_3: "Kode Bersih & Terstruktur",
    bento_stack_title: "Fondasi Pengembangan & Tooling",
    bento_stack_desc: "Menerapkan alur pengembangan yang rapi dan terorganisir menggunakan Git & GitHub untuk version control, arsitektur MVC yang modular pada PHP, serta Postman untuk pengujian REST API.",
    
    skills_tag: "Matriks Kompetensi",
    skills_title: "Keahlian & Teknologi",
    skills_desc: "Teknologi yang saya kuasai dan implementasikan secara langsung dalam pembangunan proyek nyata.",
    skill_1_desc: "Pengembangan aplikasi web berbasis PHP dengan arsitektur MVC (Laravel & CodeIgniter 4), perancangan REST API, autentikasi session/token, dan styling antarmuka modern yang responsif.",
    skill_2_desc: "Pengembangan ekstensi profesional Adobe After Effects (CEP) dengan ExtendScript & JavaScript, otomasi motion graphics, dan integrasi model AI Python (TransNetV2 scene detection & YOLOv8).",
    skill_3_desc: "Pengembangan aplikasi Android native menggunakan Java dan Android SDK, integrasi database lokal Room (SQLite) untuk persistensi data offline, dan antarmuka Material Design 3.",
    skill_4_desc: "Perancangan skema basis data relasional MySQL, optimasi query, version control Git/GitHub untuk kolaborasi tim, dan pengujian API menggunakan Postman.",
    
    projects_tag: "Karya Nyata",
    projects_title: "Karya & Studi Kasus",
    projects_desc: "Kumpulan proyek nyata yang telah saya kembangkan, mulai dari portal web kedutaan, tool otomasi motion graphics, hingga aplikasi native mobile.",
    filter_all: "Semua",
    filter_web: "Web Systems",
    filter_mobile: "Mobile (Android)",
    filter_ui: "Desktop & AI Tools",
    btn_view_details: "Lihat Detail",
    btn_detail_overlay: "Detail",
    btn_live_demo: "Kunjungi Web",
    btn_source_code: "Source Code",
    
    exp_tag: "Pengalaman & Perjalanan",
    exp_title: "Pengalaman & Rekam Jejak",
    exp_desc: "Rekam jejak praktis sebagai Junior Developer dalam merancang, membangun, dan merilis berbagai solusi perangkat lunak nyata.",
    exp_role: "Junior Software Developer",
    exp_company: "Fresh Graduate Ilmu Komputer • Web & Android Developer",
    exp_badge: "Lulus Sidang (Wisuda 2025/2026)",
    exp_desc_body: "Lulusan baru Ilmu Komputer yang berfokus pada pembangunan solusi perangkat lunak nyata. Menerapkan ilmu rekayasa pemrograman ke dalam berbagai proyek aplikasi web, mobile native, hingga tools AI:",
    exp_item_1: "<strong>Platform Web Kedutaan Malaysia</strong>: Mengembangkan portal resmi <em>Education Malaysia</em> untuk direktori universitas, informasi beasiswa internasional (MIS & MTCP), dan agenda kegiatan bilateral.",
    exp_item_2: "<strong>Ekstensi After Effects (Schwi)</strong>: Merancang tool otomasi motion graphics bertenaga AI (TransNetV2 & YOLOv8) dan merilisnya secara mandiri ke platform Payhip.",
    exp_item_3: "<strong>Aplikasi Android Native (Calculiverse)</strong>: Membangun aplikasi Android multi-fitur all-in-one dengan persistensi data lokal Room Database dan antarmuka Material 3.",
    exp_item_4: "<strong>Sistem Web PHP & MySQL</strong>: Mengembangkan aplikasi web produksi berbasis Laravel (<em>CinemahTe</em>) dan CodeIgniter 4 (<em>SehatBersama</em>) dengan arsitektur MVC dan basis data relasional.",
    
    contact_tag: "Direct Channel",
    contact_title: "Mari Berdiskusi & Terhubung",
    contact_desc: "Tertarik berkolaborasi untuk posisi Junior Developer, proyek pembuatan web/aplikasi, atau sekadar berdiskusi teknis? Kirimkan pesan melalui saluran di bawah.",
    contact_box_title: "Saluran Komunikasi Langsung",
    contact_box_sub: "Silakan hubungi saya melalui saluran di bawah untuk peluang karir, proyek freelance, atau diskusi teknis.",
    contact_email_title: "Email",
    contact_wa_title: "WhatsApp",
    contact_loc_title: "Lokasi Domisili",
    contact_loc_val: "Pasar Minggu, Jakarta Selatan, Indonesia",
    contact_socials_title: "Profil & Portofolio Online",
    contact_btn_copy: "Salin",
    contact_btn_copied: "Tersalin!",
    contact_form_title: "Kirim Pesan Langsung",
    contact_form_sub: "Tinggalkan pesan Anda di sini dan saya akan membalasnya secepat mungkin.",
    form_name: "Nama Lengkap",
    form_email: "Alamat Email",
    form_subject: "Subjek Diskusi",
    form_message: "Pesan Anda",
    form_submit: "Kirim Pesan",
    form_name_ph: "Nama Anda",
    form_email_ph: "email@domain.com",
    form_subject_ph: "Peluang Karir / Diskusi Proyek",
    form_message_ph: "Jelaskan pesan atau kebutuhan Anda di sini...",
    form_sending: "Mengirim...",
    form_error_fill: "Mohon lengkapi formulir!",
    
    footer_bio: "Junior Software Developer & Fresh Graduate Ilmu Komputer berfokus pada ekosistem web PHP, aplikasi Android native, dan otomasi tools After Effects bertenaga AI.",
    footer_location_tag: "Pasar Minggu, Jakarta Selatan • Built with Clean Code & High Performance",
    footer_rights: "© 2026 Faisal. Hak cipta dilindungi.",
    
    toast_copied: "Email berhasil disalin ke clipboard.",
    toast_sent: "Pesan Anda berhasil dikirim. Terima kasih.",
    modal_zoom_btn: "Perbesar",
    modal_features_title: "Fitur & Implementasi:",
    modal_tech_title: "Teknologi yang Digunakan:"
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Competencies",
    nav_projects: "Projects",
    nav_experience: "Experience",
    nav_contact: "Contact",
    nav_resume: "Download CV",
    
    hero_badge: "Junior Software Developer • Fresh Graduate",
    hero_greeting: "Faisal, Software Developer.",
    hero_bio: "Computer Science fresh graduate specializing in PHP backend ecosystems (Laravel & CodeIgniter), Android native with Room DB, and AI-powered After Effects creative tooling.",
    hero_btn_projects: "Explore Projects",
    hero_btn_contact: "Get In Touch",
    hero_meta_grad: "CS Fresh Graduate",
    hero_meta_stack: "PHP & Android Native",
    hero_meta_loc: "Pasar Minggu, South Jakarta",

    term_level: "Junior Software Developer (Fresh Graduate)",
    term_focus: "PHP (Laravel & CI4), Android Native, Creative AI Tooling",
    term_status: "> status: thesis defended • ready for engineering impact",
    
    about_tag: "About & Learning Path",
    about_title: "Building Solid Software Engineering Foundations",
    about_desc: "An undergraduate journey from writing initial code to architecting reliable, production-ready software.",
    bento_bio_title: "Journey & Engineering Philosophy",
    bento_bio_p: "I am a Computer Science fresh graduate having successfully defended my undergraduate thesis and awaiting commencement next year. I dedicate my software craft to practical Junior Developer competencies with solid fundamentals in PHP (Laravel & CodeIgniter), native Android (Java & Room DB), and AI-augmented After Effects tooling.",
    bento_core_title: "Core Values & Principles",
    bento_status_title: "Career Availability",
    bento_status_p: "Available and excited to contribute professionally to Junior Developer roles, PHP Backend/Web roles, Android Native positions, or freelance work.",
    bento_status_val: "> Open for Junior & Entry-Level Roles",
    bento_value_1: "Technical Honesty & Code Discipline",
    bento_value_2: "High Curiosity & Fast Learning",
    bento_value_3: "Clean & Structured Architecture",
    bento_stack_title: "Development Foundations & Tooling",
    bento_stack_desc: "Applying disciplined development workflows using Git & GitHub for version control, modular MVC patterns in PHP, and Postman for REST API verification.",
    
    skills_tag: "Technical Matrix",
    skills_title: "Skills & Core Technologies",
    skills_desc: "Technologies and tools I have actively mastered and applied across real-world production projects.",
    skill_1_desc: "PHP web application development utilizing MVC architecture (Laravel & CodeIgniter 4), REST API design, session/token authentication, and responsive UI styling.",
    skill_2_desc: "Professional Adobe After Effects extension development (CEP) via ExtendScript & JavaScript, motion automation, and Python AI model integration (TransNetV2 & YOLOv8).",
    skill_3_desc: "Native Android application development with Java & Android SDK, local Room Database (SQLite) for offline data persistence, and Material Design 3 interfaces.",
    skill_4_desc: "Relational MySQL schema design, query optimization, Git/GitHub version control for team collaboration, and Postman API contract testing.",
    
    projects_tag: "Selected Works",
    projects_title: "Projects & Real Case Studies",
    projects_desc: "A collection of authentic projects I have engineered, ranging from government portals to AI motion utilities and native Android apps.",
    filter_all: "All",
    filter_web: "Web Systems",
    filter_mobile: "Mobile (Android)",
    filter_ui: "Desktop & AI Tools",
    btn_view_details: "View Details",
    btn_detail_overlay: "Details",
    btn_live_demo: "Live Site",
    btn_source_code: "Source Code",
    
    exp_tag: "Experience & Journey",
    exp_title: "Experience & Track Record",
    exp_desc: "Practical track record as a Junior Developer architecting, building, and shipping functional software solutions.",
    exp_role: "Junior Software Developer",
    exp_company: "Computer Science Fresh Graduate • Web & Android Developer",
    exp_badge: "Thesis Defended (Graduating 2025/2026)",
    exp_desc_body: "Computer Science fresh graduate focused on delivering production-grade software solutions. Actively applied software engineering practices across web systems, native Android applications, and AI creative tools:",
    exp_item_1: "<strong>Education Malaysia Web Platform</strong>: Developed the official portal for university directories, international scholarship information (MIS & MTCP), and bilateral agenda under Embassy of Malaysia.",
    exp_item_2: "<strong>After Effects AI Utility (Schwi)</strong>: Engineered an AI-augmented motion graphics automation tool (TransNetV2 & YOLOv8) and independently released it on Payhip.",
    exp_item_3: "<strong>Android Native App (Calculiverse)</strong>: Built an all-in-one Android utility application featuring local Room Database persistence and Material 3 design.",
    exp_item_4: "<strong>PHP & MySQL Web Platforms</strong>: Developed production-ready web systems using Laravel (<em>CinemahTe</em>) and CodeIgniter 4 (<em>SehatBersama</em>) implementing MVC architecture and relational databases.",
    
    contact_tag: "Direct Channel",
    contact_title: "Let's Connect & Discuss",
    contact_desc: "Interested in hiring for a Junior Developer role, collaborating on a web/mobile project, or discussing tech? Feel free to reach out anytime.",
    contact_box_title: "Direct Communication Channels",
    contact_box_sub: "Feel free to reach out for career opportunities, freelance projects, or technical collaboration.",
    contact_email_title: "Email",
    contact_wa_title: "WhatsApp",
    contact_loc_title: "Location",
    contact_loc_val: "Pasar Minggu, South Jakarta, Indonesia",
    contact_socials_title: "Online Profiles & Code Repositories",
    contact_btn_copy: "Copy",
    contact_btn_copied: "Copied!",
    contact_form_title: "Send a Direct Message",
    contact_form_sub: "Leave your message below and I will get back to you promptly.",
    form_name: "Full Name",
    form_email: "Email Address",
    form_subject: "Subject / Project Scope",
    form_message: "Your Message",
    form_submit: "Send Message",
    form_name_ph: "Your Name",
    form_email_ph: "email@domain.com",
    form_subject_ph: "Career Opportunity / Project Scope",
    form_message_ph: "Describe your message or inquiry here...",
    form_sending: "Sending...",
    form_error_fill: "Please complete all form fields!",
    
    footer_bio: "Junior Software Developer & CS Fresh Graduate focused on PHP web ecosystems, native Android development, and AI-powered After Effects creative tooling.",
    footer_location_tag: "Pasar Minggu, South Jakarta • Built with Clean Code & High Performance",
    footer_rights: "© 2026 Faisal. All rights reserved.",
    
    toast_copied: "Email copied to clipboard.",
    toast_sent: "Your message has been sent successfully. Thank you.",
    modal_zoom_btn: "View Fullscreen",
    modal_features_title: "Key Features & Implementation:",
    modal_tech_title: "Technologies Used:"
  }
};

let currentLang = 'id';
let currentModalProjectId = null;
let currentModalScreenshots = [];
let currentScreenshotIndex = 0;

// ==========================================
// 2. Project Data Store for Modals (Real Projects)
// ==========================================
const projectsData = [
  {
    id: "proj-schwi",
    title: {
      id: "Schwi: Keyframe Utility & AI Motion Studio",
      en: "Schwi: Keyframe Utility & AI Motion Studio"
    },
    category: "ui",
    categoryLabel: "After Effects Extension & AI Tool",
    image: "assets/Schwi 1.png",
    screenshots: [
      "assets/Schwi 1.png",
      "assets/Schwi 2.png",
      "assets/Schwi 3.png",
      "assets/Schwi 4.png",
      "assets/Schwi 5.png",
      "assets/Schwi 6.png",
      "assets/Schwi 7.png",
      "assets/Schwi 8.png",
      "assets/Schwi 9.png"
    ],
    tags: ["After Effects Extension", "CEP / UXP", "JavaScript", "TransNetV2 AI", "YOLOv8 + YuNet", "Motion Design", "Payhip Product"],
    desc: {
      id: "Ekstensi profesional untuk Adobe After Effects yang mempercepat alur kerja motion graphics, otomasi comp & keyframe transform, serta Character & Scene Studio bertenaga AI. Telah dipublikasikan secara mandiri di platform Payhip.",
      en: "Professional extension for Adobe After Effects engineered to accelerate motion graphics workflows, comp & keyframe automation, and AI-powered Character & Scene detection. Released independently on Payhip."
    },
    features: {
      id: [
        "Tools & Transform: Manajemen Comp/Precomp, Keyframe & Transform (Parent to Null, Reverse Keyframes, Snap to Grid, Mirror Layer, Sequence Layer)",
        "Character & Scene Studio: Deteksi scene otomatis dengan TransNetV2 AI (98% Recall) dan AI Character Recognition (YOLOv8 + YuNet)",
        "Automated Time Remap & Marker Tagging: Split scene instan dan sinkronisasi tempo animasi otomatis",
        "Color Palette & Hue Engine: Pengaturan tema warna dan palet preset terintegrasi langsung di dalam After Effects",
        "Effect Shortcuts: Pintasan otomatis satu klik untuk Twixtor Pro, Motion Tile, dan perbaikan layer references",
        "Distribusi Komersial: Tersedia untuk diunduh / dibeli melalui etalase Payhip"
      ],
      en: [
        "Core Tools: Comp & Precomp management, Transform utilities (Parent to Null, Reverse Keyframes, Snap Grid, Sequence Layers)",
        "AI Character & Scene Studio: Automated scene cut detection via TransNetV2 AI and character recognition with YOLOv8 + YuNet",
        "Automated Time Remap & Tag Markers: Instant scene split, tempo synchronization, and automated timeline keyframing",
        "Color Palette & Hue Engine: Integrated color themes and preset palette manager inside After Effects",
        "Effect Shortcuts: Instant one-click presets for Twixtor Pro, Motion Tile, and layer reference repair",
        "Commercial Release: Available for download and purchase via Payhip storefront"
      ]
    },
    demoUrl: "https://payhip.com/b/jtWeK",
    githubUrl: ""
  },
  {
    id: "proj-educationmalaysia",
    title: {
      id: "Education Malaysia: Portal Resmi Kedutaan Besar Malaysia",
      en: "Education Malaysia: Official Embassy of Malaysia Education Portal"
    },
    category: "web",
    categoryLabel: "Government & Education Portal",
    image: "assets/screencapture-educationmalaysia-id-2026-09-05-17_26_04.png",
    screenshots: [
      "assets/screencapture-educationmalaysia-id-2026-09-05-17_26_04.png",
      "assets/screencapture-educationmalaysia-id-study-in-my-2026-09-05-17_26_50.png",
      "assets/screencapture-educationmalaysia-id-events-2026-09-05-17_26_29.png"
    ],
    tags: ["Government & Embassy", "Web Platform", "Laravel / PHP", "MySQL", "TailwindCSS", "Live Production"],
    desc: {
      id: "Platform web portal resmi Education Malaysia Indonesia di bawah naungan Kedutaan Besar Malaysia Jakarta. Menyediakan informasi komprehensif terkait studi di Malaysia, direktori universitas, beasiswa internasional (MIS & MTCP), agenda kegiatan strategis, serta layanan bagi pelajar internasional.",
      en: "Official diplomatic web portal for Education Malaysia Indonesia under the Embassy of Malaysia in Jakarta. Provides comprehensive information on studying in Malaysia, university directories, international scholarships (MIS & MTCP), bilateral event agendas, and international student services."
    },
    features: {
      id: [
        "Portal resmi berstandar diplomatik internasional di bawah naungan Kedutaan Besar Malaysia di Jakarta",
        "Direktori komprehensif universitas negeri & kampus cabang universitas luar negeri di Malaysia beserta profil dan peringkatnya",
        "Pusat informasi beasiswa internasional terkemuka (Malaysia International Scholarship & MTCP) dan alur permohonan visa pelajar",
        "Sistem publikasi berita terkini, agenda program strategis, publikasi resmi, dan registrasi kegiatan bilateral",
        "Integrasi data statistik pelajar, testimoni mahasiswa Indonesia di Malaysia, FAQ interaktif, serta peta lokasi kedutaan"
      ],
      en: [
        "Official diplomatic web portal under the Embassy of Malaysia in Jakarta for international higher education services",
        "Comprehensive directory of Malaysian public universities and foreign branch campuses with international rankings",
        "Centralized scholarship information center (MIS & MTCP) and step-by-step student visa procedures",
        "Dynamic news publishing, strategic program agenda, official publications, and bilateral event registration",
        "Interactive student telemetry statistics, student testimonials, FAQs, and embassy location mapping"
      ]
    },
    demoUrl: "https://educationmalaysia.id/",
    githubUrl: ""
  },
  {
    id: "proj-calculiverse",
    title: {
      id: "Calculiverse: Multi-Calculator & Converter Android App",
      en: "Calculiverse: Multi-Calculator & Converter Android App"
    },
    category: "mobile",
    categoryLabel: "Android Native App",
    image: "assets/aljabar.png",
    screenshots: [
      "assets/aljabar.png",
      "assets/geometri.jpg",
      "assets/pengonversi satuan.jpg",
      "assets/kesehatan.jpg"
    ],
    tags: ["Android SDK", "Java", "Room DB", "SQLite", "Material 3", "Android Studio"],
    desc: {
      id: "Aplikasi Android multi-fungsi serba ada (all-in-one) untuk perhitungan matematika, geometri 2D/3D, aljabar, kebugaran BMI, konversi finansial, dan satuan dengan database Room lokal untuk menyimpan rumus favorit.",
      en: "All-in-one Android native application featuring comprehensive math formulas, 2D/3D geometry solvers, algebra, BMI health index, financial interest, unit converters, and persistent Room DB favorites bookmarking."
    },
    features: {
      id: [
        "Kalkulator Geometri Lengkap: Bangun datar (bujur sangkar, lingkaran, segitiga, dsb) & bangun ruang (kubus, prisma, bola, tabung)",
        "Modul Aljabar, Pecahan, Perbandingan, Rasio, Rata-rata, & Percepatan Fisika",
        "Kalkulator Kesehatan & Kebugaran: Indeks Massa Tubuh (BMI/IMT) & Persentase Lemak Tubuh",
        "Alat Finansial & Konversi: Perhitungan Bunga, Harga Satuan, Suhu, Panjang, Interval Waktu & Usia",
        "Room Database (SQLite) untuk menyimpan kalkulasi & rumus favorit pengguna secara persisten",
        "Universal Form Choice BottomSheet dengan antarmuka Material Design yang bersih dan intuitif"
      ],
      en: [
        "Comprehensive Geometry Solvers: 2D shapes (square, circle, triangle, etc.) & 3D solids (cube, prism, sphere, cylinder)",
        "Advanced Math Modules: Algebra, fractions, ratios, comparisons, averages, and physics acceleration",
        "Health & Wellness Suite: Body Mass Index (BMI/IMT) & Body Fat Percentage calculation",
        "Financial & Utility Tools: Loan/savings interest, unit pricing, temperature, length, time interval & age calculator",
        "Persistent Room Database (SQLite) integration for saving favorite formulas and calculation history",
        "Interactive Universal BottomSheet modal for smooth Material Design navigation"
      ]
    },
    demoUrl: "",
    githubUrl: "https://github.com/EmFaisal-code/Calculiverse"
  },
  {
    id: "proj-cinemahte",
    title: {
      id: "CinemahTe: Platform Katalog & Profil Video Production House",
      en: "CinemahTe: Video Production House Showcase Platform"
    },
    category: "web",
    categoryLabel: "Corporate Web Platform",
    image: "assets/CinemahTe - Home.png",
    screenshots: [
      "assets/CinemahTe - Home.png",
      "assets/CinemahTe - Portofolio.png",
      "assets/CinemahTe - Katalog Produk.png",
      "assets/CinemahTe - Admin Dashboard.png",
      "assets/CinemahTe - Admin Chat.png",
      "assets/CinemahTe - Admin Portofolio.png"
    ],
    tags: ["Laravel / PHP", "MySQL", "TailwindCSS", "Admin Dashboard", "Live Chat Module"],
    desc: {
      id: "Platform website video production house modern dengan etalase portofolio karya sinematik, katalog layanan & paket video, dashboard admin interaktif, dan sistem live chat pesan klien.",
      en: "Modern video production house web platform featuring cinematic project portfolios, service pricing tiers, full administrative dashboard, and real-time client chat messaging."
    },
    features: {
      id: [
        "Etalase showcase karya video sinematik dengan visual responsif dan filter kategori",
        "Katalog paket layanan produksi video lengkap dengan deskripsi dan harga",
        "Dashboard admin terpadu untuk mengelola konten portofolio dan katalog produk",
        "Modul live chat admin untuk komunikasi langsung dengan calon klien",
        "Status: Proses finalisasi persiapan deployment (link live akan segera tersedia)"
      ],
      en: [
        "Cinematic video showcase feed with responsive visual presentation and category tagging",
        "Production service catalogue with comprehensive package descriptions",
        "Administrative backend dashboard for managing media portfolios and product tiers",
        "Integrated administrative live chat module for immediate client communication",
        "Status: Deployment finalization in progress (live link will be provided upon deployment)"
      ]
    },
    demoUrl: "",
    githubUrl: ""
  },
  {
    id: "proj-sehatbersama",
    title: {
      id: "SehatBersama: Sistem Layanan Informasi Kesehatan Terpadu",
      en: "SehatBersama: Integrated Healthcare Information System"
    },
    category: "web",
    categoryLabel: "Healthcare Web System",
    image: "assets/Sehat Bersama - dashboard.png",
    screenshots: [
      "assets/Sehat Bersama - dashboard.png",
      "assets/Sehat Bersama - login.png",
      "assets/Sehat Bersama - comment.png"
    ],
    tags: ["CodeIgniter 4", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    desc: {
      id: "Sistem informasi berbasis web untuk portal artikel kesehatan terpadu, sistem login & autentikasi, diskusi interaktif komentar, dan layanan informasi medis terstruktur.",
      en: "Web-based healthcare portal system designed for public medical articles, user authentication, interactive comments/discussion, and clinic health information."
    },
    features: {
      id: [
        "Halaman beranda & portal artikel kesehatan interaktif dengan filter kategori dinamis",
        "Sistem login & autentikasi pengguna yang aman",
        "Sistem komentar interaktif dan moderasi artikel kesehatan",
        "Panel manajemen data artikel dan integrasi basis data MySQL terstruktur"
      ],
      en: [
        "Interactive healthcare homepage & health article catalog with dynamic category filters",
        "Secure user registration and authentication flow",
        "Threaded comments & community discussion system on health topics",
        "Administrative dashboard for healthcare articles and structured MySQL database operations"
      ]
    },
    demoUrl: "",
    githubUrl: "https://github.com/EmFaisal-code"
  },
  {
    id: "proj-pixora",
    title: {
      id: "Pixora: TikTok Automation & Video Shifter",
      en: "Pixora: TikTok Automation & Video Shifter"
    },
    category: "ui",
    categoryLabel: "Creator Tool & Automation Utility",
    image: "assets/Screenshot 2026-09-05 191633.png",
    screenshots: [
      "assets/Screenshot 2026-09-05 191633.png",
      "assets/Screenshot 2026-09-05 191643.png",
      "assets/Screenshot 2026-09-05 191717.png",
      "assets/Screenshot 2026-09-05 191753.png"
    ],
    tags: ["Browser Extension", "JavaScript", "FFmpeg WASM", "Video Codec (H.264)", "TikTok Automation", "GitHub Release"],
    desc: {
      id: "Tool utilitas otomasi kreator TikTok berbasis ekstensi web dan client-side WebAssembly (FFmpeg WASM). Dilengkapi fitur Mode V5 Anti-Fingerprint Shifter (modifikasi mikro-piksel & audio noise untuk memutus AI matching), kompresi video langsung di browser (CRF 20 libx264), pengunduh video & audio HD tanpa watermark, serta sidebar widget analitik akun real-time.",
      en: "A creator automation utility and browser extension powered by client-side WebAssembly (FFmpeg WASM). Features Mode V5 Anti-Fingerprint Shifter (micro-pixel and audio noise shifts to prevent duplicate algorithmic detection), in-browser H.264 video compression, watermark-free HD video & audio extraction, and live account engagement analytics."
    },
    features: {
      id: [
        "Mode V5 Anti-Fingerprint Shifter: Modifikasi mikro-piksel visual & noise audio inaudible untuk memotong deteksi duplikasi konten otomatis tanpa penurunan kualitas.",
        "Client-Side Video Compressor: Kompresi video lokal langsung di browser dengan FFmpeg WASM (H.264/CRF20) tanpa perlu upload ke server eksternal.",
        "TikTok Downloader HD & Audio: Unduh video tanpa watermark kualitas tinggi (MP4) dan ekstraksi audio orisinil (MP3 320kbps).",
        "Live Analytics & Engagement Widget: Integrasi sidebar langsung pada antarmuka TikTok untuk melacak engagement rate, trending sound, dan rekomendasi waktu upload optimal."
      ],
      en: [
        "Mode V5 Anti-Fingerprint Shifter: Sub-perceptual micro-pixel & audio noise shifting to decouple algorithmic fingerprinting while preserving high visual quality.",
        "Client-Side Video Compressor: Local in-browser video compression via FFmpeg WebAssembly (libx264 CRF20) ensuring total privacy and fast processing.",
        "Watermark-Free HD Downloader: Clean MP4 video downloads and high-bitrate MP3 audio extraction with one click.",
        "Live Feed Analytics & Growth Widget: Direct browser extension overlay tracking live account engagement, trending sounds, and peak upload scheduling."
      ]
    },
    demoUrl: "",
    githubUrl: "https://github.com/EmFaisal-code/Pixora-Release"
  }
];

// ==========================================
// 3. Typing Effect Engine
// ==========================================
const typedTexts = {
  id: [
    "Junior Software Developer",
    "PHP & Web Developer (Laravel / CI4)",
    "Android Native Developer (Java)",
    "Creative Tooling & Extension Engineer"
  ],
  en: [
    "Junior Software Developer",
    "PHP & Web Developer (Laravel / CI4)",
    "Android Native Developer (Java)",
    "Creative Tooling & Extension Engineer"
  ]
};

let textIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typeSpeed = 90;
let typingTimeout = null;

function typeEffect() {
  const typedElem = document.getElementById("typed-role");
  if (!typedElem) return;

  const currentStrings = typedTexts[currentLang] || typedTexts.en;
  const fullText = currentStrings[textIdx % currentStrings.length];

  if (isDeleting) {
    typedElem.textContent = fullText.substring(0, charIdx - 1);
    charIdx--;
    typeSpeed = 45;
  } else {
    typedElem.textContent = fullText.substring(0, charIdx + 1);
    charIdx++;
    typeSpeed = 90;
  }

  if (!isDeleting && charIdx === fullText.length) {
    isDeleting = true;
    typeSpeed = 1800; // Pause at word completion
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    textIdx++;
    typeSpeed = 350; // Pause before typing next word
  }

  typingTimeout = setTimeout(typeEffect, typeSpeed);
}

// ==========================================
// 4. Language Switcher Logic
// ==========================================
function updateLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  try {
    localStorage.setItem('portfolio_lang', lang);
  } catch (e) {}

  // 1. Text elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[lang][key];
      } else if (translations[lang][key].includes("<")) {
        el.innerHTML = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });

  // 2. Input/Textarea placeholders with data-i18n-placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // 3. Dynamic project cards translation on the grid
  document.querySelectorAll(".project-card").forEach(card => {
    const projId = card.getAttribute("data-card-id") || card.querySelector("[data-project-id]")?.getAttribute("data-project-id");
    if (!projId) return;
    const proj = projectsData.find(p => p.id === projId);
    if (!proj) return;

    const titleEl = card.querySelector(".project-title");
    const descEl = card.querySelector(".project-desc");
    if (titleEl && proj.title[lang]) titleEl.textContent = proj.title[lang];
    if (descEl && proj.desc[lang]) descEl.textContent = proj.desc[lang];
  });

  // 4. Live update for open modal if currently displayed
  const modalOverlay = document.getElementById("project-modal");
  if (modalOverlay && modalOverlay.classList.contains("active") && currentModalProjectId) {
    const openProj = projectsData.find(p => p.id === currentModalProjectId);
    if (openProj) {
      const modalTitle = document.getElementById("modal-project-title");
      const modalDesc = document.getElementById("modal-project-desc");
      const modalFeatures = document.getElementById("modal-project-features");
      const modalDemoBtn = document.getElementById("modal-demo-btn");
      const modalGithubBtn = document.getElementById("modal-github-btn");

      if (modalTitle) modalTitle.textContent = openProj.title[lang];
      if (modalDesc) modalDesc.textContent = openProj.desc[lang];
      if (modalFeatures && openProj.features[lang]) {
        modalFeatures.innerHTML = openProj.features[lang]
          .map(feat => `<li><i class="fa-solid fa-check"></i><span>${feat}</span></li>`)
          .join("");
      }
      if (modalDemoBtn && openProj.id === "proj-schwi") {
        modalDemoBtn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> <span>${lang === 'id' ? 'Dapatkan di Payhip' : 'Get on Payhip'}</span>`;
      }
      if (modalGithubBtn) {
        const githubLabel = openProj.id === "proj-pixora" ? "GitHub Release" : translations[lang].btn_source_code;
        modalGithubBtn.innerHTML = `<i class="fa-brands fa-github"></i> <span>${githubLabel}</span>`;
      }
    }
  }

  // Update active state in switcher buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  // Reset typed role text
  if (typingTimeout) clearTimeout(typingTimeout);
  charIdx = 0;
  isDeleting = false;
  typeEffect();
}

// ==========================================
// 5. Project Modal Logic & Interactive Screenshot Viewer
// ==========================================
function setModalScreenshot(index) {
  if (!currentModalScreenshots || currentModalScreenshots.length === 0) return;
  
  // Normalize index
  if (index < 0) index = currentModalScreenshots.length - 1;
  if (index >= currentModalScreenshots.length) index = 0;
  currentScreenshotIndex = index;

  const modalBannerImg = document.getElementById("modal-project-img");
  const modalGallery = document.getElementById("modal-project-gallery");
  const counterElem = document.getElementById("modal-img-counter");
  const newSrc = currentModalScreenshots[currentScreenshotIndex];

  if (modalBannerImg) {
    modalBannerImg.style.opacity = "0.4";
    setTimeout(() => {
      modalBannerImg.src = newSrc;
      modalBannerImg.style.opacity = "1";
    }, 100);
  }

  if (counterElem) {
    counterElem.textContent = `${currentScreenshotIndex + 1} / ${currentModalScreenshots.length}`;
  }

  // Update active thumbnail
  if (modalGallery) {
    const thumbs = modalGallery.querySelectorAll(".modal-gallery-thumb");
    thumbs.forEach((t, idx) => {
      t.classList.toggle("active", idx === currentScreenshotIndex);
      if (idx === currentScreenshotIndex) {
        t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }
}

function openProjectModal(projectId) {
  currentModalProjectId = projectId;
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-project-category");
  const modalTitle = document.getElementById("modal-project-title");
  const modalDesc = document.getElementById("modal-project-desc");
  const modalTags = document.getElementById("modal-project-tags");
  const modalFeatures = document.getElementById("modal-project-features");
  const modalDemoBtn = document.getElementById("modal-demo-btn");
  const modalGithubBtn = document.getElementById("modal-github-btn");
  const prevBtn = document.getElementById("modal-prev-btn");
  const nextBtn = document.getElementById("modal-next-btn");
  const counterElem = document.getElementById("modal-img-counter");
  const modalGallery = document.getElementById("modal-project-gallery");

  // Setup Screenshots List
  currentModalScreenshots = project.screenshots && project.screenshots.length > 0 
    ? project.screenshots 
    : [project.image];
  currentScreenshotIndex = 0;

  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title[currentLang];
  modalDesc.textContent = project.desc[currentLang];

  // Set First Screenshot
  setModalScreenshot(0);

  // Render Screenshot Gallery Thumbnails & Nav controls
  if (currentModalScreenshots.length > 1) {
    if (prevBtn) prevBtn.style.display = "flex";
    if (nextBtn) nextBtn.style.display = "flex";
    if (counterElem) {
      counterElem.style.display = "inline-block";
      counterElem.textContent = `1 / ${currentModalScreenshots.length}`;
    }

    if (modalGallery) {
      modalGallery.style.display = "flex";
      modalGallery.innerHTML = currentModalScreenshots
        .map((shot, idx) => `
          <div class="modal-gallery-thumb ${idx === 0 ? 'active' : ''}" data-index="${idx}">
            <img src="${shot}" alt="${project.title[currentLang]} Screenshot ${idx + 1}" loading="lazy">
          </div>
        `)
        .join("");

      // Add thumbnail click event
      modalGallery.querySelectorAll(".modal-gallery-thumb").forEach(thumb => {
        thumb.addEventListener("click", () => {
          const idx = parseInt(thumb.getAttribute("data-index"), 10);
          setModalScreenshot(idx);
        });
      });
    }
  } else {
    if (prevBtn) prevBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    if (counterElem) counterElem.style.display = "none";
    if (modalGallery) {
      modalGallery.style.display = "none";
      modalGallery.innerHTML = "";
    }
  }

  // Render Tags
  modalTags.innerHTML = project.tags
    .map(tag => `<span class="tech-tag">${tag}</span>`)
    .join("");

  // Render Features with subtle clean check icons
  modalFeatures.innerHTML = project.features[currentLang]
    .map(feat => `<li><i class="fa-solid fa-check"></i><span>${feat}</span></li>`)
    .join("");

  // Action Buttons: Payhip / Live Site / Github
  if (project.id === "proj-schwi" && project.demoUrl) {
    modalDemoBtn.href = project.demoUrl;
    modalDemoBtn.style.display = "inline-flex";
    modalDemoBtn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> <span>${currentLang === 'id' ? 'Dapatkan di Payhip' : 'Get on Payhip'}</span>`;
  } else if (project.demoUrl && project.demoUrl.startsWith("http")) {
    modalDemoBtn.href = project.demoUrl;
    modalDemoBtn.style.display = "inline-flex";
    modalDemoBtn.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square"></i> <span>${translations[currentLang].btn_live_demo}</span>`;
  } else {
    modalDemoBtn.style.display = "none";
  }

  // Github Button
  if (project.githubUrl && project.githubUrl.includes("github.com")) {
    modalGithubBtn.href = project.githubUrl;
    modalGithubBtn.style.display = "inline-flex";
    const githubLabel = project.id === "proj-pixora" ? "GitHub Release" : translations[currentLang].btn_source_code;
    modalGithubBtn.innerHTML = `<i class="fa-brands fa-github"></i> <span>${githubLabel}</span>`;
  } else {
    modalGithubBtn.style.display = "none";
  }

  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  currentModalProjectId = null;
  const modalOverlay = document.getElementById("project-modal");
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
}

// Lightbox Functions
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  if (!lightbox || !lightboxImg) return;

  lightboxImg.src = src;
  lightbox.classList.add("active");
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox-modal");
  if (lightbox) {
    lightbox.classList.remove("active");
  }
}

// ==========================================
// 6. Toast Notification Helper
// ==========================================
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid fa-check" style="color: var(--text-primary); margin-right: 8px;"></i> <span>${message}</span>`;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(16px)";
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}

// ==========================================
// 7. Event Listeners & Initialization
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Start typing effect
  typeEffect();

  // Language switch buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      updateLanguage(lang);
    });
  });

  // Mobile navigation menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });

    // Close menu when clicking nav link
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      });
    });
  }

  // Navbar scroll background solidifier
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }
  }, { passive: true });

  // Project Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        if (filterValue === "all" || cardCategory === filterValue) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 10);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.98)";
          setTimeout(() => {
            card.style.display = "none";
          }, 200);
        }
      });
    });
  });

  // Project Detail Trigger (Card and Modal)
  document.querySelectorAll("[data-project-id]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const projId = el.getAttribute("data-project-id");
      openProjectModal(projId);
    });
  });

  // Modal Banner Controls (Prev, Next, Zoom Lightbox)
  const prevBtn = document.getElementById("modal-prev-btn");
  const nextBtn = document.getElementById("modal-next-btn");
  const zoomBtn = document.getElementById("modal-zoom-btn");
  const bannerImg = document.getElementById("modal-project-img");

  prevBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setModalScreenshot(currentScreenshotIndex - 1);
  });

  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setModalScreenshot(currentScreenshotIndex + 1);
  });

  bannerImg?.addEventListener("click", () => {
    if (currentModalScreenshots[currentScreenshotIndex]) {
      openLightbox(currentModalScreenshots[currentScreenshotIndex]);
    }
  });

  zoomBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (currentModalScreenshots[currentScreenshotIndex]) {
      openLightbox(currentModalScreenshots[currentScreenshotIndex]);
    }
  });

  // Lightbox Close listeners
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxCloseBtn = document.getElementById("lightbox-close-btn");

  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Modal Close buttons
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOverlay = document.getElementById("project-modal");

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalOverlay?.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeProjectModal();
  });

  // Keyboard navigation for screenshots and closing
  document.addEventListener("keydown", (e) => {
    if (lightboxModal?.classList.contains("active")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }

    if (modalOverlay?.classList.contains("active")) {
      if (e.key === "Escape") {
        closeProjectModal();
      } else if (e.key === "ArrowLeft") {
        setModalScreenshot(currentScreenshotIndex - 1);
      } else if (e.key === "ArrowRight") {
        setModalScreenshot(currentScreenshotIndex + 1);
      }
    }
  });

  // Copy Email to Clipboard
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = copyEmailBtn.getAttribute("data-email") || "emfaisal.work@gmail.com";
      navigator.clipboard.writeText(email).then(() => {
        showToast(translations[currentLang].toast_copied);
        copyEmailBtn.innerHTML = `<i class="fa-solid fa-check"></i> ${translations[currentLang].contact_btn_copied}`;
        setTimeout(() => {
          copyEmailBtn.innerHTML = `<i class="fa-regular fa-copy"></i> ${translations[currentLang].contact_btn_copy}`;
        }, 2200);
      });
    });
  }

  // Contact Form Submission Handler
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("form-name")?.value;
      const email = document.getElementById("form-email")?.value;
      const message = document.getElementById("form-message")?.value;

      if (!name || !email || !message) {
        showToast(translations[currentLang].form_error_fill, "error");
        return;
      }

      // Simulate sending with clean button feedback
      const submitBtn = contactForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> ${translations[currentLang].form_sending}`;
      submitBtn.disabled = true;

      setTimeout(() => {
        showToast(translations[currentLang].toast_sent);
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 900);
    });
  }

  // Scroll Reveal Observer for subtle fade-in
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  // Initialize Language from localStorage if present
  try {
    const savedLang = localStorage.getItem('portfolio_lang');
    if (savedLang && (savedLang === 'id' || savedLang === 'en')) {
      updateLanguage(savedLang);
    }
  } catch (e) {}
});
