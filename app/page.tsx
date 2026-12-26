
"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Menu, X, GraduationCap,
  Code2, Users, Network, MapPin, Linkedin, Instagram,
  Github, Quote, Layers3, Sparkles
} from "lucide-react";

const projects = [
  {
    number: "01", type: "DIGITAL TRANSFORMATION",
    title: "Sistem Persuratan Digital",
    description: "Pengembangan alur administrasi surat yang lebih tertata: pencatatan, disposisi, verifikasi, finalisasi, dan pengarsipan dokumen.",
    tags: ["Administrasi", "Otomasi", "Google Workspace"],
    icon: Layers3
  },
  {
    number: "02", type: "EDUCATION TECHNOLOGY",
    title: "Ekosistem Digital Sekolah",
    description: "Gagasan pengembangan layanan digital sekolah dalam satu ekosistem yang modular, terintegrasi, dan berorientasi pada kebutuhan operasional.",
    tags: ["EdTech", "Sistem Informasi", "Digitalisasi"],
    icon: GraduationCap
  },
  {
    number: "03", type: "ORGANIZATIONAL DEVELOPMENT",
    title: "Penguatan Tata Kelola Pendidikan",
    description: "Perumusan kerangka tata kelola, pembagian peran, standar kerja, dan arah pengembangan lembaga pendidikan.",
    tags: ["Kepemimpinan", "Tata Kelola", "Strategi"],
    icon: Network
  }
];

const focus = [
  { icon: GraduationCap, no: "01", title: "Pendidikan", text: "Mendorong lembaga pendidikan yang adaptif, profesional, berkarakter, dan relevan dengan perubahan zaman." },
  { icon: Code2, no: "02", title: "Teknologi", text: "Memanfaatkan teknologi untuk menyederhanakan proses, memperkuat layanan, dan membuka peluang baru." },
  { icon: Users, no: "03", title: "Kepemimpinan", text: "Membangun arah bersama melalui tata kelola yang jelas, komunikasi, kolaborasi, dan keteladanan." },
  { icon: Network, no: "04", title: "Entrepreneurship", text: "Mendorong lahirnya wirausaha, inovasi bisnis, kolaborasi, dan pertumbuhan ekonomi yang berkelanjutan." }
];

const principles = [
  "Integritas", "Kolaborasi", "Inovasi",
  "Profesionalisme", "Humanistik", "Kebermanfaatan"
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Beranda");

  const nav = [
    ["Beranda", "#beranda"],
    ["Tentang", "#tentang"],
    ["Fokus", "#fokus"],
    ["Karya", "#karya"],
    ["Publikasi", "#publikasi"],
    ["Kontak", "#kontak"]
  ];

  const closeMenu = (label: string) => {
    setActive(label);
    setMenuOpen(false);
  };

  return (
    <main>
      <style jsx global>{`
        .brand-logo {
          display: block;
          width: 56px;
          height: 56px;
          object-fit: contain;
          flex-shrink: 0;
          filter: drop-shadow(0 0 13px rgba(0, 160, 255, .35));
        }

        .footer .brand-logo {
          width: 48px;
          height: 48px;
        }

        .portrait-frame {
          position: relative;
          z-index: 2;
          width: min(100%, 430px);
          height: 490px;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          isolation: isolate;
        }

        .portrait-glow {
          position: absolute;
          z-index: -1;
          inset: 12% 5% 8%;
          border-radius: 48% 48% 12% 12%;
          background: radial-gradient(
            ellipse,
            rgba(0, 130, 255, .38),
            rgba(0, 50, 120, .15) 58%,
            transparent 76%
          );
          filter: blur(28px);
        }

        .hero-portrait {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center bottom;
          filter: drop-shadow(0 22px 35px rgba(0,0,0,.48));
        }

        .portrait-caption {
          position: absolute;
          z-index: 3;
          bottom: 12px;
          left: 10px;
          right: 10px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 12px;
          color: #a9d3ff;
          background: rgba(5, 15, 30, .82);
          border: 1px solid rgba(70, 150, 255, .35);
          backdrop-filter: blur(12px);
          font-size: 9px;
          letter-spacing: 1.4px;
        }

        @media (max-width: 680px) {
          .brand-logo {
            width: 46px;
            height: 46px;
          }

          .footer .brand-logo {
            width: 42px;
            height: 42px;
          }

          .portrait-frame {
            width: min(100%, 330px);
            height: 350px;
            margin: 0 auto;
          }

          .portrait-caption {
            bottom: 5px;
            font-size: 8px;
            padding: 9px;
          }
        }
      `}</style>

      <div className="noise" aria-hidden="true" />

      <header className="header">
        <a className="brand" href="#beranda" onClick={() => closeMenu("Beranda")}>
          <img className="brand-logo" src="/logo-RH.png" alt="Logo Rudi Hartono" />
          <span className="brand-name">
            RUDI HARTONO
            <small>PERSONAL PORTFOLIO</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Buka menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => (
            <a
              key={label}
              className={active === label ? "nav-link active" : "nav-link"}
              href={href}
              onClick={() => closeMenu(label)}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#kontak" onClick={() => closeMenu("Kontak")}>
            Mari Terhubung <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section className="hero section-wrap" id="beranda">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              PORTOFOLIO PERSONAL
              <span className="eyebrow-line" />
            </div>

            <p className="hero-kicker">
              Pendidikan <i>·</i> Teknologi <i>·</i> Kepemimpinan <i>·</i> Entrepreneurship
            </p>

            <h1>
              Membangun<br />
              <span className="gradient-text">gagasan.</span><br />
              Menggerakkan<br />
              perubahan<span className="blue-dot">.</span>
            </h1>

            <p className="hero-description">
              Saya <strong>Rudi Hartono</strong>. Saya percaya masa depan
              dibangun melalui pendidikan yang kuat, teknologi yang
              bermakna, kepemimpinan yang bertanggung jawab, dan semangat kolaborasi.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#tentang">
                Jelajahi profil <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#karya">
                Lihat karya <ArrowDown size={16} />
              </a>
            </div>

            <div className="hero-meta">
              <span><MapPin size={14} /> Pontianak, Kalimantan Barat</span>
              <span className="meta-separator" />
              <span>Indonesia</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-glow" />

            <div className="portrait-frame">
              <div className="portrait-glow" />
              <img
                className="hero-portrait"
                src="/Selamat%20Hari%20Jadi_20261211_051505_0000.png"
                alt="Potret Rudi Hartono"
              />
              <div className="portrait-caption">
                <span>RH / 2026</span>
                <span>IDEAS INTO IMPACT</span>
              </div>
            </div>

            <div className="floating-chip chip-top">
              <Sparkles size={14} /> Ideas & Innovation
            </div>
            <div className="floating-chip chip-bottom">
              <span className="chip-dot" /> Building meaningful impact
            </div>
            <div className="visual-index">
              01 — 04 <span>AREAS OF FOCUS</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line" />
        </div>
      </section>

      <section className="intro-section section-wrap" id="tentang">
        <div className="section-label">
          <span>01</span> / TENTANG SAYA
        </div>

        <div className="intro-content">
          <p className="big-statement">
            Bagi saya, <span>kemajuan bukan hanya tentang bergerak lebih cepat,</span>
            tetapi tentang bergerak ke arah yang tepat.
          </p>

          <div className="intro-detail">
            <p>
              Saya menaruh perhatian pada persimpangan antara pendidikan,
              teknologi, kepemimpinan, dan entrepreneurship. Empat bidang ini
              memiliki satu benang merah: membangun manusia, organisasi, dan
              usaha agar mampu bertumbuh serta memberi manfaat.
            </p>
            <p>
              Dalam peran organisasi, pengembangan pendidikan, dan dunia usaha,
              saya berupaya menerjemahkan gagasan menjadi sistem kerja,
              kolaborasi, dan inisiatif yang dapat dijalankan.
            </p>
            <a className="inline-link" href="#fokus">
              Kenali bidang perhatian saya <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="identity-strip">
          <div>
            <span className="strip-label">PERAN ORGANISASI</span>
            <strong>Ketua Yayasan CAKRADIKSA</strong>
            <small>Yayasan Cakrawala Pendidikan Persada</small>
          </div>
          <div>
            <span className="strip-label">LINGKUP PERHATIAN</span>
            <strong>Pendidikan & transformasi digital</strong>
            <small>Pengembangan kelembagaan dan inovasi</small>
          </div>
          <div>
            <span className="strip-label">PERAN KEWIRAUSAHAAN</span>
            <strong>Ketua HIPMI Kabupaten Kubu Raya</strong>
            <small>Pengembangan jejaring dan ekosistem usaha</small>
          </div>
          <div>
            <span className="strip-label">BERBASIS DI</span>
            <strong>Pontianak</strong>
            <small>Kalimantan Barat, Indonesia</small>
          </div>
        </div>
      </section>

      <section className="focus-section section-wrap" id="fokus">
        <div className="section-heading">
          <div>
            <div className="section-label">
              <span>02</span> / BIDANG PERHATIAN
            </div>
            <h2>Empat bidang.<br /><span>Satu arah perubahan.</span></h2>
          </div>
          <p>
            Ruang untuk belajar, merancang, bekerja bersama, dan menciptakan
            dampak yang berkelanjutan.
          </p>
        </div>

        <div className="focus-grid">
          {focus.map((item) => (
            <article className="focus-card" key={item.no}>
              <div className="focus-card-top">
                <span>{item.no} / 04</span>
                <item.icon size={23} strokeWidth={1.5} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="card-arrow"><ArrowUpRight size={17} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="leadership-section">
        <div className="section-wrap leadership-inner">
          <div className="section-label">
            <span>03</span> / KEPEMIMPINAN & PENGABDIAN
          </div>

          <div className="leadership-grid">
            <div>
              <h2>
                Menguatkan institusi.<br />
                <span>Memberdayakan manusia.</span>
              </h2>
            </div>

            <div className="leadership-copy">
              <p className="leadership-highlight">
                Kepemimpinan adalah amanah untuk menghadirkan arah,
                membangun kepercayaan, dan memastikan organisasi terus bertumbuh.
              </p>
              <p>
                Sebagai Ketua Yayasan CAKRADIKSA, perhatian saya tertuju pada
                penguatan tata kelola dan pengembangan satuan pendidikan
                SMP Koperasi, SMA Koperasi, dan SMK Koperasi Pontianak.
              </p>
              <p>
                Fokus pengembangan mencakup profesionalisme, digitalisasi
                sekolah, penguatan karakter, kewirausahaan, serta penguatan
                jiwa kewirausahaan dalam ekosistem pendidikan.
              </p>
              <a className="inline-link" href="#kontak">
                Buka ruang kolaborasi <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="principles">
            <span className="strip-label">NILAI YANG DIPEGANG</span>
            <div>
              {principles.map((p) => (
                <span className="principle-pill" key={p}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="work-section section-wrap" id="karya">
        <div className="section-heading">
          <div>
            <div className="section-label">
              <span>04</span> / PORTOFOLIO KARYA
            </div>
            <h2>Gagasan menjadi<br /><span>inisiatif nyata.</span></h2>
          </div>
          <p>
            Beberapa area proyek dan inisiatif yang merepresentasikan minat
            saya pada pengembangan sistem, layanan, dan organisasi.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-icon">
                <project.icon size={25} strokeWidth={1.4} />
              </div>
              <div className="project-main">
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
              <span className="project-arrow"><ArrowUpRight size={21} /></span>
            </article>
          ))}
        </div>

        <p className="project-note">
          <span>CATATAN</span> Portofolio ini memuat area inisiatif dan
          pengembangan. Detail implementasi, status, dan hasil proyek dapat
          diperbarui sesuai dokumentasi yang tersedia.
        </p>
      </section>

      <section className="publication-section" id="publikasi">
        <div className="section-wrap publication-inner">
          <div className="publication-left">
            <div className="section-label">
              <span>05</span> / PUBLIKASI & PEMIKIRAN
            </div>
            <h2>Gagasan perlu<br /><span>dibagikan.</span></h2>
            <p>
              Ruang untuk mencatat pemikiran, pengalaman, dan perspektif
              tentang pendidikan, teknologi, kepemimpinan, dan entrepreneurship.
            </p>
            <a className="button button-outline" href="https://opini.rudielbugizi.my.id">
              Kunjungi ruang opini <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="publication-card">
            <Quote size={30} className="quote-icon" />
            <p className="quote-text">
              Jabatan adalah amanah, kepemimpinan adalah pengabdian,
              dan kontribusi adalah warisan.
            </p>
            <div className="quote-author">
              <span className="quote-avatar">RH</span>
              <span>
                <strong>Rudi Hartono</strong>
                <small>Catatan tentang kepemimpinan</small>
              </span>
            </div>
            <div className="quote-index">THOUGHT / 001</div>
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="kontak">
        <div className="section-label">
          <span>06</span> / KONTAK & KOLABORASI
        </div>

        <div className="contact-grid">
          <div>
            <h2>Mari ciptakan<br /><span>sesuatu yang berarti.</span></h2>
            <p>
              Terbuka untuk percakapan, pertukaran gagasan, kolaborasi
              pendidikan, inovasi teknologi, dan pengembangan organisasi.
            </p>
          </div>

          <div className="contact-panel">
            <span className="strip-label">MULAI PERCAKAPAN</span>
            <a className="contact-email" href="mailto:halo@rudielbugizi.my.id">
              Kirim pesan <ArrowUpRight size={20} />
            </a>
            <div className="contact-divider" />
            <div className="contact-location">
              <MapPin size={16} />
              <span>
                Pontianak, Kalimantan Barat<br />
                <small>Indonesia</small>
              </span>
            </div>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={17} /></a>
              <a href="#" aria-label="GitHub"><Github size={17} /></a>
            </div>
            <p className="contact-hint">
              Perbarui alamat email dan tautan media sosial sesuai akun resmi Anda.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#beranda">
          <img className="brand-logo" src="/logo-RH.png" alt="Logo Rudi Hartono" />
          <span className="brand-name">
            RUDI HARTONO
            <small>PERSONAL PORTFOLIO</small>
          </span>
        </a>

        <span className="footer-copy">
          © {new Date().getFullYear()} Rudi Hartono. Dibangun dengan gagasan dan tujuan.
        </span>

        <a className="back-top" href="#beranda">
          KEMBALI KE ATAS <ArrowUpRight size={14} />
        </a>
      </footer>
    </main>
  );
}
