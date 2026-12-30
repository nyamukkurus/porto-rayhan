/**
 * main.js - Portfolio Rayhan Maulana, S.T.
 * Fitur:
 * - Filter Kategori Project (All, Cybersecurity, Web Dev, Infrastruktur)
 * - Modal Detail Project Interaktif
 * - Salin Email ke Clipboard & Toast Notification
 * - Mobile Navigation Menu Toggle
 * - Smooth Scrolling & Active Nav Indicator
 * - Form Kontak Interaktif (Feedback Pengiriman)
 */

// Data Lengkap Proyek
const projectsData = [
  {
    id: "proj-1",
    title: "Web Application Vulnerability Assessment — Portal UHAMKA",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Audit",
    badgeColor: "emerald",
    subtitle: "Skripsi Sarjana & Publikasi Jurnal Ilmiah IDEALIS",
    summary: "Pengujian kerentanan pasif dan evaluasi keamanan komprehensif pada portal akademik universitas menggunakan standar NIST SP 800-115 dan OWASP ZAP.",
    tags: ["NIST SP 800-115", "OWASP ZAP", "Vulnerability Assessment", "Jurnal IDEALIS", "Web Security"],
    period: "2024",
    role: "Lead Security Researcher / Penulis Utama",
    description: `
      <p class="mb-3 text-slate-300 leading-relaxed">
        Penelitian ini berfokus pada audit keamanan sistem informasi portal akademik Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA) untuk mengidentifikasi potensi celah kerentanan aplikasi web sebelum dieksploitasi oleh pihak tidak berwenang.
      </p>
      <h4 class="text-emerald-400 font-semibold mb-2 font-mono text-sm tracking-wide uppercase">Metodologi & Standar:</h4>
      <ul class="list-disc list-inside space-y-1.5 text-slate-300 text-sm mb-4">
        <li>Mengacu pada pedoman standar <strong>NIST Special Publication 800-115</strong> (Technical Guide to Information Security Testing and Assessment).</li>
        <li>Melakukan passive scanning dan automated vulnerability inspection menggunakan <strong>OWASP Zed Attack Proxy (ZAP)</strong>.</li>
        <li>Pemetaan risiko keamanan berbasis OWASP Top 10 vulnerabilities (seperti Broken Access Control, Security Misconfiguration, Sensitive Data Exposure).</li>
        <li>Penyusunan laporan remediasi teknis bagi tim pengembang kampus guna penutupan celah keamanan.</li>
      </ul>
      <h4 class="text-emerald-400 font-semibold mb-2 font-mono text-sm tracking-wide uppercase">Publikasi Ilmiah:</h4>
      <p class="text-slate-300 text-sm">
        Hasil penelitian telah berhasil direview dan dipublikasikan secara resmi pada jurnal nasional terakreditasi: <strong>IDEALIS (InDonEsiA journaL Information System)</strong>.
      </p>
    `,
    highlights: [
      "Standar NIST SP 800-115 & OWASP Top 10",
      "Dipublikasikan di Jurnal Nasional IDEALIS",
      "Dokumentasi laporan audit dan rekomendasi patch mitigasi"
    ],
    liveUrl: "https://jom.fti.budiluhur.ac.id/IDEALIS/article/view/3693",
    githubUrl: null
  },
  {
    id: "proj-2",
    title: "Web Security Assessment — Univ. Muhammadiyah Palembang",
    category: "cybersecurity",
    categoryLabel: "Cybersecurity & Audit",
    badgeColor: "emerald",
    subtitle: "Penetration Testing Execution Standard (PTES)",
    summary: "Pengujian keamanan aplikasi web secara sistematis menggunakan metodologi PTES dan Kali Linux untuk menemukan celah sistem informasi kampus.",
    tags: ["Kali Linux", "PTES", "Nmap", "Burp Suite / ZAP", "Penetration Testing"],
    period: "2024",
    role: "Penetration Tester",
    description: `
      <p class="mb-3 text-slate-300 leading-relaxed">
        Melakukan evaluasi keamanan teknis aplikasi web di lingkungan Universitas Muhammadiyah Palembang dengan pendekatan Penetration Testing Execution Standard (PTES).
      </p>
      <h4 class="text-emerald-400 font-semibold mb-2 font-mono text-sm tracking-wide uppercase">Tahapan Pengujian:</h4>
      <ul class="list-disc list-inside space-y-1.5 text-slate-300 text-sm mb-4">
        <li><strong>Pre-engagement Interactions:</strong> Penentuan ruang lingkup (scope of work) dan rules of engagement.</li>
        <li><strong>Intelligence Gathering (Reconnaissance):</strong> Footprinting domain, scanning port, dan enumerasi teknologi sistem menggunakan <strong>Nmap</strong> dan tools OSINT di Kali Linux.</li>
        <li><strong>Threat Modeling & Vulnerability Analysis:</strong> Analisis celah autentikasi, parameter input, dan konfigurasi server.</li>
        <li><strong>Reporting:</strong> Penyusunan executive summary dan technical remediation steps untuk staf IT kampus.</li>
      </ul>
    `,
    highlights: [
      "Implementasi metodologi PTES standar industri",
      "Reconnaissance mendalam dengan Kali Linux & Nmap",
      "Rekomendasi penguatan konfigurasi server & aplikasi"
    ],
    liveUrl: null,
    githubUrl: null
  },
  {
    id: "proj-3",
    title: "SORA — Sistem Informasi Rekap Absensi & Promosi Ekstrakurikuler Robotik",
    category: "webdev",
    categoryLabel: "Web Development",
    badgeColor: "cyan",
    subtitle: "Aplikasi Manajemen Konten & Rekap Absensi Terintegrasi",
    summary: "Aplikasi web manajemen konten dan rekapitulasi absensi berbasis CRUD penuh yang dibangun dengan Laravel, MySQL, dan Tailwind CSS.",
    tags: ["Laravel", "MySQL", "Tailwind CSS", "PHP", "Blade", "Responsive UI"],
    period: "2023 - 2024",
    role: "Full-Stack Developer",
    description: `
      <p class="mb-3 text-slate-300 leading-relaxed">
        <strong>SORA</strong> dirancang untuk menyelesaikan permasalahan pencatatan manual kehadiran anggota ekstrakurikuler robotik sekaligus menjadi sarana branding dan showcase portofolio proyek robotika bagi calon anggota baru.
      </p>
      <h4 class="text-cyan-400 font-semibold mb-2 font-mono text-sm tracking-wide uppercase">Fitur Kunci Sistem:</h4>
      <ul class="list-disc list-inside space-y-1.5 text-slate-300 text-sm mb-4">
        <li>Autentikasi role-based access control (Admin, Instruktur, Anggota).</li>
        <li>Modul pencatatan absensi digital realtime dengan rekapitulasi data otomatis ke format tabel/laporan.</li>
        <li>Content Management System (CMS) untuk publikasi dokumentasi kegiatan, galeri robotik, dan prestasi tim.</li>
        <li>Arsitektur MVC yang bersih dengan Eloquent ORM di Laravel dan styling antarmuka modern yang responsif menggunakan Tailwind CSS.</li>
      </ul>
    `,
    highlights: [
      "Arsitektur MVC terstruktur menggunakan Laravel",
      "Manajemen database relasional MySQL yang teroptimasi",
      "UI modern dan responsif untuk perangkat mobile & desktop"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/nyamukkurus"
  },
  {
    id: "proj-4",
    title: "QHSE Super App & Mutarjim (Open-Source)",
    category: "webdev",
    categoryLabel: "Web Development",
    badgeColor: "cyan",
    subtitle: "Cloud-Native Web Applications & Integrations",
    summary: "Pengembangan aplikasi web open-source di GitHub dengan integrasi Supabase (BaaS), Vercel, Railway, dan layanan transaksional EmailJS.",
    tags: ["Supabase", "Vercel", "Railway", "EmailJS", "JavaScript", "Cloud Deployment"],
    period: "2024",
    role: "Full-Stack / Cloud Integrator",
    description: `
      <p class="mb-3 text-slate-300 leading-relaxed">
        Inisiatif proyek open-source modern yang menggabungkan aplikasi pemantauan mutu & K3 (QHSE Super App) dan aplikasi utilitas terjemahan/teks cerdas (Mutarjim).
      </p>
      <h4 class="text-cyan-400 font-semibold mb-2 font-mono text-sm tracking-wide uppercase">Integrasi Arsitektur Modern:</h4>
      <ul class="list-disc list-inside space-y-1.5 text-slate-300 text-sm mb-4">
        <li><strong>Supabase:</strong> Penyimpanan data realtime, Postgres Database, Row Level Security (RLS), dan manajemen autentikasi pengguna.</li>
        <li><strong>Vercel & Railway:</strong> Continuous Integration / Continuous Deployment (CI/CD) pipelines untuk automasi build dan hosting zero-downtime.</li>
        <li><strong>EmailJS:</strong> Integrasi automasi pengiriman notifikasi email langsung dari sisi antarmuka tanpa perlu server SMTP mandiri yang kompleks.</li>
      </ul>
    `,
    highlights: [
      "Integrasi Backend-as-a-Service (BaaS) Supabase",
      "Automasi CI/CD deployment ke Vercel & Railway",
      "Kode sumber open-source di GitHub"
    ],
    liveUrl: null,
    githubUrl: "https://github.com/nyamukkurus"
  },
  {
    id: "proj-5",
    title: "Infrastruktur CCTV 20 Titik & Ekspansi Wi-Fi Gedung 3 Lantai",
    category: "infrastruktur",
    categoryLabel: "Network & IT Infrastructure",
    badgeColor: "emerald",
    subtitle: "Perancangan Topologi, Penarikan Kabel Terstruktur & NVR Hikvision",
    summary: "Perancangan topologi jaringan, instalasi kabel terstruktur, konfigurasi 20 titik IP Camera/NVR Hikvision, serta ekspansi Wi-Fi gedung 3 lantai tanpa dead zone.",
    tags: ["Hikvision NVR/IPC", "MikroTik", "Structured Cabling", "VLAN", "Wireless Mesh", "CCTV"],
    period: "2023 - 2024",
    role: "Network & Infrastructure Engineer",
    description: `
      <p class="mb-3 text-slate-300 leading-relaxed">
        Proyek implementasi infrastruktur pengawasan video dan jaringan internet terpadu pada gedung 3 lantai guna meningkatkan standar keamanan fisik dan kelancaran operasional kerja harian.
      </p>
      <h4 class="text-emerald-400 font-semibold mb-2 font-mono text-sm tracking-wide uppercase">Ruang Lingkup Pekerjaan:</h4>
      <ul class="list-disc list-inside space-y-1.5 text-slate-300 text-sm mb-4">
        <li><strong>Topologi & Pengkabelan:</strong> Penarikan kabel UTP Cat6 terstruktur rapi dengan perlindungan conduit, patch panel, dan labeling standar industri.</li>
        <li><strong>Sistem Pengawasan CCTV:</strong> Pemasangan dan konfigurasi 20 unit Hikvision IP Cameras terhubung ke Network Video Recorder (NVR) dengan alokasi bandwidth optimal dan konfigurasi remote viewing aman (Hik-Connect / port security).</li>
        <li><strong>Ekspansi Wi-Fi Gedung:</strong> Penempatan Access Point strategis di tiap lantai untuk roaming mulus, minim interferensi, dan zero dead-zone.</li>
        <li><strong>Manajemen Traffic:</strong> Pengaturan segmentasi traffic (VLAN) untuk memisahkan data CCTV, data kantor, dan jaringan tamu (Guest Wi-Fi).</li>
      </ul>
    `,
    highlights: [
      "Instalasi 20 Titik IP Camera Hikvision & NVR",
      "Penataan kabel terstruktur (Cat6) & Rack Management",
      "Cakupan Wi-Fi menyeluruh di 3 lantai tanpa dead zone",
      "Segmentasi jaringan keamanan terisolasi"
    ],
    liveUrl: null,
    githubUrl: null
  },
  {
    id: "proj-6",
    title: "Frontend Web Development — BAZNAS (BAZIS) DKI Jakarta",
    category: "webdev",
    categoryLabel: "Web Development",
    badgeColor: "cyan",
    subtitle: "Pengembangan Antarmuka Web Responsif (Magang)",
    summary: "Pengembangan antarmuka website yang responsif, interaktif, dan ramah pengguna selama masa magang di Badan Amil Zakat Nasional (BAZIS) DKI Jakarta.",
    tags: ["Frontend", "HTML5/CSS3", "JavaScript", "Responsive Design", "BAZNAS DKI"],
    period: "2023",
    role: "Frontend Developer Intern",
    description: `
      <p class="mb-3 text-slate-300 leading-relaxed">
        Mengembangkan dan memelihara antarmuka pengguna pada modul publikasi program, kalkulator zakat, dan visualisasi kegiatan BAZNAS (BAZIS) DKI Jakarta.
      </p>
      <h4 class="text-cyan-400 font-semibold mb-2 font-mono text-sm tracking-wide uppercase">Kontribusi & Tanggung Jawab:</h4>
      <ul class="list-disc list-inside space-y-1.5 text-slate-300 text-sm mb-4">
        <li>Membangun komponen UI yang adaptif di berbagai resolusi layar (mobile, tablet, desktop) untuk memudahkan muzaki mengakses informasi.</li>
        <li>Kolaborasi intensif dengan tim pengembang backend untuk integrasi data API dan efisiensi navigasi pengguna.</li>
        <li>Optimasi kecepatan muat halaman dan kepatuhan terhadap prinsip aksesibilitas web.</li>
      </ul>
    `,
    highlights: [
      "Desain responsif mobile-first untuk ribuan pengguna harian",
      "Kolaborasi tim dalam lingkungan instansi resmi",
      "Penyempurnaan performa loading aset antarmuka"
    ],
    liveUrl: "https://baznasbazisdki.id",
    githubUrl: null
  }
];

// Inisialisasi setelah DOM siap
document.addEventListener("DOMContentLoaded", () => {
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initDownloadCV();
  initTerminal();
  initContactForm();
  initNavbarScroll();
  initMobileMenu();
});

/**
 * Filter Kategori Proyek
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const projectCountSpan = document.getElementById("project-count");
  const searchInput = document.getElementById("project-search");
  let selectedCategory = "all";

  const applyProjectFilters = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    projectCards.forEach(card => {
      const cardCategory = card.getAttribute("data-category") || "";
      const searchableText = card.textContent.toLowerCase();
      const categoryMatches = selectedCategory === "all" || cardCategory === selectedCategory;
      const searchMatches = !query || searchableText.includes(query);

      if (categoryMatches && searchMatches) {
        card.classList.remove("hidden");
        card.style.opacity = "0";
        card.style.transform = "translateY(12px)";
        setTimeout(() => {
          card.style.transition = "opacity 0.3s ease, transform 0.3s ease";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }, 30);
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    if (projectCountSpan) {
      projectCountSpan.textContent = visibleCount;
    }
  };

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = button.getAttribute("data-filter") || "all";

      filterButtons.forEach(btn => {
        btn.classList.remove("active", "bg-emerald-500/20", "text-emerald-300", "border-emerald-500/40");
        btn.classList.add("text-slate-400", "border-slate-800", "hover:border-slate-700");
      });

      button.classList.add("active", "bg-emerald-500/20", "text-emerald-300", "border-emerald-500/40");
      button.classList.remove("text-slate-400", "border-slate-800");
      applyProjectFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyProjectFilters);
  }
}

/**
 * Modal Detail Proyek
 */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const openModalButtons = document.querySelectorAll(".open-modal-btn");

  if (!modal || !modalContent) return;

  openModalButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const projectId = button.getAttribute("data-project-id");
      const project = projectsData.find(p => p.id === projectId);

      if (project) {
        renderModalContent(project);
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        document.body.style.overflow = "hidden";
      }
    });
  });

  const closeModal = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

function renderModalContent(project) {
  const modalBody = document.getElementById("modal-body");
  if (!modalBody) return;

  const tagsHtml = project.tags
    .map(t => `<span class="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-900/90 text-cyan-300 border border-cyan-500/20">${t}</span>`)
    .join(" ");

  const highlightsHtml = project.highlights
    ? `
      <div class="mt-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
        <h5 class="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Poin Penting Implementasi:</h5>
        <ul class="space-y-1.5 text-sm text-slate-300">
          ${project.highlights.map(h => `<li class="flex items-center gap-2"><span class="text-emerald-400 font-bold">✓</span> ${h}</li>`).join("")}
        </ul>
      </div>
    `
    : "";

  const actionLinks = [];
  if (project.liveUrl) {
    actionLinks.push(`
      <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium text-sm transition-colors">
        <span>Kunjungi Tautan / Jurnal</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
      </a>
    `);
  }
  if (project.githubUrl) {
    actionLinks.push(`
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-sm transition-colors">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
        <span>Lihat Source Code</span>
      </a>
    `);
  }

  modalBody.innerHTML = `
    <div class="space-y-4">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <span class="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-${project.badgeColor}-500/20 text-${project.badgeColor}-300 border border-${project.badgeColor}-500/30">
            ${project.categoryLabel}
          </span>
          <span class="text-xs text-slate-400 font-mono">Periode: ${project.period}</span>
          <span class="text-xs text-slate-400 font-mono">• Role: <span class="text-slate-200">${project.role}</span></span>
        </div>
        <h3 class="text-xl md:text-2xl font-bold text-white tracking-tight">${project.title}</h3>
        <p class="text-sm text-cyan-400 font-mono mt-1">${project.subtitle}</p>
      </div>

      <div class="flex flex-wrap gap-1.5 pt-1">
        ${tagsHtml}
      </div>

      <div class="border-t border-slate-800/80 pt-4">
        ${project.description}
        ${highlightsHtml}
      </div>

      ${actionLinks.length > 0 ? `
        <div class="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-800/80">
          ${actionLinks.join("")}
        </div>
      ` : ""}
    </div>
  `;
}

/**
 * Salin Email ke Clipboard dengan Synchronous Fallback & Visual Feedback
 */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll(".btn-copy-email");
  const canonicalEmail = "rayhanmaulanashodri19@gmail.com";

  copyButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const email = canonicalEmail;
      const span = btn.querySelector("span") || btn;
      const originalText = span.textContent;

      const triggerSuccessUI = () => {
        showToast(`Email ${email} berhasil disalin ke clipboard!`, "success");
        span.textContent = "Email Tersalin!";
        btn.classList.add("border-emerald-400", "text-emerald-400");
        setTimeout(() => {
          span.textContent = originalText;
          btn.classList.remove("border-emerald-400", "text-emerald-400");
        }, 2000);
      };

      let copySuccess = false;
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      textarea.style.opacity = "0";
      textarea.setAttribute("readonly", "");
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, 99999);

      try {
        copySuccess = document.execCommand("copy");
      } catch (err) {
        copySuccess = false;
      }
      document.body.removeChild(textarea);

      if (copySuccess) {
        triggerSuccessUI();
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          triggerSuccessUI();
        }).catch(() => {
          showToast(`Email: ${email}`, "info");
        });
      } else {
        showToast(`Email: ${email}`, "info");
      }
    });
  });
}

/**
 * Download CV Toast Notification
 */
function initDownloadCV() {
  const downloadButtons = document.querySelectorAll(".btn-download-cv");
  downloadButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      showToast("Memulai pengunduhan berkas CV Rayhan Maulana, S.T. (PDF)...", "success");
    });
  });
}

/**
 * Interactive Terminal Widget
 */
function initTerminal() {
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const terminalOutput = document.getElementById("terminal-output");
  const shortcuts = document.querySelectorAll(".terminal-shortcut");
  if (!terminalForm || !terminalInput || !terminalOutput) return;

  const commandResponses = {
    help: "Perintah tersedia: help, about, whoami, projects, certs, stack, contact, clear.",
    about: "Rayhan Maulana, S.T. — Junior Penetration Tester, Laravel Web Developer, dan Network/IT Infrastructure Engineer.",
    whoami: "Rayhan Maulana, S.T. (Lulusan S1 Teknik Informatika UHAMKA)",
    projects: "6 proyek: UHAMKA Vulnerability Assessment, Palembang PTES, SORA, QHSE/Mutarjim, CCTV & Wi-Fi, serta BAZNAS DKI.",
    certs: "MTCNA, BNSP Junior TKJ, HCSA-HACE, dan MOS.",
    stack: "Kali Linux, OWASP ZAP, Nmap, Laravel, MySQL, Tailwind CSS, MikroTik, Hikvision.",
    contact: "Email: rayhanmaulanashodri19@gmail.com | Lokasi: Jakarta Barat, DKI Jakarta."
  };

  const appendTerminalLine = (command, response) => {
    const line = document.createElement("div");
    const prompt = document.createElement("span");
    prompt.className = "text-emerald-400 font-bold";
    prompt.textContent = "rayhan@sec-lab:~$ ";
    const commandText = document.createElement("span");
    commandText.className = "text-white";
    commandText.textContent = command;
    const responseText = document.createElement("p");
    responseText.className = "text-slate-400 mt-0.5";
    responseText.textContent = response;
    line.append(prompt, commandText, responseText);
    terminalOutput.appendChild(line);
  };

  const runCommand = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      terminalOutput.innerHTML = "";
      return;
    }

    const response = commandResponses[command];
    appendTerminalLine(command, response || `Perintah "${command}" tidak dikenali. Ketik help untuk daftar perintah.`);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runCommand(terminalInput.value);
    terminalInput.value = "";
  });

  shortcuts.forEach(shortcut => {
    shortcut.addEventListener("click", () => {
      runCommand(shortcut.getAttribute("data-cmd") || "");
      terminalInput.focus();
    });
  });
}

/**
 * Toast Notification Universal
 */
function showToast(message, type = "info") {
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  const isSuccess = type === "success";
  
  toast.className = `pointer-events-auto transform transition-all duration-300 ease-out translate-y-4 opacity-0 flex items-center gap-3 p-4 rounded-xl border shadow-xl backdrop-blur-md ${
    isSuccess 
      ? "bg-slate-900/95 border-emerald-500/40 text-emerald-300 shadow-emerald-950/40" 
      : "bg-slate-900/95 border-cyan-500/40 text-cyan-300 shadow-cyan-950/40"
  }`;

  toast.innerHTML = `
    <span class="flex-shrink-0 text-base font-bold ${isSuccess ? 'text-emerald-400' : 'text-cyan-400'}">
      ${isSuccess ? '✓' : 'ℹ'}
    </span>
    <p class="text-sm font-medium text-slate-200">${message}</p>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove("translate-y-4", "opacity-0");
  }, 20);

  setTimeout(() => {
    toast.classList.add("translate-y-4", "opacity-0");
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3500);
}

/**
 * Form Kontak Interaktif
 */
function initContactForm() {
  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contact-name")?.value.trim();
    const email = document.getElementById("contact-email")?.value.trim();
    const subject = document.getElementById("contact-subject")?.value.trim();
    const message = document.getElementById("contact-message")?.value.trim();
    const submitBtn = document.getElementById("contact-submit-btn");

    if (!name || !email || !message) {
      showToast("Mohon lengkapi Nama, Email, dan Pesan Anda.", "info");
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-slate-950 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
        </svg>
        <span>Mengirim Pesan...</span>
      `;
    }

    setTimeout(() => {
      const mailtoLink = `mailto:rayhanmaulanashodri19@gmail.com?subject=${encodeURIComponent(
        `[Kontak Portofolio] ${subject || "Pertanyaan Kerja Sama"} - ${name}`
      )}&body=${encodeURIComponent(
        `Halo Rayhan Maulana, S.T.,\n\nNama: ${name}\nEmail Pengirim: ${email}\n\nPesan:\n${message}\n\n---\nDikirim melalui form kontak website portofolio.`
      )}`;

      window.location.href = mailtoLink;

      showToast("Membuka aplikasi email Anda untuk mengirim pesan...", "success");

      contactForm.reset();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>Kirim Pesan</span>
          <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        `;
      }
    }, 600);
  });
}

/**
 * Navbar Background Blur & Scroll Spy
 */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("bg-slate-950/90", "backdrop-blur-md", "border-b", "border-slate-800/80", "shadow-lg", "shadow-black/50");
      navbar.classList.remove("bg-transparent");
    } else {
      navbar.classList.remove("bg-slate-950/90", "backdrop-blur-md", "border-b", "border-slate-800/80", "shadow-lg", "shadow-black/50");
      navbar.classList.add("bg-transparent");
    }
  });
}

/**
 * Mobile Navigation Toggle
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".mobile-nav-link");

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", !isExpanded);
    mobileMenu.classList.toggle("hidden");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}
