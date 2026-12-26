"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Menu, X, GraduationCap, Code2, Users,
  Network, MapPin, Linkedin, Instagram, Github, Quote, Layers3,
  Sparkles, Sun, Moon, BookOpen, BriefcaseBusiness, Compass
} from "lucide-react";

const projects = [
  { number: "01", type: "DIGITAL TRANSFORMATION", title: "Sistem Persuratan Digital", description: "Pengembangan alur administrasi surat yang lebih tertata: pencatatan, disposisi, verifikasi, finalisasi, dan pengarsipan dokumen.", tags: ["Administrasi", "Otomasi", "Google Workspace"], icon: Layers3 },
  { number: "02", type: "EDUCATION TECHNOLOGY", title: "Ekosistem Digital Sekolah", description: "Gagasan pengembangan layanan digital sekolah dalam satu ekosistem yang modular, terintegrasi, dan berorientasi pada kebutuhan operasional.", tags: ["EdTech", "Sistem Informasi", "Digitalisasi"], icon: GraduationCap },
  { number: "03", type: "ORGANIZATIONAL DEVELOPMENT", title: "Penguatan Tata Kelola Pendidikan", description: "Perumusan kerangka tata kelola, pembagian peran, standar kerja, dan arah pengembangan lembaga pendidikan.", tags: ["Kepemimpinan", "Tata Kelola", "Strategi"], icon: Network }
];

const focus = [
  { icon: GraduationCap, no: "01", title: "Pendidikan", text: "Mendorong lembaga pendidikan yang adaptif, profesional, berkarakter, dan relevan dengan perubahan zaman.", tone: "cyan" },
  { icon: Code2, no: "02", title: "Teknologi", text: "Memanfaatkan teknologi untuk menyederhanakan proses, memperkuat layanan, dan membuka peluang baru.", tone: "blue" },
  { icon: Users, no: "03", title: "Kepemimpinan", text: "Membangun arah bersama melalui tata kelola yang jelas, komunikasi, kolaborasi, dan keteladanan.", tone: "purple" },
  { icon: Network, no: "04", title: "Entrepreneurship", text: "Mendorong lahirnya wirausaha, inovasi bisnis, kolaborasi, dan pertumbuhan ekonomi yang berkelanjutan.", tone: "amber" }
];

const principles = ["Integritas", "Kolaborasi", "Inovasi", "Profesionalisme", "Humanistik", "Kebermanfaatan"];
const nav = [["Beranda", "#beranda"], ["Tentang", "#tentang"], ["Fokus", "#fokus"], ["Karya", "#karya"], ["Publikasi", "#publikasi"], ["Kontak", "#kontak"]];

type FontSize = "normal" | "large" | "xlarge";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Beranda");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [fontSize, setFontSize] = useState<FontSize>("normal");
  const [opinions, setOpinions] = useState<Array<{ title: string; link: string; date: string; excerpt: string; source: string }>>([]);
  const [opinionsLoading, setOpinionsLoading] = useState(true);

  const increaseFont = () => {
    setFontSize((current) => current === "normal" ? "large" : "xlarge");
  };

  const decreaseFont = () => {
    setFontSize((current) => current === "xlarge" ? "large" : "normal");
  };

  useEffect(() => {
    let cancelled = false;
    fetch("/api/opinions")
      .then((response) => {
        if (!response.ok) throw new Error("Gagal mengambil artikel");
        return response.json();
      })
      .then((data) => { if (!cancelled) setOpinions(data.items ?? []); })
      .catch(() => { if (!cancelled) setOpinions([]); })
      .finally(() => { if (!cancelled) setOpinionsLoading(false); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("rh-theme");
    const savedFont = window.localStorage.getItem("rh-font-size");
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    if (savedFont === "normal" || savedFont === "large" || savedFont === "xlarge") setFontSize(savedFont);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("rh-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
    window.localStorage.setItem("rh-font-size", fontSize);
  }, [fontSize]);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = "Beranda";
      for (const [label, href] of nav) {
        const section = document.querySelector(href);
        if (section && (section as HTMLElement).offsetTop <= marker) current = label;
      }
      setActive(current);
      document.documentElement.style.setProperty("--scroll-progress", `${Math.min(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight), 1)}`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = (label: string) => { setActive(label); setMenuOpen(false); };

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="grid-backdrop" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />

      <header className="header">
        <a className="brand" href="#beranda" onClick={() => closeMenu("Beranda")}>
          <img className="brand-logo" src="/logo-RH.png" alt="Logo Rudi Hartono" />
          <span className="brand-name">RUDI HARTONO<small>PERSONAL PORTFOLIO</small></span>
        </a>
        <div className="header-tools">
          <div className="accessibility-tools" aria-label="Pengaturan tampilan">
            <button className="tool-button theme-button" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"} title={theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              <span className="font-tool-label">{theme === "dark" ? "Terang" : "Gelap"}</span>
            </button>
            <button className="tool-button font-normal" type="button" onClick={() => setFontSize("normal")} aria-pressed={fontSize === "normal"} aria-label="Ukuran huruf normal" title="Kembalikan ukuran huruf ke normal">
              <span className="font-tool-label">Normal</span>
            </button>
            <button className="tool-button font-increase" type="button" onClick={increaseFont} aria-label="Perbesar huruf" title="Perbesar huruf">
              <span className="font-tool-label">+</span>
            </button>
            <button className="tool-button font-decrease" type="button" onClick={decreaseFont} aria-label="Perkecil huruf" title="Perkecil huruf">
              <span className="font-tool-label">−</span>
            </button>
          </div>
          <button className="menu-toggle" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={label} className={active === label ? "nav-link active" : "nav-link"} href={href} onClick={() => closeMenu(label)}>{label}</a>)}
          <a className="nav-cta" href="#kontak" onClick={() => closeMenu("Kontak")}>Mari Terhubung <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="beranda">
        <div className="hero-grid">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="status-dot" /> PORTOFOLIO PERSONAL <span className="eyebrow-line" /></div>
            <p className="hero-kicker">Pendidikan <i>·</i> Teknologi <i>·</i> Kepemimpinan <i>·</i> Entrepreneurship</p>
            <h1>Membangun<br /><span className="gradient-text">gagasan.</span><br />Menggerakkan<br /><span className="gradient-text violet-text">perubahan.</span></h1>
            <p className="hero-description">Saya <strong>Rudi Hartono</strong>. Saya percaya masa depan dibangun melalui pendidikan yang kuat, teknologi yang bermakna, kepemimpinan yang bertanggung jawab, dan semangat kolaborasi.</p>
            <div className="hero-actions"><a className="button button-primary" href="#tentang">Jelajahi profil <ArrowUpRight size={17} /></a><a className="text-link" href="#karya">Lihat karya <ArrowDown size={16} /></a></div>
            <div className="hero-meta"><span><MapPin size={14} /> Pontianak, Kalimantan Barat</span><span className="meta-separator" /><span>Indonesia</span></div>
          </div>
          <div className="hero-visual parallax-scene">
            <div className="hero-halo halo-a" /><div className="hero-halo halo-b" />
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-visual-label"><span className="live-dot" /> IDEAS INTO IMPACT <span>RH / 2026</span></div>
            <div className="portrait-frame"><div className="portrait-glow" /><img className="hero-portrait" src="/Selamat%20Hari%20Jadi_20261211_051505_0000.png" alt="Potret Rudi Hartono" /></div>
            <div className="floating-chip chip-top"><Sparkles size={14} /> Ideas & Innovation</div>
            <div className="floating-chip chip-bottom"><span className="chip-dot" /> Building meaningful impact</div>
            <div className="visual-index">01 — 04 <span>AREAS OF FOCUS</span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /></div>
      </section>

      <section className="bento-section section-wrap" id="tentang">
        <article className="bento-card about-card span-7 reveal">
          <div className="card-topline"><span><i /> 01 / TENTANG SAYA</span><ArrowUpRight size={17} /></div>
          <div className="about-card-content"><div><p className="card-eyebrow">A DIRECTION WITH PURPOSE</p><h2>Bagi saya, kemajuan bukan hanya tentang bergerak lebih cepat, tetapi tentang <span>bergerak ke arah yang tepat.</span></h2><p>Saya menaruh perhatian pada persimpangan antara pendidikan, teknologi, kepemimpinan, dan entrepreneurship. Empat bidang ini memiliki satu benang merah: membangun manusia, organisasi, dan usaha agar mampu bertumbuh serta memberi manfaat.</p><a className="inline-link" href="#fokus">Kenali bidang perhatian saya <ArrowUpRight size={15} /></a></div><div className="about-orb"><Compass size={44} strokeWidth={1.1} /><span>VISION<br />& PURPOSE</span></div></div>
        </article>
        <article className="bento-card identity-card span-5 reveal">
          <div className="card-topline"><span><i /> 02 / IDENTITAS</span><span className="card-index">PROFILE / RH</span></div>
          <div className="identity-main"><div className="identity-emblem">RH<span>.</span></div><h3>Rudi Hartono</h3><p>Pendidikan · Teknologi · Kepemimpinan · Entrepreneurship</p></div>
          <div className="identity-details"><div><span>PERAN ORGANISASI</span><strong>Ketua Yayasan CAKRADIKSA</strong></div><div><span>PERAN KEWIRAUSAHAAN</span><strong>Ketua HIPMI Kabupaten Kubu Raya</strong></div><div><span>BERBASIS DI</span><strong>Pontianak, Kalimantan Barat</strong></div></div>
        </article>
        <article className="bento-card focus-intro span-4 reveal" id="fokus">
          <div className="card-topline"><span><i /> 03 / BIDANG PERHATIAN</span></div><p className="card-eyebrow">FOUR PILLARS</p><h2>Empat bidang.<br /><span>Satu arah perubahan.</span></h2><p>Ruang untuk belajar, merancang, bekerja bersama, dan menciptakan dampak yang berkelanjutan.</p>
          <div className="mini-stat"><strong>04</strong><span>AREA OF<br />FOCUS</span></div>
        </article>
        {focus.map((item) => <article className={`bento-card focus-card tone-${item.tone} span-2 reveal`} key={item.no}><div className="focus-card-top"><span>{item.no} / 04</span><item.icon size={25} strokeWidth={1.5} /></div><h3>{item.title}</h3><p>{item.text}</p><div className="focus-card-glow" /></article>)}
        <article className="bento-card values-card span-4 reveal">
          <div className="card-topline"><span><i /> NILAI YANG DIPEGANG</span><Sparkles size={16} /></div><h3>Prinsip dalam bergerak.</h3><div className="principles">{principles.map((p) => <span className="principle-pill" key={p}>{p}</span>)}</div><div className="values-decoration">INTEGRITY / IMPACT / INNOVATION</div>
        </article>
      </section>

      <section className="leadership-section section-wrap" id="pengabdian">
        <div className="leadership-panel reveal">
          <div className="leadership-copy"><div className="section-label"><span>04</span> / KEPEMIMPINAN & PENGABDIAN</div><p className="card-eyebrow">LEADERSHIP IS A RESPONSIBILITY</p><h2>Menguatkan institusi.<br /><span>Memberdayakan manusia.</span></h2><p className="leadership-highlight">Kepemimpinan adalah amanah untuk menghadirkan arah, membangun kepercayaan, dan memastikan organisasi terus bertumbuh.</p><p>Sebagai Ketua Yayasan CAKRADIKSA, perhatian saya tertuju pada penguatan tata kelola dan pengembangan satuan pendidikan SMP Koperasi, SMA Koperasi, dan SMK Koperasi Pontianak.</p><p>Fokus pengembangan mencakup profesionalisme, digitalisasi sekolah, penguatan karakter, kewirausahaan, serta penguatan jiwa kewirausahaan dalam ekosistem pendidikan.</p><a className="inline-link" href="#kontak">Buka ruang kolaborasi <ArrowUpRight size={15} /></a></div>
          <div className="leadership-visual"><div className="leadership-ring ring-one" /><div className="leadership-ring ring-two" /><div className="leadership-symbol"><BriefcaseBusiness size={62} strokeWidth={1} /><span>LEAD<br />WITH<br />PURPOSE</span></div><div className="leadership-caption">BUILDING INSTITUTIONS<br /><strong>EMPOWERING PEOPLE</strong></div></div>
        </div>
      </section>

      <section className="work-section section-wrap" id="karya">
        <div className="section-heading"><div><div className="section-label"><span>05</span> / PORTOFOLIO KARYA</div><h2>Gagasan menjadi<br /><span>inisiatif nyata.</span></h2></div><p>Beberapa area proyek dan inisiatif yang merepresentasikan minat saya pada pengembangan sistem, layanan, dan organisasi.</p></div>
        <div className="project-bento">
          {projects.map((project) => <article className="bento-card project-card reveal" key={project.number}><div className="card-topline"><span>{project.number} / {project.type}</span><project.icon size={21} /></div><div className="project-visual"><div className="project-visual-grid" /><project.icon size={48} strokeWidth={1} /></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((t) => <span key={t}>{t}</span>)}</div><span className="project-card-arrow"><ArrowUpRight size={18} /></span></article>)}
        </div>
        <p className="project-note"><span>CATATAN</span> Portofolio ini memuat area inisiatif dan pengembangan. Detail implementasi, status, dan hasil proyek dapat diperbarui sesuai dokumentasi yang tersedia.</p>
      </section>

      <section className="publication-section section-wrap" id="publikasi">
        <div className="publication-panel bento-card reveal">
          <div className="publication-copy"><div className="section-label"><span>06</span> / PUBLIKASI & PEMIKIRAN</div><p className="card-eyebrow">IDEAS ARE MEANT TO BE SHARED</p><h2>Gagasan perlu<br /><span>dibagikan.</span></h2><p>Ruang untuk mencatat pemikiran, pengalaman, dan perspektif tentang pendidikan, teknologi, kepemimpinan, dan entrepreneurship.</p><div className="publication-actions"><a className="button button-primary" href="https://elbugizi.blogspot.com" target="_blank" rel="noopener noreferrer">Opini di Blogspot <ArrowUpRight size={16} /></a><a className="button button-outline" href="https://opinirudi.wordpress.com" target="_blank" rel="noopener noreferrer">Opini di WordPress <ArrowUpRight size={16} /></a></div></div>
          <div className="publication-quote"><Quote size={32} /><p>Jabatan adalah amanah, kepemimpinan adalah pengabdian, dan kontribusi adalah warisan.</p><span>— RUDI HARTONO</span><div className="quote-watermark">THOUGHT / 001</div></div>
        </div>
        <div className="opinion-feed">
          <div className="opinion-feed-heading"><div><p className="card-eyebrow">LATEST WRITINGS / RSS FEED</p><h3>Tulisan & opini terbaru<span>.</span></h3></div><span className="feed-live"><i /> DIPERBARUI OTOMATIS</span></div>
          {opinionsLoading ? <p className="feed-message">Memuat tulisan terbaru…</p> : opinions.length > 0 ? (
            <div className="opinion-grid">
              {opinions.slice(0, 6).map((item, index) => (
                <a className={`opinion-card opinion-card-${index + 1}`} href={item.link} target="_blank" rel="noopener noreferrer" key={item.link}>
                  <span className="opinion-source">{item.source}</span>
                  <h4>{item.title}</h4>
                  <p>{item.excerpt}</p>
                  <span className="opinion-meta">{item.date} <b>↗</b></span>
                </a>
              ))}
            </div>
          ) : <p className="feed-message">Tulisan belum dapat dimuat. Anda tetap dapat membaca publikasi melalui Blogspot dan WordPress.</p>}
          <div className="publication-actions feed-links">
            <a className="button button-outline" href="https://elbugizi.blogspot.com" target="_blank" rel="noopener noreferrer">Semua tulisan Blogspot <ArrowUpRight size={16} /></a>
            <a className="button button-outline" href="https://opinirudi.wordpress.com" target="_blank" rel="noopener noreferrer">Semua tulisan WordPress <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="kontak">
        <div className="contact-panel bento-card reveal"><div className="contact-copy"><div className="section-label"><span>07</span> / KONTAK & KOLABORASI</div><p className="card-eyebrow">LET'S CREATE SOMETHING MEANINGFUL</p><h2>Mari ciptakan<br /><span>sesuatu yang berarti.</span></h2><p>Terbuka untuk percakapan, pertukaran gagasan, kolaborasi pendidikan, inovasi teknologi, dan pengembangan organisasi.</p><a className="button button-primary" href="mailto:halo@rudielbugizi.my.id">Kirim pesan <ArrowUpRight size={17} /></a></div>
          <div className="contact-details"><div className="contact-orbit"><MapPin size={30} /></div><span className="strip-label">BERBASIS DI</span><strong>Pontianak, Kalimantan Barat</strong><small>Indonesia</small><div className="social-links"><a href="#" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="#" aria-label="Instagram"><Instagram size={17} /></a><a href="#" aria-label="GitHub"><Github size={17} /></a></div><p className="contact-hint">Perbarui tautan media sosial sesuai akun resmi Anda.</p></div>
        </div>
      </section>

      <footer className="footer section-wrap"><a className="brand footer-brand" href="#beranda"><img className="brand-logo" src="/logo-RH.png" alt="Logo Rudi Hartono" /><span className="brand-name">RUDI HARTONO<small>PERSONAL PORTFOLIO</small></span></a><span className="footer-copy">© {new Date().getFullYear()} Rudi Hartono. Dibangun dengan gagasan dan tujuan.</span><a className="back-top" href="#beranda">KEMBALI KE ATAS <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
