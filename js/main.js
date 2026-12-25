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
    
    hero_badge: "Junior Software Developer • Lulusan Ilmu Komputer",
    hero_line_1: "Muhamad Faisal",
    hero_line_2: "Software Developer<span class=\"accent-dot\">.</span>",
    hero_focus_line: "Web PHP (Laravel & CI4) • Aplikasi Desktop (Rust & Tauri v2) • Ekstensi Adobe CEP & Chrome • Android Java",
    hero_greeting: "Faisal, Software Developer.",
    hero_bio: "Lulusan Ilmu Komputer STTI NIIT I-Tech yang membangun aplikasi web PHP (Laravel & CodeIgniter 4), aplikasi desktop dan ekstensi kreatif berbasis Rust, serta aplikasi Android dengan Java.",
    hero_btn_projects: "Lihat Proyek",
    hero_btn_contact: "Hubungi Saya",
    hero_cv_pill: "CV ATS",
    hero_meta_grad: "Lulusan Ilmu Komputer, STTI NIIT I-Tech",
    hero_meta_stack: "PHP, Rust & Android",
    hero_meta_loc: "Pasar Minggu, Jakarta Selatan",
    showcase_inspect: "Buka Detail Proyek",
    tab_schwi_sub: "After Effects & AI Lokal",
    tab_kurv_sub: "Rust Curve Editor",
    tab_motiq_sub: "AI Video 300 FPS & 4K Cutter",
    tab_sd_sub: "Rust Tauri Media Engine",
    tab_em_sub: "Portal Web Kedutaan",
    spec_edu_label: "PENDIDIKAN",
    spec_edu_title: "STTI NIIT I-Tech",
    spec_edu_desc: "Sarjana Ilmu Komputer (S1), sudah lulus.",

    term_level: "Junior Software Developer (Fresh Graduate)",
    term_focus: "Web PHP (Laravel/CI4), Aplikasi Desktop (Rust/Tauri), Android",
    term_status: "> status: lulusan ilmu komputer • terbuka untuk kerja & freelance",
    
    about_tag: "Tentang Saya",
    about_title: "Latar Belakang & Cara Kerja",
    about_desc: "Sedikit cerita tentang apa yang saya pelajari di kampus dan jenis aplikasi yang biasa saya kerjakan.",
    bento_bio_title: "Latar Belakang",
    bento_bio_p: "Saya lulusan Ilmu Komputer dari STTI NIIT I-Tech. Selain mengerjakan sistem web berbasis PHP dan aplikasi Android, saya juga banyak membuat aplikasi desktop dan ekstensi Adobe After Effects dengan Rust karena tertarik mempermudah pekerjaan editing dan pengolahan video.",
    bento_core_title: "Kebiasaan Kerja",
    bento_status_title: "Ketersediaan",
    bento_status_p: "Terbuka untuk posisi Junior Developer, Web/Backend Developer (PHP), Software Developer, maupun pekerjaan freelance pembuatan web atau aplikasi desktop.",
    bento_status_val: "> Terbuka untuk Junior & Entry-Level",
    bento_value_1: "Fokus pada aplikasi yang ringan, cepat, dan hemat RAM",
    bento_value_2: "Rilis siap pakai (installer 1-klik & auto-update GitHub)",
    bento_value_3: "Struktur kode rapi dengan MVC dan version control Git",
    bento_stack_title: "Alur Pengembangan",
    bento_stack_desc: "Saya terbiasa bekerja dengan Git dan GitHub untuk pengelolaan versi dan rilis otomatis (GitHub Actions), memakai pola MVC pada proyek PHP, menguji endpoint API lewat Postman, serta mengemas aplikasi desktop menjadi installer Windows siap pakai.",
    
    skills_tag: "Keahlian",
    skills_title: "Teknologi yang Dipakai",
    skills_desc: "Bahasa pemrograman, framework, dan tool yang rutin saya gunakan di berbagai proyek.",
    skill_1_desc: "Membangun website dan backend PHP menggunakan Laravel dan CodeIgniter 4, perancangan REST API, sistem login, serta tampilan responsif dengan Tailwind CSS dan Bootstrap.",
    skill_2_desc: "Membuat aplikasi desktop Windows dengan Rust dan Tauri v2, ekstensi Adobe After Effects (CEP & ExtendScript), ekstensi Chrome, serta integrasi FFmpeg dan model AI lokal (ONNX, RIFE, Real-ESRGAN).",
    skill_3_desc: "Membuat aplikasi Android native menggunakan Java dan Android SDK, penyimpanan data lokal dengan Room Database (SQLite), serta tampilan Material Design 3.",
    skill_4_desc: "Merancang struktur tabel dan query MySQL, mengelola kode dan rilis dengan Git/GitHub Actions, menguji API lewat Postman, serta membuat installer Windows (NSIS/MSI/Inno Setup).",
    
    projects_tag: "Portofolio",
    projects_title: "Daftar Proyek",
    projects_desc: "Beberapa proyek yang pernah saya kerjakan, mulai dari ekstensi After Effects, aplikasi desktop berbasis Rust, portal web kedutaan, sampai aplikasi Android.",
    filter_all: "Semua (8)",
    filter_desktop: "Aplikasi Desktop (2)",
    filter_extension: "Ekstensi (3)",
    filter_web: "Website (2)",
    filter_mobile: "Aplikasi Mobile (1)",
    projects_empty: "Belum ada proyek pada kategori ini.",
    projects_reset_filter: "Tampilkan Semua Proyek",
    btn_view_details: "Lihat Detail",
    btn_detail_overlay: "Lihat Detail",
    btn_live_demo: "Kunjungi Web",
    btn_download_release: "Download Rilis",
    btn_source_code: "Source Code",
    
    exp_tag: "Rekam Jejak",
    exp_title: "Pengalaman Proyek",
    exp_desc: "Ringkasan proyek yang saya bangun dan rilis selama masa kuliah hingga lulus.",
    exp_role: "Junior Software Developer",
    exp_company: "Lulusan Ilmu Komputer • Web, Desktop & Android",
    exp_badge: "Lulusan Ilmu Komputer",
    exp_desc_body: "Beberapa hasil pekerjaan utama yang sudah dipakai langsung maupun dirilis ke publik:",
    exp_cat_1: "Website",
    exp_cat_2: "Aplikasi Desktop",
    exp_cat_3: "Ekstensi",
    exp_cat_4: "Aplikasi Mobile",
    exp_item_1: "<strong>Education Malaysia & CinemahTe</strong>: Membangun portal resmi Education Malaysia di bawah Kedutaan Besar Malaysia Jakarta (daftar universitas, beasiswa MIS & MTCP, jadwal acara) serta website profil, katalog layanan, dan live chat admin untuk rumah produksi video CinemahTe menggunakan Laravel dan MySQL.",
    exp_item_2: "<strong>Motiq & Studio Download</strong>: Membangun aplikasi desktop Windows dengan Rust dan Tauri v2 untuk interpolasi video AI hingga 300 FPS, pemotong klip 4K berbasis GPU (libmpv), serta pengunduh media 4K/8K dengan pemotong video visual yang dirilis di GitHub Releases.",
    exp_item_3: "<strong>Schwi v2, Kurv & Pixora</strong>: Mengembangkan ekstensi Adobe After Effects (Adobe CEP, Rust, AI lokal) untuk otomasi motion graphics dan editor kurva animasi, serta ekstensi Chrome (FFmpeg WASM) untuk kreator TikTok yang dirilis di GitHub Releases dan Payhip.",
    exp_item_4: "<strong>Calculiverse (Android)</strong>: Membuat aplikasi Android multi-kalkulator berbasis Java dengan penyimpanan rumus favorit offline menggunakan Room Database dan antarmuka Material 3.",
    
    contact_tag: "Kontak",
    contact_title: "Hubungi Saya",
    contact_desc: "Sedang mencari Junior Developer, butuh bantuan proyek web atau aplikasi, atau ingin berdiskusi soal teknis? Silakan hubungi saya langsung.",
    contact_box_title: "Kontak Langsung",
    contact_box_sub: "Cara tercepat menghubungi saya lewat email atau WhatsApp di bawah ini.",
    contact_email_title: "Email",
    contact_wa_title: "WhatsApp",
    contact_loc_title: "Lokasi Domisili",
    contact_loc_val: "Pasar Minggu, Jakarta Selatan, Indonesia",
    contact_socials_title: "Profil & Portofolio Online",
    contact_btn_copy: "Salin",
    contact_btn_copied: "Tersalin!",
    contact_form_title: "Kirim Pesan lewat Email",
    contact_form_sub: "Isi pesan di bawah, lalu tombol kirim akan membuka aplikasi email Anda dengan isi pesan yang sudah terisi otomatis.",
    form_name: "Nama Lengkap",
    form_email: "Alamat Email",
    form_subject: "Subjek",
    form_message: "Pesan",
    form_submit: "Kirim via Email",
    form_name_ph: "Nama Anda",
    form_email_ph: "email@domain.com",
    form_subject_ph: "Lowongan Kerja / Proyek / Diskusi",
    form_message_ph: "Tulis pesan Anda di sini...",
    form_sending: "Membuka Email...",
    form_error_fill: "Mohon lengkapi semua kolom dulu.",
    
    footer_bio: "Junior Software Developer di Jakarta Selatan. Membangun aplikasi web PHP, aplikasi desktop Rust, ekstensi After Effects, dan Android.",
    footer_location_tag: "Pasar Minggu, Jakarta Selatan",
    footer_rights: "© 2026 Muhamad Faisal.",
    
    toast_copied: "Email disalin ke clipboard.",
    toast_sent: "Aplikasi email dibuka dengan pesan Anda. Silakan klik kirim di email.",
    modal_zoom_btn: "Perbesar",
    modal_features_title: "Fitur Utama:",
    modal_tech_title: "Teknologi:"
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_experience: "Experience",
    nav_contact: "Contact",
    nav_resume: "Download CV",
    
    hero_badge: "Junior Software Developer • Computer Science Graduate",
    hero_line_1: "Muhamad Faisal",
    hero_line_2: "Software Developer<span class=\"accent-dot\">.</span>",
    hero_focus_line: "PHP Web (Laravel & CI4) • Desktop Apps (Rust & Tauri v2) • Adobe CEP & Chrome Extensions • Android Java",
    hero_greeting: "Faisal, Software Developer.",
    hero_bio: "Computer Science graduate from STTI NIIT I-Tech building PHP web apps (Laravel & CodeIgniter 4), Rust desktop software and After Effects extensions, and native Android apps with Java.",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact Me",
    hero_cv_pill: "ATS CV",
    hero_meta_grad: "CS Graduate, STTI NIIT I-Tech",
    hero_meta_stack: "PHP, Rust & Android",
    hero_meta_loc: "Pasar Minggu, South Jakarta",
    showcase_inspect: "Open Project Details",
    tab_schwi_sub: "After Effects & Local AI",
    tab_kurv_sub: "Rust Curve Editor",
    tab_motiq_sub: "300 FPS AI & 4K Cutter",
    tab_sd_sub: "Rust Tauri Media Engine",
    tab_em_sub: "Official Embassy Portal",
    spec_edu_label: "EDUCATION",
    spec_edu_title: "STTI NIIT I-Tech",
    spec_edu_desc: "B.Sc. in Computer Science, graduated.",

    term_level: "Junior Software Developer (Fresh Graduate)",
    term_focus: "PHP Web (Laravel/CI4), Desktop Apps (Rust/Tauri), Android",
    term_status: "> status: cs graduate • open for work & freelance",
    
    about_tag: "About Me",
    about_title: "Background & How I Work",
    about_desc: "A quick look at my background and the kind of software I enjoy building.",
    bento_bio_title: "Background",
    bento_bio_p: "I am a Computer Science graduate from STTI NIIT I-Tech. Beyond PHP web applications and Android apps, I build Windows desktop tools and Adobe After Effects extensions with Rust to speed up everyday video editing workflows.",
    bento_core_title: "Work Habits",
    bento_status_title: "Availability",
    bento_status_p: "Open to Junior Developer, PHP Web/Backend Developer, Software Developer roles, or freelance web and desktop app projects.",
    bento_status_val: "> Open for Junior & Entry-Level",
    bento_value_1: "Focus on lightweight, fast, low-RAM apps",
    bento_value_2: "Ship ready-to-use installers & GitHub auto-updates",
    bento_value_3: "Keep code tidy with MVC and Git workflows",
    bento_stack_title: "Development Workflow",
    bento_stack_desc: "I use Git and GitHub for version control and automated releases (GitHub Actions), follow MVC structure in PHP projects, test APIs with Postman, and package desktop apps as ready-to-install Windows setups.",
    
    skills_tag: "Tech Stack",
    skills_title: "Skills & Tools",
    skills_desc: "Languages, frameworks, and tools I actively use across my projects.",
    skill_1_desc: "Building PHP websites and backends with Laravel and CodeIgniter 4, REST APIs, user authentication, and responsive UI with Tailwind CSS and Bootstrap.",
    skill_2_desc: "Building Windows desktop apps with Rust and Tauri v2, Adobe After Effects extensions (CEP & ExtendScript), Chrome extensions, and local FFmpeg/AI pipelines (ONNX, RIFE, Real-ESRGAN).",
    skill_3_desc: "Building native Android apps with Java and Android SDK, offline local storage using Room Database (SQLite), and Material Design 3 layouts.",
    skill_4_desc: "Designing MySQL schemas and queries, managing code and releases with Git/GitHub Actions, testing APIs in Postman, and packaging Windows installers (NSIS/MSI/Inno Setup).",
    
    projects_tag: "Projects",
    projects_title: "Selected Projects",
    projects_desc: "Projects I have built, from After Effects extensions and Rust desktop apps to an embassy web portal and an Android app.",
    filter_all: "All (8)",
    filter_desktop: "Desktop Apps (2)",
    filter_extension: "Extensions (3)",
    filter_web: "Websites (2)",
    filter_mobile: "Mobile Apps (1)",
    projects_empty: "No projects in this category yet.",
    projects_reset_filter: "Show All Projects",
    btn_view_details: "View Details",
    btn_detail_overlay: "View Details",
    btn_live_demo: "Live Site",
    btn_download_release: "Download Release",
    btn_source_code: "Source Code",
    
    exp_tag: "Experience",
    exp_title: "Project Experience",
    exp_desc: "Summary of the web, desktop, and mobile projects I built and shipped during college through graduation.",
    exp_role: "Junior Software Developer",
    exp_company: "Computer Science Graduate • Web, Desktop & Android",
    exp_badge: "Computer Science Graduate",
    exp_desc_body: "Key projects I have built and released publicly or delivered for production:",
    exp_cat_1: "Website",
    exp_cat_2: "Desktop Apps",
    exp_cat_3: "Extensions",
    exp_cat_4: "Mobile App",
    exp_item_1: "<strong>Education Malaysia & CinemahTe</strong>: Built the official Education Malaysia portal under the Embassy of Malaysia in Jakarta (universities, MIS & MTCP scholarships, event schedules) and the CinemahTe video production house platform with catalog and admin live chat using Laravel and MySQL.",
    exp_item_2: "<strong>Motiq & Studio Download</strong>: Built Windows desktop apps using Rust and Tauri v2 for local AI frame interpolation up to 300 FPS, GPU-accelerated 4K clip cutting (libmpv), and 4K/8K media downloading with a visual trimmer, released on GitHub Releases.",
    exp_item_3: "<strong>Schwi v2, Kurv & Pixora</strong>: Built Adobe After Effects extensions (Adobe CEP, Rust, local AI) for motion graphics automation and curve editing, plus a Chrome extension (FFmpeg WASM) for TikTok creators, published on GitHub Releases and Payhip.",
    exp_item_4: "<strong>Calculiverse (Android)</strong>: Built an all-in-one multi-calculator Android app in Java with offline Room Database formula storage and Material 3 design.",
    
    contact_tag: "Contact",
    contact_title: "Get in Touch",
    contact_desc: "Looking for a Junior Developer, need help with a web or desktop project, or want to talk tech? Feel free to reach out.",
    contact_box_title: "Direct Contact",
    contact_box_sub: "The fastest way to reach me is via email or WhatsApp below.",
    contact_email_title: "Email",
    contact_wa_title: "WhatsApp",
    contact_loc_title: "Location",
    contact_loc_val: "Pasar Minggu, South Jakarta, Indonesia",
    contact_socials_title: "Online Profiles & Code Repositories",
    contact_btn_copy: "Copy",
    contact_btn_copied: "Copied!",
    contact_form_title: "Send an Email",
    contact_form_sub: "Fill in the form below and clicking send will open your email app with the message ready to send.",
    form_name: "Full Name",
    form_email: "Email Address",
    form_subject: "Subject",
    form_message: "Message",
    form_submit: "Open in Email App",
    form_name_ph: "Your Name",
    form_email_ph: "email@domain.com",
    form_subject_ph: "Job Opportunity / Project / Question",
    form_message_ph: "Write your message here...",
    form_sending: "Opening Email...",
    form_error_fill: "Please fill out all fields first.",
    
    footer_bio: "Junior Software Developer based in South Jakarta. Building PHP web apps, Rust desktop software, After Effects extensions, and Android apps.",
    footer_location_tag: "Pasar Minggu, South Jakarta",
    footer_rights: "© 2026 Muhamad Faisal.",
    
    toast_copied: "Email copied to clipboard.",
    toast_sent: "Your email app has been opened with your message ready to send.",
    modal_zoom_btn: "View Fullscreen",
    modal_features_title: "Main Features:",
    modal_tech_title: "Tech Stack:"
  }
};

let currentLang = 'id';
let currentModalProjectId = null;
let currentModalScreenshots = [];
let currentModalCaptions = [];
let currentScreenshotIndex = 0;

// ==========================================
// 2. Project Data Store for Modals (Real Projects)
// ==========================================
const projectsData = [
  {
    id: "proj-schwi",
    title: {
      id: "Schwi v2: Keyframe Utility & AI Motion Studio",
      en: "Schwi v2: Keyframe Utility & AI Motion Studio"
    },
    category: "extension",
    categoryLabel: "After Effects Extension & Local AI",
    image: "assets/Schwi v2 - Tools & Workflow Grid.png",
    screenshots: [
      "assets/Schwi v2 - Tools & Workflow Grid.png",
      "assets/Schwi v2 - AI Operations Studio.png",
      "assets/Schwi v2 - Fast Layer & Mask Studio.png",
      "assets/Schwi v2 - Preset Library.png",
      "assets/Schwi v2 - Activity Analytics.png"
    ],
    captions: {
      id: [
        "Halaman utama Tools Grid berisi puluhan tombol otomasi Comp & Precomp, Layer, Keyframe & Transform, serta Effects dalam tampilan grid modern yang bisa dicari dan diatur ukurannya.",
        "Menu Operations yang menyatukan berbagai Studio AI lokal (Remove Background, Beat Sync, Depth Map, Upscale, Point Lock, Vocal Remover, Color Match) bersama Keyframe Tools dalam satu panel.",
        "Tab Layer dengan fitur Fast Layer & Alignment (pembagian ukuran komposisi instan 1/2 hingga 1/8, Set Parent, 3D Layer) serta akses cepat ke Mask Studio dan 3D Cube.",
        "Manajer Preset Library yang mengelompokkan koleksi preset efek (.ffx) berdasarkan kategori (CC, Frame, Opening, Random, Shake) dengan pencarian cepat dan penerapan 1-klik langsung ke layer.",
        "Dashboard Activity Analytics untuk memantau total jam kerja harian dan mingguan, streak produktivitas, grafik penggunaan 7 hari terakhir, serta peta jam kerja paling aktif."
      ],
      en: [
        "Main Tools Grid featuring dozens of one-click automation actions for Comp & Precomp, Layer, Keyframe & Transform, and Effects in a searchable, resizable grid.",
        "Operations menu unifying local AI studios (Remove Background, Beat Sync, Depth Map, Upscale, Point Lock, Vocal Remover, Color Match) alongside Keyframe Tools.",
        "Layer tab with Fast Layer & Alignment (instant 1/2 to 1/8 composition splits, Set Parent, 3D Layer) plus quick access to Mask Studio and 3D Cube generator.",
        "Smart Preset Library organizing effect presets (.ffx) into searchable drag-and-drop categories with one-click application and smart Ctrl/Shift keyframe scaling.",
        "Activity Analytics dashboard tracking daily and weekly working hours, productivity streaks, 7-day usage charts, and an Active Hours Heatmap."
      ]
    },
    tags: ["Adobe CEP", "ExtendScript", "Rust", "JavaScript", "Python AI", "ONNX Runtime", "Real-ESRGAN", "BiRefNet", "Depth Anything", "TransNetV2", "FFmpeg", "GitHub Auto-Update"],
    cardDesc: {
      id: "Ekstensi pendamping Adobe After Effects all-in-one dengan puluhan otomasi layer, preset, dan keyframe, ditambah studio AI lokal (hapus background, beat sync, depth map 3D, upscale, dan pelacak objek) tanpa cloud.",
      en: "An all-in-one Adobe After Effects extension that accelerates video editing with one-click layer, preset, and keyframe automation alongside built-in local AI studios (background removal, beat sync, 3D depth maps, video upscaling, and object tracking) running offline."
    },
    desc: {
      id: "Schwi v2 (v3.2.1) menyatukan puluhan alat bantu otomasi Adobe After Effects dan berbagai studio AI lokal ke dalam satu panel rapi tanpa cloud. Panel utamanya dibangun dengan HTML/CSS, JavaScript, dan ExtendScript (Adobe CEP), lalu diperkuat mesin native Rust (depth, upscale, slowmo) dan backend Python AI lokal dengan sistem lazy loading serta pembersih memori otomatis. Dikemas dalam Windows Installer 1-klik (Schwi-Setup.exe) dengan auto-update langsung dari GitHub Releases.",
      en: "Schwi v2 (v3.2.1) unifies dozens of Adobe After Effects workflow automations and local AI studios into a single clean panel running 100% offline. Built with an Adobe CEP (HTML/CSS, JavaScript, ExtendScript) frontend reinforced by native Rust compute engines and a local Python AI backend with on-demand lazy loading and automatic RAM cleanup. Packaged with a 1-click native Rust Windows installer (Schwi-Setup.exe) and automatic updates via GitHub Releases."
    },
    features: {
      id: [
        "Tools & Workflow Grid: Puluhan tombol pintas sekali klik untuk Comp & Precomp (termasuk Crop Comp to Layer), Layer, Keyframe & Transform, dan Effects, lengkap dengan integrasi langsung ke ekstensi pendamping Kurv.",
        "AI Operations Studio (100% Lokal): Remove Background (mode anime & kuas koreksi), Beat Sync otomatis ke marker timeline, Depth Map Studio 3D, Upscale Studio (Real-ESRGAN & Rust), Point Lock & Motion Tracker, Vocal Remover, Scene/Character Detect, dan Color Match.",
        "Fast Layer, Mask Studio & 3D Cube: Buat Solid, Adjustment, Null, Shape, atau Text dalam 1 klik dengan pembagian layar instan (1/2 hingga 1/8), Set Parent, 3D Layer, Mask Studio, dan generator 3D Cube.",
        "Smart Preset Library (.ffx): Kelola ratusan preset efek dalam kategori yang bisa dicari dan diurutkan ulang; mendukung klik biasa, Ctrl + Klik (sesuaikan panjang layer), dan Shift + Klik (regangkan keyframe menjaga kurva).",
        "Activity Analytics: Pelacakan otomatis jam kerja harian dan mingguan di After Effects lengkap dengan streak produktivitas, grafik batang, dan Active Hours Heatmap.",
        "Ringan & Auto-Update: Lazy loading dengan pembersih buffer RAM otomatis, Windows Installer 1-klik native Rust (~55 MB) tanpa jendela CMD/Admin, serta update otomatis via GitHub Releases."
      ],
      en: [
        "Tools & Workflow Grid: Dozens of one-click shortcuts across Comp & Precomp (including Crop Comp to Layer), Layer, Keyframe & Transform, and Effects, with native IPC integration to Kurv.",
        "Offline AI Operations Studio: Local Remove Background (with anime mode & brush refinement), automatic Beat Sync markers, 3D Depth Map Studio, Upscale Studio (Real-ESRGAN & Rust), Point Lock & Motion Tracker, Vocal Remover, Scene/Character Detect, and Color Match.",
        "Fast Layer, Mask Studio & 3D Cube: Create Solid, Adjustment, Null, Shape, or Text layers in one click with instant 1/2 to 1/8 split layouts, Set Parent, 3D Layer, Mask Studio, and 3D Cube generator.",
        "Smart Preset Library (.ffx): Manage hundreds of presets in collapsible, searchable categories with smart click modifiers (regular apply, Ctrl+Click auto-fit layer length, Shift+Click stretch keyframes while preserving curves).",
        "Activity Analytics Dashboard: Automatic daily and weekly session tracking in After Effects with productivity streaks, usage bar charts, and an Active Hours Heatmap.",
        "Lightweight & Auto-Update: On-demand lazy loading with automatic RAM buffer cleanup, native Rust 1-click Windows installer (~55 MB) with zero CMD popups, and built-in GitHub Releases auto-updater."
      ]
    },
    demoUrl: "https://payhip.com/b/jtWeK",
    demoType: "payhip",
    githubUrl: "https://github.com/EmFaisal-code/Schwi-v2"
  },
  {
    id: "proj-kurv",
    title: {
      id: "Kurv: Curve Graph & Motion Lab",
      en: "Kurv: Curve Graph & Motion Lab"
    },
    category: "extension",
    categoryLabel: "After Effects Extension & Rust Engine",
    image: "assets/Kurv - Bezier Curve Editor.png",
    screenshots: [
      "assets/Kurv - Bezier Curve Editor.png",
      "assets/Kurv - Parametric Curves.png",
      "assets/Kurv - Preset Library.png",
      "assets/Kurv - Motion Lab.png"
    ],
    captions: {
      id: [
        "Editor grafik kurva Bezier interaktif untuk mengatur kehalusan dan kecepatan keyframe secara visual, lengkap dengan mode Value/Speed Graph, tombol Read dari timeline, pratinjau gerak langsung, dan tombol Apply Ease 1-klik.",
        "Menu Parametric Curves dengan 5 gaya gerak otomatis (Elastic, Bounce, Wave, Ripple, Steps) yang bisa diatur langsung lewat titik kontrol di grafik dan diterapkan sebagai Expression maupun di-Bake ke keyframe.",
        "Galeri Preset Library dalam tampilan grid visual kompak lengkap dengan pencarian, filter kategori, favorit, pengatur ukuran kartu, serta dukungan import/export koleksi preset.",
        "Halaman Motion Lab yang menyediakan katalog preset animasi teks dan objek siap pakai dengan pratinjau langsung, mode Normal/Reverse, durasi Layer/Marker, dan opsi Text Animator."
      ],
      en: [
        "Interactive Bezier Curve Editor for visually shaping animation smoothness and speed, supporting Value/Speed Graph modes, timeline Read, live motion preview, and 1-click Apply Ease.",
        "Parametric Curves menu with 5 procedural motion styles (Elastic, Bounce, Wave, Ripple, Steps) adjustable via graph handles and applicable as live Expressions or baked keyframes.",
        "Compact visual Preset Library grid with instant search, category filters, favorites, card zoom slider, and preset collection import/export (.flow and CSS cubic-bezier).",
        "Motion Lab catalog featuring ready-to-use text and object animation presets with live preview, Normal/Reverse playback, Layer/Marker duration modes, and Text Animator options."
      ]
    },
    tags: ["Rust", "JSON-RPC stdio", "Adobe CEP", "ExtendScript", "JavaScript", "Tailwind CSS", "SVG / Canvas", "Windows Installer", "GitHub Auto-Update"],
    cardDesc: {
      id: "Ekstensi Adobe After Effects bermesin Rust untuk mengatur kehalusan dan kecepatan animasi secara visual lewat grafik kurva, menerapkan keyframe sekali klik, serta mengakses puluhan preset animasi teks dan objek siap pakai.",
      en: "A lightweight, Rust-powered Adobe After Effects extension for shaping animation smoothness and speed visually through an interactive curve graph, applying keyframe easing in one click, and browsing ready-to-use text and object motion presets."
    },
    desc: {
      id: "Kurv (v1.0.0) adalah panel pendamping modern di dalam Adobe After Effects yang membuat pengaturan grafik kurva dan keyframe jauh lebih cepat, presisi, dan ringan. Seluruh perhitungan matematika kurva, penyimpanan preset, dan undo history dijalankan oleh mesin native berbahasa Rust (~1-2 MB RAM, 0% CPU saat idle), dipadukan dengan UI responsif Tailwind CSS dan JavaScript melalui ExtendScript (Adobe CEP). Dikemas dalam Installer 1-klik Windows (~3 MB) dengan auto-update langsung dari GitHub Releases.",
      en: "Kurv (v1.0.0) is a modern companion panel for Adobe After Effects designed to make curve graph and keyframe easing faster, more accurate, and lightweight. Curve math, preset storage, and undo history run on a native Rust binary (~1-2 MB RAM, 0% idle CPU) paired with a Tailwind CSS & JavaScript UI connected via ExtendScript (Adobe CEP). Packaged as a 1-click Windows installer (~3 MB) with built-in GitHub Releases auto-updates."
    },
    features: {
      id: [
        "Curve Editor Visual: Mendukung Value Graph & Speed Graph, membaca kurva langsung dari keyframe timeline (Read), membalik gerak (Invert/Flip), pratinjau langsung, Apply Ease 1-klik ke banyak layer, Live Playhead Sync, dan Undo/Redo hingga 100 langkah.",
        "Parametric Curves: 5 gaya gerak prosedural tanpa menulis rumus (Elastic, Bounce, Wave, Ripple, Steps) dengan kontrol visual langsung dan pilihan output Expression atau Bake ke keyframe.",
        "Preset Library Cepat: Grid visual kompak dengan pencarian, kategori, favorit, zoom kartu, mode laci cepat (Split, Hover Drawer, Klik Kanan Geser), serta Import/Export (.flow & CSS cubic-bezier).",
        "Motion Lab: Katalog preset animasi teks dan objek (Animator, Text, Motion, Physics, Transform, Effects, Glitch) dengan pratinjau langsung, arah Normal/Reverse, durasi Layer/Marker, dan opsi Per-Char 3D/Wiggly/Blur.",
        "Clip Motion (Integrasi Schwi v2): Merekam dan menerapkan ulang pola gerak Zoom/Pan/Rotate antar klip video dengan ukuran awal berbeda secara otomatis (Auto Null / Direct).",
        "Arsitektur Ultra-Ringan & Auto-Update: Low RAM/CPU Mode, kustomisasi tema/wallpaper, dukungan penuh Time Stretch & Separate Dimensions, Installer 1-klik (~3 MB) tanpa VC++ Redistributable, dan auto-update GitHub Releases."
      ],
      en: [
        "Visual Curve Editor: Supports Value & Speed Graphs, reading existing keyframes from timeline (Read), Invert/Flip, live motion preview, 1-click multi-layer Apply Ease, Live Playhead Sync, and 100-step independent Undo/Redo.",
        "Parametric Curves: 5 procedural motion generators without writing expressions (Elastic, Bounce, Wave, Ripple, Steps) with interactive handles and Expression or Bake-to-keyframe output.",
        "Fast Preset Library: Compact visual grid with search, categories, favorites, card zoom, quick access drawers (Split, Hover, Right-Click Drag), and Import/Export (.flow & CSS cubic-bezier).",
        "Motion Lab: Ready-to-use text and object motion presets (Animator, Text, Motion, Physics, Transform, Effects, Glitch) with live preview, Normal/Reverse mode, Layer/Marker duration, and Per-Char 3D/Wiggly/Blur options.",
        "Clip Motion (Schwi v2 Integration): Records and reapplies relative Zoom/Pan/Rotate motion patterns across video clips of different sizes using Auto Null or Direct modes.",
        "Lightweight & Auto-Update: Low RAM/CPU Mode, custom themes/wallpapers, full Time Stretch & Separate Dimensions support, 1-click Windows installer (~3 MB), and built-in GitHub Releases auto-updater."
      ]
    },
    demoUrl: "https://github.com/EmFaisal-code/Kurv/releases",
    demoType: "release",
    githubUrl: "https://github.com/EmFaisal-code/Kurv"
  },
  {
    id: "proj-motiq",
    title: {
      id: "Motiq: AI Video Interpolator & Clip Cutter",
      en: "Motiq: AI Video Interpolator & Clip Cutter"
    },
    category: "desktop",
    categoryLabel: "Desktop App & AI Media Software",
    image: "assets/Motiq - Render Studio Batch.png",
    screenshots: [
      "assets/Motiq - Render Studio Batch.png",
      "assets/Motiq - Clip Cutter Preview.png",
      "assets/Motiq - Render Studio Home.png",
      "assets/Motiq - Clip Cutter Home.png"
    ],
    captions: {
      id: [
        "Tampilan Render Studio saat mengelola antrean 19 video sekaligus (30 fps ke 300 fps / 10x) dengan panel pengaturan kualitas, kecepatan proses, dan deteksi hardware otomatis.",
        "Fitur Clip Cutter bawaan untuk memutar dan memotong klip dari video 4K 60fps secara cepat menggunakan shortcut tangan kiri, lengkap dengan daftar klip tersimpan dan ekspor massal.",
        "Halaman awal Render Studio dengan dukungan drag-and-drop video, pilihan preset kualitas (Fast/Balanced/High), serta pengaturan target FPS fleksibel.",
        "Tampilan awal Clip Cutter dengan pilihan mode pemutaran GPU atau Cache serta panel pengaturan ekspor klip (Lossless, Light, High, Custom)."
      ],
      en: [
        "Render Studio managing a batch queue of 19 videos (30 fps to 300 fps / 10x) with quality presets, processing speed options, and automatic hardware detection.",
        "Built-in Clip Cutter for instant 4K 60fps playback and rapid left-hand keyboard clipping, complete with saved clip lists and batch export.",
        "Render Studio home screen featuring drag-and-drop import, quality presets (Fast/Balanced/High), and flexible target FPS controls.",
        "Clip Cutter home screen offering GPU or Cache playback modes alongside Lossless, Light, High, and Custom clip export profiles."
      ]
    },
    tags: ["Rust", "Tauri v2", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Vulkan (ncnn)", "ONNX Runtime", "RIFE", "Real-ESRGAN", "FFmpeg", "libmpv GPU", "Inno Setup"],
    cardDesc: {
      id: "Aplikasi desktop Windows berbasis Rust dan React untuk membuat gerakan video (anime dan game 3D) jauh lebih halus hingga 300 FPS menggunakan AI lokal, mempertajam resolusi, serta memotong klip 4K dengan cepat.",
      en: "A fast Windows desktop app built with Rust and React to turn choppy anime or 3D game footage into ultra-smooth high-FPS video (up to 300 FPS) using local AI, sharpen resolution, and rapidly cut clips from heavy 4K videos without lag."
    },
    desc: {
      id: "Motiq (v0.1.0) adalah aplikasi desktop Windows yang ringan, cepat, dan berjalan 100% secara lokal tanpa perlu unggah ke cloud. Seluruh mesin pemrosesannya dibangun dari nol dengan arsitektur multi-crate Rust agar hemat memori dan efisien memanfaatkan GPU (AMD, NVIDIA, Intel), dipadukan dengan UI modern React, TypeScript, Tailwind CSS, serta pemutar native libmpv GPU untuk membuka video 4K60 secara instan. Tersedia dalam Windows Installer (.exe) dan versi Portable (.zip).",
      en: "Motiq (v0.1.0) is a fast, lightweight Windows desktop app running 100% locally with zero cloud uploads. Engineered from scratch with a multi-crate Rust architecture for memory efficiency and optimal GPU utilization (AMD, NVIDIA, Intel), paired with a modern React, TypeScript, and Tailwind CSS interface plus an embedded native libmpv GPU player for instant 4K60 playback. Shipped as both a Windows Installer (.exe) and Portable package (.zip)."
    },
    features: {
      id: [
        "Render Studio (AI Frame Interpolation): Mengubah video 24/30 FPS menjadi 2x hingga 16x lebih mulus (60 hingga 300 FPS) dengan AI RIFE lokal, batch queue multi-video, akurasi warna asli, deteksi scene cut, dan fitur Resume Otomatis.",
        "Clip Cutter GPU Cepat: Membuka video berat (4K 60fps, MKV, ProRes 10-bit) dalam milidetik via libmpv GPU atau mode Cache, dengan shortcut tangan kiri (Q/E/Spasi/A/D/W/C), ekspor Lossless atau konversi ulang, dan kirim 1-klik ke Render Studio.",
        "Super-Resolution & Toolbox: Peningkatan ketajaman/resolusi berbasis AI (Real-ESRGAN) untuk anime/ilustrasi serta alat bantu cepat untuk trim, remux kontainer, ekstrak urutan gambar, dan konversi ke GIF.",
        "Deteksi Hardware Otomatis & Paket Lengkap: Mendeteksi GPU (AMD/NVIDIA/Intel) dan RAM otomatis untuk pengaturan optimal, dikemas sebagai Windows Installer (157 MB) dan Portable (204 MB) lengkap dengan FFmpeg dan runtime AI."
      ],
      en: [
        "Render Studio (AI Frame Interpolation): Transforms 24/30 FPS footage by 2x to 16x (up to 300 FPS) via local RIFE AI, supporting batch queues, true color accuracy, scene cut detection, and Automatic Resume.",
        "Fast GPU Clip Cutter: Opens heavy 4K 60fps, MKV, and 10-bit ProRes files in milliseconds via native libmpv GPU or Cache mode, featuring left-hand shortcuts (Q/E/Space/A/D/W/C), Lossless/re-encode export, and 1-click handoff to Render Studio.",
        "Super-Resolution & Media Toolbox: Local AI upscaling (Real-ESRGAN) tailored for anime and illustration plus quick utilities for trimming, remuxing, image sequence extraction, and GIF conversion.",
        "Auto Hardware Detection & All-in-One Packaging: Automatically detects AMD/NVIDIA/Intel GPUs and system RAM for optimal defaults, distributed as a Windows Installer (157 MB) and Portable bundle (204 MB) with FFmpeg and AI runtimes included."
      ]
    },
    demoUrl: "https://github.com/EmFaisal-code/Motiq/releases",
    demoType: "release",
    githubUrl: "https://github.com/EmFaisal-code/Motiq"
  },
  {
    id: "proj-studiodownload",
    title: {
      id: "Studio Download: Desktop Media Engine",
      en: "Studio Download: Desktop Media Engine"
    },
    category: "desktop",
    categoryLabel: "Desktop App & Chrome Extension",
    image: "assets/Studio Download - Format Analyzer.png",
    screenshots: [
      "assets/Studio Download - Format Analyzer.png",
      "assets/Studio Download - Visual Video Trimmer.png"
    ],
    captions: {
      id: [
        "Tampilan utama Studio Download v2.0 setelah menganalisis tautan video, menampilkan pratinjau thumbnail, edit nama file langsung, matriks pilihan resolusi & FPS beserta estimasi ukuran file, serta pengaturan kontainer dan profil codec.",
        "Fitur Visual Video Trimmer bawaan untuk memutar video dan memilih titik Mulai (IN) serta Selesai (OUT) secara langsung di timeline interaktif (dilengkapi Zoom Timeline, Uji Klip, pengaturan kecepatan putar, dan dukungan multi-klip)."
      ],
      en: [
        "Studio Download v2.0 main view after analyzing a URL, showing thumbnail preview, inline filename editing, resolution & FPS matrix with estimated file sizes, and container/codec profile controls.",
        "Built-in Visual Video Trimmer for playing media and picking IN/OUT points on an interactive timeline with Zoom Timeline, clip preview, playback speed controls, and multi-clip support."
      ]
    },
    tags: ["Rust", "Tauri v2", "Axum", "WebSockets", "JavaScript", "Chrome Extension (MV3)", "yt-dlp", "FFmpeg", "NSIS & MSI", "GitHub Actions CI/CD"],
    cardDesc: {
      id: "Aplikasi desktop Windows berbasis Rust (Tauri v2 & Axum) dan ekstensi Chrome pendamping untuk mengunduh video serta audio hingga 4K/8K dari YouTube, TikTok tanpa watermark, Instagram, hingga streaming lengkap dengan pemotong video visual.",
      en: "A lightweight Windows desktop app built with Rust (Tauri v2 & Axum) and a companion Chrome extension to download up to 4K/8K media from YouTube, TikTok (no watermark), Instagram, and web streams, complete with an interactive visual video trimmer."
    },
    desc: {
      id: "Studio Download (v2.0.0) adalah aplikasi pengunduh dan pemotong media desktop Windows mandiri yang bersih tanpa iklan. Mesin utamanya dimigrasikan dari Python ke Rust (Tauri v2 & Axum) agar jauh lebih ringan, stabil, dan responsif. Pengguna cukup menempel tautan atau mengirim langsung dari browser lewat ekstensi Chrome pendamping, memilih kualitas hingga 4K/8K atau codec ramah editor (AV1 / ProRes 422), hingga memotong banyak klip secara visual langsung sebelum diunduh. Dirilis otomatis melalui CI/CD GitHub Actions (installer NSIS & MSI).",
      en: "Studio Download (v2.0.0) is a clean, ad-free standalone Windows desktop media downloader and visual trimmer. Migrated from Python to Rust (Tauri v2 & Axum) for speed and stability, it lets users paste URLs or send streams from the browser via a companion Chrome extension, select up to 4K/8K formats or NLE-ready codecs (AV1 / ProRes 422), and visually trim multiple clips prior to download. Built and released automatically via GitHub Actions (NSIS & MSI installers)."
    },
    features: {
      id: [
        "Unduh Multi-Platform hingga 4K/8K: Mendukung YouTube, TikTok tanpa watermark, Instagram (video & foto), serta streaming (.m3u8) dengan opsi 144p hingga 4K/8K 60fps, MKV/MP4, AV1 & ProRes 422, ekstraksi MP3 320kbps/M4A, dan rename langsung.",
        "Visual Video Trimmer: Pemutar video bawaan dengan timeline interaktif titik Mulai (IN) & Selesai (OUT), Zoom Timeline (Full/10m/2m), Uji Klip, kecepatan 0.5x-2.0x, multi-klip sekaligus, serta optimasi segmen HLS cepat untuk video >1 jam.",
        "Antrean Paralel & Riwayat Lengkap: Menjalankan banyak unduhan paralel dengan progres, kecepatan, dan ETA real-time, dukungan Pause/Resume/Abort, serta riwayat yang dapat diurutkan dengan tombol Putar, buka Folder Explorer, dan Unduh Lagi.",
        "Proteksi Disk & Ekstensi Chrome Pendamping: Otomatis menjeda konversi file besar (seperti ProRes 422) saat ruang disk menipis dan melanjutkannya kembali, plus ekstensi Chrome/Edge (Manifest V3) untuk tangkap stream & sinkronisasi cookies 1-klik.",
        "Dwibahasa, Multi-Tema & CI/CD Installer: Mendukung Bahasa Indonesia/Inggris, tema gelap/terang, serta paket installer Windows all-in-one (NSIS 72 MB & MSI 87 MB) yang sudah menyertakan yt-dlp, FFmpeg, dan ekstensi Chrome."
      ],
      en: [
        "Multi-Platform 4K/8K Downloads: Supports YouTube, watermark-free TikTok, Instagram (video & photo), and web streams (.m3u8) from 144p up to 4K/8K 60fps, MKV/MP4, AV1 & ProRes 422, MP3 320kbps/M4A audio, and inline file renaming.",
        "Visual Video Trimmer: Built-in player with interactive IN/OUT timeline, Zoom Timeline (Full/10m/2m), clip testing, 0.5x-2.0x playback speed, multi-clip batch trimming, and fast HLS segment cutting for 1+ hour videos.",
        "Parallel Queue & Full History: Concurrent high-speed downloads with real-time progress, speed, and ETA, full Pause/Resume/Abort support, plus sortable history with Play, open in Explorer, and Re-download actions.",
        "Auto Disk Guard & Chrome Companion: Automatically pauses large conversions (like ProRes 422) when disk space runs low and resumes safely, paired with a Chrome/Edge MV3 extension for stream capture and 1-click cookie sync.",
        "Bilingual, Multi-Theme & CI/CD Installers: Includes Indonesian/English UI, dark/light themes, and all-in-one Windows installers (NSIS 72 MB & MSI 87 MB) bundling yt-dlp, FFmpeg, and the Chrome extension via GitHub Actions."
      ]
    },
    demoUrl: "https://github.com/EmFaisal-code/Studio-Download/releases",
    demoType: "release",
    githubUrl: "https://github.com/EmFaisal-code/Studio-Download"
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
      id: "Portal web resmi Education Malaysia Indonesia di bawah Kedutaan Besar Malaysia Jakarta. Menyediakan informasi kuliah di Malaysia, daftar universitas, beasiswa internasional (MIS & MTCP), berita terbaru, dan jadwal kegiatan.",
      en: "Official web portal for Education Malaysia Indonesia under the Embassy of Malaysia in Jakarta. Covers study information in Malaysia, university directories, scholarships (MIS & MTCP), news, and event schedules."
    },
    features: {
      id: [
        "Portal web resmi di bawah Kedutaan Besar Malaysia di Jakarta untuk layanan informasi pendidikan tinggi",
        "Daftar universitas negeri dan kampus cabang luar negeri di Malaysia beserta profil dan peringkatnya",
        "Pusat informasi beasiswa internasional (Malaysia International Scholarship & MTCP) serta panduan visa pelajar",
        "Halaman berita terbaru, jadwal acara, publikasi resmi, dan pendaftaran kegiatan",
        "Statistik pelajar, testimoni mahasiswa Indonesia di Malaysia, FAQ, dan peta lokasi kedutaan"
      ],
      en: [
        "Official web portal under the Embassy of Malaysia in Jakarta for higher education information",
        "Directory of Malaysian public universities and international branch campuses with profiles and rankings",
        "Scholarship guide (MIS & MTCP) and step-by-step student visa information",
        "News publishing, event schedules, official publications, and event registration",
        "Student statistics, Indonesian student testimonials, FAQs, and embassy location map"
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
      id: "Aplikasi Android multi-kalkulator untuk hitungan matematika, bangun datar dan ruang (2D/3D), aljabar, BMI kesehatan, finansial, dan konversi satuan, lengkap dengan fitur simpan rumus favorit memakai Room Database.",
      en: "All-in-one Android calculator app covering math, 2D/3D geometry, algebra, BMI health checks, financial interest, and unit conversions, with Room Database for saving favorite formulas."
    },
    features: {
      id: [
        "Kalkulator Geometri: Bangun datar (persegi, lingkaran, segitiga, dsb) dan bangun ruang (kubus, prisma, bola, tabung)",
        "Modul Aljabar, Pecahan, Perbandingan, Rasio, Rata-rata, dan Percepatan Fisika",
        "Kalkulator Kesehatan: Indeks Massa Tubuh (BMI/IMT) dan Persentase Lemak Tubuh",
        "Finansial & Konversi: Perhitungan bunga, harga satuan, suhu, panjang, interval waktu, dan usia",
        "Room Database (SQLite) untuk menyimpan rumus dan riwayat perhitungan favorit secara offline",
        "Navigasi BottomSheet dengan tampilan Material Design 3 yang bersih"
      ],
      en: [
        "Geometry Calculators: 2D shapes (square, circle, triangle, etc.) and 3D solids (cube, prism, sphere, cylinder)",
        "Math Modules: Algebra, fractions, ratios, averages, and physics acceleration",
        "Health Tools: Body Mass Index (BMI) and Body Fat Percentage",
        "Finance & Converters: Interest rate, unit price, temperature, length, time interval, and age calculator",
        "Offline Room Database (SQLite) storage for saving favorite formulas and history",
        "Clean Material Design 3 interface with BottomSheet navigation"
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
      id: "Website profil dan katalog layanan untuk rumah produksi video (production house), dilengkapi halaman portofolio, daftar paket layanan, dashboard admin, dan live chat dengan pengunjung.",
      en: "Company profile and service catalog website for a video production house, complete with a project showcase, service packages, an admin dashboard, and live chat."
    },
    features: {
      id: [
        "Halaman portofolio video dengan tampilan responsif dan filter kategori",
        "Katalog paket layanan produksi video lengkap dengan deskripsi dan harga",
        "Dashboard admin untuk mengelola data portofolio dan daftar layanan",
        "Fitur live chat admin untuk komunikasi langsung dengan calon klien",
        "Status: Persiapan deployment (tautan live menyusul)"
      ],
      en: [
        "Responsive video portfolio gallery with category filtering",
        "Video production service catalog with package details and pricing",
        "Admin dashboard for managing portfolio items and service packages",
        "Built-in admin live chat for talking directly with prospective clients",
        "Status: Deployment pending (live link will be added once published)"
      ]
    },
    demoUrl: "",
    githubUrl: ""
  },
  {
    id: "proj-pixora",
    title: {
      id: "Pixora: TikTok Automation & Video Shifter",
      en: "Pixora: TikTok Automation & Video Shifter"
    },
    category: "extension",
    categoryLabel: "Creator Tool & Automation Utility",
    image: "assets/Screenshot 2026-09-05 191633.png",
    screenshots: [
      "assets/Screenshot 2026-09-05 191633.png",
      "assets/Screenshot 2026-09-05 191643.png",
      "assets/Screenshot 2026-09-05 191717.png",
      "assets/Screenshot 2026-09-05 191753.png"
    ],
    tags: ["Browser Extension", "JavaScript", "FFmpeg WASM", "Video Codec (H.264)", "TikTok Automation", "GitHub Release"],
    cardDesc: {
      id: "Ekstensi Chrome untuk kreator TikTok yang menggabungkan kompresi video lokal di browser (FFmpeg WASM), pengunduh video dan audio HD tanpa watermark, pemrosesan ulang frame/audio, serta widget analitik akun.",
      en: "Chrome extension for TikTok creators featuring in-browser video compression (FFmpeg WASM), watermark-free HD video and audio downloads, local video/audio shifting, and a live account analytics widget."
    },
    desc: {
      id: "Ekstensi Chrome untuk kreator TikTok yang berjalan langsung di browser menggunakan WebAssembly (FFmpeg WASM). Menyediakan kompresi video lokal (H.264 CRF 20), Mode V5 Video & Audio Shifter, pengunduh video & audio HD tanpa watermark, serta sidebar widget analitik akun.",
      en: "Chrome extension for TikTok creators running locally inside the browser via WebAssembly (FFmpeg WASM). Includes in-browser H.264 video compression, Mode V5 Video & Audio Shifter, watermark-free HD video and audio downloads, and an account analytics sidebar widget."
    },
    features: {
      id: [
        "Mode V5 Video & Audio Shifter: Penyesuaian ringan piksel dan audio secara lokal agar kualitas video tetap terjaga saat diunggah ulang.",
        "Kompresi Video di Browser: Kompresi video lokal menggunakan FFmpeg WASM (H.264/CRF 20) tanpa perlu unggah ke server luar.",
        "Unduh Video & Audio HD: Unduh video TikTok MP4 tanpa watermark dan ekstrak audio MP3 320kbps dalam satu klik.",
        "Widget Analitik Akun: Sidebar langsung di halaman TikTok untuk memantau engagement rate, sound yang sedang tren, dan jam upload."
      ],
      en: [
        "Mode V5 Video & Audio Shifter: Light local pixel and audio adjustments to preserve video quality during re-uploads.",
        "In-Browser Video Compressor: Local H.264 (CRF 20) compression via FFmpeg WASM with no external server uploads.",
        "Watermark-Free HD Downloader: One-click MP4 video downloads without watermarks and MP3 320kbps audio extraction.",
        "Account Analytics Sidebar: Overlay widget on TikTok to check engagement rate, trending sounds, and upload timing."
      ]
    },
    demoUrl: "",
    githubUrl: "https://github.com/EmFaisal-code/Pixora-Release"
  }
];

// ==========================================
// 3. Language Switcher Logic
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
    const cardDescText = (proj.cardDesc && proj.cardDesc[lang]) ? proj.cardDesc[lang] : proj.desc[lang];
    if (titleEl && proj.title[lang]) titleEl.textContent = proj.title[lang];
    if (descEl && cardDescText) descEl.textContent = cardDescText;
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
      const modalCaption = document.getElementById("modal-screenshot-caption");

      if (modalTitle) modalTitle.textContent = openProj.title[lang];
      if (modalDesc) modalDesc.textContent = openProj.desc[lang];
      if (modalFeatures && openProj.features[lang]) {
        modalFeatures.innerHTML = openProj.features[lang]
          .map(feat => `<li><i class="fa-solid fa-check"></i><span>${feat}</span></li>`)
          .join("");
      }
      currentModalCaptions = (openProj.captions && openProj.captions[lang]) ? openProj.captions[lang] : [];
      if (modalCaption) {
        const cap = currentModalCaptions[currentScreenshotIndex];
        if (cap) {
          modalCaption.textContent = cap;
          modalCaption.style.display = "block";
        } else {
          modalCaption.textContent = "";
          modalCaption.style.display = "none";
        }
      }
      if (modalDemoBtn) {
        if (openProj.demoType === "payhip") {
          modalDemoBtn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> <span>${lang === 'id' ? 'Dapatkan di Payhip' : 'Get on Payhip'}</span>`;
        } else if (openProj.demoType === "release") {
          modalDemoBtn.innerHTML = `<i class="fa-solid fa-download"></i> <span>${translations[lang].btn_download_release}</span>`;
        } else if (openProj.demoUrl) {
          modalDemoBtn.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square"></i> <span>${translations[lang].btn_live_demo}</span>`;
        }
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
  const modalCaption = document.getElementById("modal-screenshot-caption");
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

  if (modalCaption) {
    const captionText = currentModalCaptions && currentModalCaptions[currentScreenshotIndex];
    if (captionText) {
      modalCaption.textContent = captionText;
      modalCaption.style.display = "block";
    } else {
      modalCaption.textContent = "";
      modalCaption.style.display = "none";
    }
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

  // Setup Screenshots & Captions List
  currentModalScreenshots = project.screenshots && project.screenshots.length > 0 
    ? project.screenshots 
    : [project.image];
  currentModalCaptions = (project.captions && project.captions[currentLang])
    ? project.captions[currentLang]
    : [];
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

  // Action Buttons: Payhip / Release Download / Live Site / GitHub
  if (project.demoType === "payhip" && project.demoUrl) {
    modalDemoBtn.href = project.demoUrl;
    modalDemoBtn.style.display = "inline-flex";
    modalDemoBtn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> <span>${currentLang === 'id' ? 'Dapatkan di Payhip' : 'Get on Payhip'}</span>`;
  } else if (project.demoType === "release" && project.demoUrl) {
    modalDemoBtn.href = project.demoUrl;
    modalDemoBtn.style.display = "inline-flex";
    modalDemoBtn.innerHTML = `<i class="fa-solid fa-download"></i> <span>${translations[currentLang].btn_download_release}</span>`;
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
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
      }
    });

    // Close menu when clicking nav link
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      });
    });
  }

  // Interactive Hero Live Product Showcase Deck
  const showcaseTabs = document.querySelectorAll(".showcase-tab");
  const showcaseImg = document.getElementById("showcase-main-img");
  const showcaseLabel = document.getElementById("showcase-chrome-label");
  const showcaseOpenBtn = document.getElementById("showcase-open-modal");
  const showcaseVisualTrigger = document.getElementById("showcase-visual-trigger");

  const showcaseMeta = {
    "proj-schwi": { label: "SCHWI V2 / AFTER EFFECTS EXTENSION + RUST", img: "assets/Schwi v2 - Tools & Workflow Grid.png", alt: "Pratinjau Schwi v2" },
    "proj-kurv": { label: "KURV / RUST CURVE GRAPH & MOTION LAB", img: "assets/Kurv - Bezier Curve Editor.png", alt: "Pratinjau Kurv" },
    "proj-motiq": { label: "MOTIQ / RUST + TAURI V2 AI VIDEO INTERPOLATOR", img: "assets/Motiq - Render Studio Batch.png", alt: "Pratinjau Motiq" },
    "proj-studiodownload": { label: "STUDIO DOWNLOAD / RUST + AXUM MEDIA ENGINE", img: "assets/Studio Download - Format Analyzer.png", alt: "Pratinjau Studio Download" },
    "proj-educationmalaysia": { label: "EDUCATION MALAYSIA / OFFICIAL EMBASSY PORTAL", img: "assets/screencapture-educationmalaysia-id-2026-09-05-17_26_04.png", alt: "Pratinjau Education Malaysia" }
  };

  let activeShowcaseId = "proj-schwi";

  function switchHeroShowcase(projId) {
    const info = showcaseMeta[projId];
    if (!info || projId === activeShowcaseId) return;
    activeShowcaseId = projId;

    showcaseTabs.forEach((tab) => {
      const isMatch = tab.getAttribute("data-showcase-id") === projId;
      tab.classList.toggle("active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    if (showcaseLabel) showcaseLabel.textContent = info.label;
    if (showcaseOpenBtn) showcaseOpenBtn.setAttribute("data-project-id", projId);

    if (showcaseImg) {
      showcaseImg.classList.add("is-switching");
      setTimeout(() => {
        showcaseImg.src = info.img;
        showcaseImg.alt = info.alt;
        showcaseImg.classList.remove("is-switching");
      }, 160);
    }
  }

  showcaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-showcase-id");
      if (targetId) switchHeroShowcase(targetId);
    });
  });

  if (showcaseVisualTrigger) {
    showcaseVisualTrigger.addEventListener("click", () => openProjectModal(activeShowcaseId));
    showcaseVisualTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(activeShowcaseId);
      }
    });
  }

  // Navbar scroll background solidifier + GPU Scroll Progress Bar (rAF throttled)
  const navbar = document.querySelector(".navbar");
  const scrollProgress = document.getElementById("scroll-progress");
  let scrollTicking = false;

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    if (scrollY > 30) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    scrollTicking = false;
  };

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  // Active Section Scroll Spy for Navbar
  const navLinkItems = document.querySelectorAll(".nav-link[href^='#']");
  const observedSections = document.querySelectorAll("main > section[id]");
  if (navLinkItems.length && observedSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = `#${entry.target.id}`;
          navLinkItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === activeId);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  // Project Category Filter with Empty-State Handling (R-27)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const emptyState = document.getElementById("projects-empty-state");
  const resetFilterBtn = document.getElementById("projects-reset-filter");

  const applyFilter = (filterValue) => {
    filterBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-filter") === filterValue));

    let visibleCount = 0;
    projectCards.forEach(card => {
      const cardCategory = card.getAttribute("data-category");
      if (filterValue === "all" || cardCategory === filterValue) {
        visibleCount++;
        card.style.display = "flex";
        requestAnimationFrame(() => {
          card.style.opacity = "";
          card.style.transform = "";
        });
      } else {
        card.style.opacity = "0";
        card.style.transform = "translate3d(0, 8px, 0)";
        setTimeout(() => {
          card.style.display = "none";
        }, 160);
      }
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  };

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  resetFilterBtn?.addEventListener("click", () => applyFilter("all"));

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

  // Contact Form Submission Handler (Real mailto: composer + Inline Error State)
  const contactForm = document.getElementById("contact-form");
  const formErrorMsg = document.getElementById("form-error-msg");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("form-name")?.value.trim();
      const email = document.getElementById("form-email")?.value.trim();
      const subject = document.getElementById("form-subject")?.value.trim();
      const message = document.getElementById("form-message")?.value.trim();

      if (!name || !email || !subject || !message) {
        if (formErrorMsg) {
          formErrorMsg.textContent = translations[currentLang].form_error_fill;
          formErrorMsg.hidden = false;
        }
        showToast(translations[currentLang].form_error_fill, "error");
        return;
      }

      if (formErrorMsg) {
        formErrorMsg.textContent = "";
        formErrorMsg.hidden = true;
      }

      const recipient = "emfaisal.work@gmail.com";
      const emailSubject = `[Portfolio] ${subject} - ${name}`;
      const emailBody = `Halo Faisal,\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

      window.location.href = mailtoUrl;
      showToast(translations[currentLang].toast_sent);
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
