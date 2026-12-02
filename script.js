/* ================= MOBILE NAVBAR & SCROLL SPY ================= */

const header = document.getElementById('header');
const menuToggle = document.getElementById('menu-icon');
const menuIconGlyph = menuToggle.querySelector('i');
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const closeMobileMenu = () => {
    navbar.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuIconGlyph.classList.replace('bx-x', 'bx-menu');
};

menuToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuIconGlyph.classList.toggle('bx-menu', !isOpen);
    menuIconGlyph.classList.toggle('bx-x', isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
});

const handleScroll = () => {
    const scrollY = window.scrollY;
    header.classList.toggle('sticky', scrollY > 40);

    sections.forEach((sec) => {
        const offset = sec.offsetTop - 160;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (scrollY >= offset && scrollY < offset + height) {
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ================= VANILLA TYPING EFFECT ================= */

const typedTarget = document.getElementById('typed-text');
const roles = [
    'Siswa SMKS Krian 1 Sidoarjo',
    'Siswa X RPL 1',
    'Frontend Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const runTyping = () => {
    if (!typedTarget) return;

    const currentRole = roles[roleIndex];
    typedTarget.textContent = currentRole.slice(0, charIndex);

    let delay = isDeleting ? 55 : 95;

    if (!isDeleting && charIndex === currentRole.length) {
        delay = 1400;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
    } else {
        charIndex += isDeleting ? -1 : 1;
    }

    setTimeout(runTyping, delay);
};

runTyping();

/* ================= SCROLL REVEAL (INTERSECTION OBSERVER) ================= */

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
} else {
    revealElements.forEach((el) => el.classList.add('visible'));
}

/* ================= PROJECT MODAL ================= */

const projectData = {
    tanaman1: {
        title: 'Menanam Kangkung: Tugas Ketahanan Pangan Mapel PPLG',
        category: 'PPLG • Ketahanan Pangan',
        image: 'tanaman-1.jpg',
        description:
            'Proyek ketahanan pangan mata pelajaran Pengembangan Perangkat Lunak dan Gim (PPLG) berupa kegiatan budidaya tanaman kangkung, yang menggabungkan proses pembelajaran agrikultur praktis untuk mendukung kemandirian pangan.'
    },
    tanaman2: {
        title: 'Menanam 10 Jenis TOGA: Projek Kesehatan Mandiri dan Lingkungan',
        category: 'Projek Lingkungan • TOGA',
        image: 'tanaman-2.jpg',
        description:
            'Proyek ketahanan pangan dan pemanfaatan lahan sekolah melalui budidaya 10 jenis Tanaman Obat Keluarga (TOGA) pilihan, yang memadukan kegiatan agrikultur praktis dengan penerapan teknologi digital untuk mendukung kesehatan mandiri dan edukasi lingkungan.'
    }
};

const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

const openProject = (projectId) => {
    const project = projectData[projectId];
    if (!project) return;

    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
};

const closeProject = () => {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
};

document.querySelectorAll('.plant-project').forEach((card) => {
    const projectId = card.dataset.project;

    card.addEventListener('click', () => openProject(projectId));
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openProject(projectId);
        }
    });
});

modalClose.addEventListener('click', closeProject);

modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProject();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeProject();
        closeMobileMenu();
    }
});


/* ================= CONTACT FORM VALIDATION ================= */

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            formStatus.textContent =
                'Mohon lengkapi nama, email, subjek, dan pesan terlebih dahulu.';
            formStatus.className = 'form-status error';
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formStatus.textContent = 'Format alamat email belum valid.';
            formStatus.className = 'form-status error';
            return;
        }

        formStatus.textContent =
            `Terima kasih, ${name}! Pesan berhasil divalidasi dan siap dikirim.`;

        formStatus.className = 'form-status success';
        contactForm.reset();
    });
}

/* ================= KODE FILTER SERTIFIKAT ================= */

const filterButtons = document.querySelectorAll('.filter-btn');
const certificateCards = document.querySelectorAll('.certificate-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        certificateCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});


const translations = {
    // NAVIGASI
    "Beranda": "Home",
    "Tentang": "About",
    "Pendidikan": "Education",
    "Keahlian": "Skills",
    "Project": "Projects",
    "Sertifikat": "Certificates",
    "Contact": "Contact",

    // HOME
    "Siswa X RPL 1 • SMK Krian 1 Sidoarjo":
    "Grade 10 Software Engineering Student • SMK Krian 1 Sidoarjo",

    "Halo, Nama Saya": "Hello, My Name Is",
    "Saya Adalah": "I Am",
    "Hubungi Saya": "Contact Me",
    "Download CV": "Download Resume",

    "Saya merupakan siswa SMK Krian 1 Sidoarjo, kelas X, jurusan Rekayasa Perangkat Lunak (RPL). Saya memiliki ketertarikan pada teknologi, game, dan investasi. Sebagai pelajar RPL, saya terus belajar dan mengembangkan kemampuan di bidang teknologi, khususnya dalam membangun website yang modern dan bermanfaat.":
    "I am a Grade 10 student at SMK Krian 1 Sidoarjo, majoring in Software Engineering. I am interested in technology, games, and investing. I continuously learn and develop my technology skills, especially in building modern and useful websites.",

    // ABOUT
    "Tentang Saya": "About Me",
    "Frontend Developer & Tech Enthusiast":
    "Frontend Developer & Tech Enthusiast",

    "Saya adalah pribadi yang disiplin, pekerja keras, dan mandiri. Saya terbiasa berusaha menyelesaikan tugas dan menghadapi masalah dengan kemampuan sendiri sebelum meminta bantuan. Saya percaya bahwa proses belajar, konsistensi, tanggung jawab, dan kemauan untuk terus berkembang adalah kunci mencapai tujuan.":
    "I am a disciplined, hardworking, and independent person. I always try to complete tasks and solve problems independently before asking for help. I believe that learning, consistency, responsibility, and the willingness to grow are the keys to achieving goals.",

    "Saya memiliki cita-cita menjadi pengusaha muda yang sukses dan mencapai kebebasan finansial. Untuk mewujudkannya, saya terus meningkatkan skill, memperbanyak pengalaman, dan memanfaatkan setiap peluang untuk belajar hal baru.":
    "My ambition is to become a successful young entrepreneur and achieve financial independence. To achieve this, I continuously improve my skills, gain experience, and take every opportunity to learn new things.",

    "Fokus": "Focus",
    "Minat": "Interests",
    "Teknologi, Game & Investasi": "Technology, Games & Investing",
    "Web Dev & UI/UX": "Web Development & UI/UX",
    "Lihat Project Saya": "View My Projects",

    // EDUCATION
    "Akademik": "Academic",
    "Pendidikan ": "Education ",
    "Kualifikasi": "Qualifications",

    "Latar belakang pendidikan formal dan kurikulum kejuruan berbasis industri teknologi.":
    "My educational background and vocational curriculum are focused on the technology industry.",

    "Rekayasa Perangkat Lunak (Software Engineering)":
    "Software Engineering",

    "Program kejuruan terakreditasi dengan kurikulum berbasis industri teknologi. Mempelajari rekayasa perangkat lunak modern, perancangan antarmuka pengguna, logika algoritma, dan manajemen basis data.":
    "An accredited vocational program with a technology-industry-based curriculum. Learning modern software engineering, user interface design, algorithmic logic, and database management.",

    "MATA PELAJARAN & KOMPETENSI UTAMA:":
    "MAIN SUBJECTS & CORE COMPETENCIES:",

    "Pemrograman Terstruktur (PT)": "Structured Programming",
    "Pemrograman Berorientasi Objek (PBO)": "Object-Oriented Programming",
    "Pengembangan Perangkat Lunak dan Game (PPLG)": "Software and Game Development",
    "Teknik Jaringan Komputer (TJK)": "Computer Network Engineering",
    "Kecakapan Kerja Dasar (KKD)": "Basic Work Skills",
    "Informatika": "Informatics",

    // SKILLS
    "KEAHLIAN & TOOLS": "SKILLS & TOOLS",
    "Tech Stack & Kompetensi Teknis": "Tech Stack & Technical Skills",
    "Kumpulan bahasa pemrograman, alat kerja, dan teknologi yang sedang saya pelajari.":
    "A collection of programming languages, tools, and technologies that I am currently learning.",

    "Pemula": "Beginner",
    "Dasar": "Basic",
    "4 kompetensi": "4 skills",
    "3 kompetensi": "3 skills",

    // PROJECTS
    "Karya & Tugas Pilihan": "Featured Projects",
    "Menanam Kangkung: Tugas Ketahanan Pangan Mapel PPLG":
    "Water Spinach Planting: Food Security Project",

    "Budidaya kangkung praktis sebagai tugas ketahanan pangan untuk mendukung kemandirian pangan di lingkungan sekolah.":
    "Practical water spinach cultivation as a food security project to support food independence in the school environment.",

    "Menanam 10 Jenis TOGA: Projek Kesehatan Mandiri dan Lingkungan":
    "Planting 10 Medicinal Plants: Health and Environmental Project",

    "Pemanfaatan lahan melalui budidaya 10 Tanaman Obat Keluarga yang dipadukan dengan edukasi digital.":
    "Using available land to cultivate 10 medicinal plants combined with digital education.",

    "Lihat Detail": "View Details",

    // CERTIFICATES
    "Pencapaian Saya": "My Achievements",
    "Penghargaan": "Award",
    "Ajang Porseni": "PORSENI Competition",

    "Meraih Juara 3 dalam cabang olahraga bola voli putra pada kegiatan PORSENI MTs tahun 2025. Penghargaan ini menjadi bukti semangat sportivitas, kerja sama tim, dan kerja keras dalam meraih prestasi..":
    "Achieved 3rd place in the boys' volleyball competition at the 2025 MTs PORSENI event. This achievement reflects sportsmanship, teamwork, and dedication.",

    "Mempelajari dasar pembuatan halaman web menggunakan HTML,meliputi struktur dokumen, tautan, media, tabel,dan formulir.":
    "Learning the basics of building web pages using HTML, including document structure, links, media, tables, and forms.",

    "Mempelajari dasar mengatur tampilan dan desain halaman web menggunakan CSS.":
    "Learning the basics of styling and designing web pages using CSS.",

    "Detail": "Details",

    // CONTACT
    "Terhubung Dengan Saya": "Connect With Me",
    "Mari Berkolaborasi": "Let's Collaborate",

    "Punya ide proyek website, kolaborasi tugas, atau ingin berdiskusi soal teknologi? Hubungi saya lewat formulir atau langsung melalui tautan di bawah ini.":
    "Have a website project idea, want to collaborate on an assignment, or discuss technology? Contact me through the form or directly using the links below.",

    "Terhubung secara profesional": "Connect professionally",
    "Nama Lengkap": "Full Name",
    "Alamat Email": "Email Address",
    "Nomor WhatsApp / HP": "WhatsApp / Phone Number",
    "Subjek Pesan": "Message Subject",
    "Tulis pesan Anda di sini...": "Write your message here...",
    "Kirim Pesan": "Send Message"
};

// Simpan teks asli
const originalTexts = new Map();

function changeLanguage(lang) {

    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {

        if (!originalTexts.has(node)) {
            originalTexts.set(node, node.textContent);
        }

        const original = originalTexts.get(node);
        const cleanText = original.trim().replace(/\s+/g, " ");

        const translated = translations[cleanText];

        if (lang === "en" && translated) {
            node.textContent = translated;
        } else if (lang === "id") {
            node.textContent = original;
        }
    }

    // Terjemahkan placeholder formulir
    document.querySelectorAll("[placeholder]").forEach(el => {
        if (!el.dataset.originalPlaceholder) {
            el.dataset.originalPlaceholder = el.placeholder;
        }

        const original = el.dataset.originalPlaceholder;

        el.placeholder = lang === "en"
            ? (translations[original] || original)
            : original;
    });

    // Tombol bahasa
    document.getElementById("lang-id").classList.toggle(
        "active", lang === "id"
    );

    document.getElementById("lang-en").classList.toggle(
        "active", lang === "en"
    );

    document.documentElement.lang = lang;

    localStorage.setItem("portfolio-language", lang);
}

// Bahasa tersimpan
document.addEventListener("DOMContentLoaded", function() {
    const savedLanguage =
        localStorage.getItem("portfolio-language") || "id";

    changeLanguage(savedLanguage);
});
