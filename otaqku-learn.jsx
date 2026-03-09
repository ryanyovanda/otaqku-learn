import { useState, useEffect, useRef } from "react";

/* ─── Fonts ─────────────────────────────────────────────────────────── */
const _fl = document.createElement("link");
_fl.rel = "stylesheet";
_fl.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap";
document.head.appendChild(_fl);

/* ─── Design tokens ─────────────────────────────────────────────────── */
const T = {
  bg:       "#F4F6FA",
  surface:  "#FFFFFF",
  raised:   "#F8FAFC",
  border:   "#E8EDF6",
  borderHi: "#C8D5EC",
  text:     "#1A2340",
  textMd:   "#4A5878",
  textSm:   "#8A9BB8",
  blue:     "#4A90D9",  blueLt:  "#E8F2FC",  blueMid: "#B8D4F4",
  green:    "#2E9E52",  greenLt: "#E0F5E9",
  red:      "#E05A45",  redLt:   "#FEF0EE",
  gold:     "#D4A017",  goldLt:  "#FDF4D0",
  purple:   "#7C5CBF",  purpleLt:"#F0EBFF",
  navy:     "#1A2340",
  sans: "'Outfit', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
};
const SH = {
  xs:    "0 1px 3px rgba(26,35,64,0.06)",
  sm:    "0 2px 8px rgba(26,35,64,0.08), 0 1px 3px rgba(26,35,64,0.05)",
  md:    "0 4px 16px rgba(26,35,64,0.10), 0 2px 6px rgba(26,35,64,0.06)",
  lg:    "0 8px 28px rgba(26,35,64,0.12)",
  inset: "inset 0 2px 4px rgba(26,35,64,0.06)",
  blue:  "0 4px 16px rgba(74,144,217,0.30)",
  green: "0 4px 16px rgba(46,158,82,0.28)",
  gold:  "0 4px 16px rgba(212,160,23,0.28)",
};

/* ─── Helpers ────────────────────────────────────────────────────────── */
// LAI percentile → tier
function laiTier(p) {
  if (p >= 81) return { label: "Sangat Unggul", color: T.blue,   bg: T.blueLt  };
  if (p >= 61) return { label: "Unggul",        color: T.green,  bg: T.greenLt };
  if (p >= 41) return { label: "Median",        color: T.gold,   bg: T.goldLt  };
  return              { label: "Perlu Perhatian",color: T.red,    bg: T.redLt   };
}
function useAnim(target, delay = 0) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      let c = 0;
      const id = setInterval(() => { c = Math.min(c + 2, target); setV(c); if (c >= target) clearInterval(id); }, 14);
      return () => clearInterval(id);
    }, delay);
    return () => clearTimeout(t);
  }, [target]);
  return v;
}

/* ══════════════════════════════════════════════════════════════════════
   SAMPLE DATA — Rafi, 14 tahun
══════════════════════════════════════════════════════════════════════ */
const CHILD = { name: "Rafi Athallah", age: 14, grade: "Kelas 9 SMP", school: "SMP Negeri 3 Bandung", scanDate: "12 Jan 2025" };

const LAI_SCORE = 72; // overall percentile

/* ══════════════════════════════════════════════════════════════════════
   MINAT BAKAT — field/major recommendations derived from LAI profile
   Logic: dominant clusters → top 3 jurusan with fit score & reasoning
══════════════════════════════════════════════════════════════════════ */
const MINAT_BAKAT = {
  dominant: ["Spasial Visual (88)", "Logika & Angka (82)", "Mengingat (85)"],
  archetype: { label: "Visual-Logical Thinker", icon: "🔭", color: "#7C5CBF" },

  jurusan: [
    {
      rank: 1,
      name: "Teknik Arsitektur",
      category: "Teknik & Desain",
      icon: "🏛️",
      fit: 94,
      color: "#4A90D9",
      why: "Kombinasi Spasial Visual (88) + Logika Angka (82) adalah profil klasik arsitek. Rafi mampu membayangkan struktur 3D sekaligus menghitung proporsi dan beban secara logis.",
      skills: ["Desain 3D", "Kalkulasi Struktur", "Estetika Ruang"],
      uni: ["ITB", "UI", "ITS"],
    },
    {
      rank: 2,
      name: "Teknik Informatika / Ilmu Komputer",
      category: "Teknologi",
      icon: "💻",
      fit: 91,
      color: "#2E9E52",
      why: "Logika Angka (82) + kemampuan memori kuat (85) = kombinasi ideal untuk pemrograman dan algoritma. Berpikir visual juga membantu dalam UI/UX dan data visualization.",
      skills: ["Problem Solving", "Algoritma", "Sistem & Pola"],
      uni: ["UI", "ITB", "Binus"],
    },
    {
      rank: 3,
      name: "Desain Komunikasi Visual",
      category: "Seni & Desain",
      icon: "🎨",
      fit: 87,
      color: "#D4A017",
      why: "Spasial Visual (88) yang sangat tinggi ditambah kemampuan ekspresi bahasa (67) mendukung karier di DKV. Rafi punya kemampuan langka: berpikir visual sekaligus logis.",
      skills: ["Kreativitas Visual", "Storytelling", "Layout & Komposisi"],
      uni: ["ITB", "UPH", "Binus"],
    },
    {
      rank: 4,
      name: "Matematika / Statistika",
      category: "Sains",
      icon: "📐",
      fit: 82,
      color: "#7C5CBF",
      why: "Logika Angka (82) di atas rata-rata populasi menunjukkan kemampuan abstraksi matematis. Cocok jika Rafi tertarik pada pola dan sistem daripada aplikasi langsung.",
      skills: ["Abstraksi", "Analisis Pola", "Pembuktian Logis"],
      uni: ["UI", "IPB", "ITB"],
    },
    {
      rank: 5,
      name: "Teknik Sipil",
      category: "Teknik",
      icon: "🏗️",
      fit: 79,
      color: "#4A90D9",
      why: "Spasial (88) + Logika (82) + kemampuan melaksanakan tugas (62) mendukung profil insinyur sipil yang perlu membaca gambar teknis sekaligus mengelola proyek nyata.",
      skills: ["Gambar Teknik", "Kalkulasi Beban", "Manajemen Proyek"],
      uni: ["ITB", "UI", "UGM"],
    },
  ],

  karier: [
    { label: "Software Engineer",    icon: "👨‍💻", fit: 90 },
    { label: "Arsitek",              icon: "🏛️",  fit: 94 },
    { label: "Data Scientist",       icon: "📊",  fit: 85 },
    { label: "UI/UX Designer",       icon: "🎨",  fit: 82 },
    { label: "Game Developer",       icon: "🎮",  fit: 88 },
    { label: "Research Engineer",    icon: "🔬",  fit: 80 },
  ],

  notFit: [
    { name: "Kedokteran Umum", reason: "Membutuhkan kekuatan auditori & kinestetik yang saat ini masih berkembang (51–74)" },
    { name: "Hukum", reason: "Berat pada kemampuan verbal-argumentatif; profil Rafi lebih kuat di domain visual-logis" },
  ],
};



const LAI_CLUSTERS = [
  {
    id: "core", label: "Kemampuan Berpikir Inti", icon: "🧠", color: T.blue, bg: T.blueLt,
    desc: "Fondasi kognitif untuk belajar efektif",
    items: [
      { name: "Berpikir & Memutuskan",       score: 78 },
      { name: "Mempertahankan Atensi",        score: 55 },
      { name: "Mengingat",                    score: 85 },
      { name: "Melaksanakan Tugas Belajar",   score: 62 },
      { name: "Menahan Dorongan Spontan",     score: 48 },
    ],
  },
  {
    id: "affective", label: "Kesiapan Emosional & Mental", icon: "💚", color: T.green, bg: T.greenLt,
    desc: "Stabilitas emosi sebagai fondasi belajar",
    items: [
      { name: "Mengelola Pikiran & Emosi", score: 61 },
      { name: "Mengelola Stres",           score: 44 },
    ],
  },
  {
    id: "learning", label: "Gaya Belajar & Kecerdasan", icon: "✨", color: T.purple, bg: T.purpleLt,
    desc: "Cara unik otak memproses informasi",
    items: [
      { name: "Memahami Perkataan",    score: 70 },
      { name: "Ekspresi Bahasa",       score: 67 },
      { name: "Logika Angka & Pola",   score: 82 },
      { name: "Kecerdasan Naturalis",  score: 59 },
      { name: "Spasial & Visual",      score: 88 },
      { name: "Auditori",              score: 51 },
      { name: "Kinestetik",            score: 74 },
    ],
  },
  {
    id: "social", label: "Relasi Sosial & Diri Sendiri", icon: "🤝", color: T.gold, bg: T.goldLt,
    desc: "Kemampuan memahami diri dan orang lain",
    items: [
      { name: "Peka terhadap Perasaan",   score: 66 },
      { name: "Berhubungan dengan Orang", score: 73 },
      { name: "Bekerja Mandiri",          score: 57 },
    ],
  },
];

/* ══════════════════════════════════════════════════════════════════════
   PSIKOMETRI — SDQ-inspired 10Q behavioral screening
══════════════════════════════════════════════════════════════════════ */
const PSIKO_Q = [
  { id:"p1",  cat:"emotional", q:"Rafi sering merasa khawatir atau cemas tentang banyak hal.", who:"parent" },
  { id:"p2",  cat:"conduct",   q:"Rafi mudah marah dan sering kehilangan kesabaran.", who:"parent" },
  { id:"p3",  cat:"attention", q:"Rafi sulit berkonsentrasi, pikirannya mudah teralihkan.", who:"parent" },
  { id:"p4",  cat:"peer",      q:"Rafi lebih suka bermain sendiri daripada dengan teman sebaya.", who:"parent" },
  { id:"p5",  cat:"prosocial", q:"Rafi sering membantu jika ada orang lain yang terluka atau sakit.", who:"parent" },
  { id:"p6",  cat:"emotional", q:"Saya sering merasa sedih atau tidak bahagia.", who:"child" },
  { id:"p7",  cat:"attention", q:"Saya bisa mengerjakan tugas sekolah sampai selesai tanpa banyak diingatkan.", who:"child" },
  { id:"p8",  cat:"conduct",   q:"Saya mudah berteman dengan orang baru.", who:"child" },
  { id:"p9",  cat:"selfconcept",q:"Saya merasa cukup pintar untuk mengatasi pelajaran di sekolah.", who:"child" },
  { id:"p10", cat:"selfconcept",q:"Ada pelajaran tertentu yang membuat saya merasa tidak mampu.", who:"child" },
];
const PSIKO_OPTS = ["Tidak Benar", "Agak Benar", "Benar"];

/* ══════════════════════════════════════════════════════════════════════
   SELF-GUIDED TRAINING DATA
══════════════════════════════════════════════════════════════════════ */
const TRAINING_PLAN = [
  {
    week: 1, focus: "Fokus & Atensi", targetScore: "BQ Atensi: 55→65",
    color: T.blue, bg: T.blueLt,
    days: [
      { day: "Sen", title: "Pomodoro Pertama",      done: true,  duration: "15 mnt", type: "Teknik Belajar" },
      { day: "Sel", title: "Jurnal Gangguan Fokus",  done: true,  duration: "10 mnt", type: "Refleksi" },
      { day: "Rab", title: "Single-tasking drill",   done: false, duration: "20 mnt", type: "Latihan" },
      { day: "Kam", title: "Review & Evaluasi",      done: false, duration: "10 mnt", type: "Refleksi" },
      { day: "Jum", title: "Terapkan di Belajar",    done: false, duration: "25 mnt", type: "Praktek" },
    ],
  },
  {
    week: 2, focus: "Mengelola Stres", targetScore: "Stres: 44→55",
    color: T.green, bg: T.greenLt,
    days: [
      { day: "Sen", title: "Latihan Napas 4-7-8",    done: false, duration: "10 mnt", type: "Mindfulness" },
      { day: "Sel", title: "Identifikasi Stresor",    done: false, duration: "15 mnt", type: "Refleksi" },
      { day: "Rab", title: "Body Scan Exercise",      done: false, duration: "15 mnt", type: "Mindfulness" },
      { day: "Kam", title: "Reframing Pikiran",       done: false, duration: "20 mnt", type: "Kognitif" },
      { day: "Jum", title: "Evaluasi Minggu Ini",     done: false, duration: "10 mnt", type: "Refleksi" },
    ],
  },
  {
    week: 3, focus: "Kekuatan: Spasial & Logika", targetScore: "Maksimalkan 82–88",
    color: T.purple, bg: T.purpleLt,
    days: [
      { day: "Sen", title: "Mind Mapping Visual",     done: false, duration: "20 mnt", type: "Strategi Belajar" },
      { day: "Sel", title: "Diagram & Infografis",    done: false, duration: "20 mnt", type: "Kreasi" },
      { day: "Rab", title: "Logika Puzzle",           done: false, duration: "15 mnt", type: "Latihan" },
      { day: "Kam", title: "Konversi Catatan→Visual", done: false, duration: "25 mnt", type: "Praktek" },
      { day: "Jum", title: "Presentasi ke Ortu",      done: false, duration: "15 mnt", type: "Komunikasi" },
    ],
  },
];

const TODAY_EXERCISE = {
  title: "Single-Tasking Drill",
  desc: "Pilih satu tugas sekolah. Matikan semua notifikasi. Kerjakan selama 20 menit penuh tanpa berpindah ke hal lain. Catat berapa kali pikiranmu teralihkan.",
  duration: "20 menit",
  target: "Melatih Atensi (skor: 55)",
  color: T.blue,
  steps: [
    "Pilih 1 tugas spesifik (misal: halaman 34–36 Matematika)",
    "Taruh HP terbalik / aktifkan mode fokus",
    "Mulai timer 20 menit",
    "Setiap kali terganggu, buat tanda '/' di kertas",
    "Setelah selesai: hitung tanda & catat perasaanmu",
  ],
  reflection: "Berapa kali kamu terganggu? Apa yang biasanya mengalihkan perhatianmu?",
};

/* ══════════════════════════════════════════════════════════════════════
   COACHING DATA
══════════════════════════════════════════════════════════════════════ */
const COACH = {
  name: "Dra. Sari Wulandari, M.Psi., Psikolog",
  title: "Psikolog Klinis & Educational Coach",
  photo: "SW",
  exp: "12 tahun",
  focus: ["Anak & Remaja", "Learning Difficulties", "Anxiety Management"],
  rating: 4.9,
  sessions: 340,
};

const SESSION_SLOTS = [
  { date: "Senin, 20 Jan", time: "14:00–15:00", available: true  },
  { date: "Rabu, 22 Jan",  time: "10:00–11:00", available: true  },
  { date: "Rabu, 22 Jan",  time: "15:00–16:00", available: false },
  { date: "Jumat, 24 Jan", time: "13:00–14:00", available: true  },
  { date: "Sabtu, 25 Jan", time: "09:00–10:00", available: true  },
];

/* ══════════════════════════════════════════════════════════════════════
   ONE-PAGER DATA — written by Psikolog
══════════════════════════════════════════════════════════════════════ */
const ONE_PAGER = {
  writtenBy: "Dra. Sari Wulandari, M.Psi., Psikolog",
  writtenDate: "17 Jan 2025",
  reviewedScan: true,
  reviewedPsiko: true,

  profil: `Rafi adalah pemikir visual-logis yang bekerja paling efektif ketika informasi disajikan dalam bentuk diagram, pola, atau struktur spatial. Kapasitas memorinya sangat kuat (persentil 85) dan kemampuan logika angkanya berada di atas rata-rata populasi (persentil 82) — ini adalah kekuatan genuine yang perlu terus didukung.

Yang perlu mendapat perhatian lebih adalah kapasitas atensi berkelanjutan (persentil 55) dan manajemen stres (persentil 44). Kombinasi ini menciptakan pola yang cukup khas: Rafi mampu memahami materi dengan cepat, namun mudah kehilangan fokus sebelum tugas selesai — terutama saat tekanan meningkat menjelang ujian.

Hasil psikometri menambahkan dimensi penting: Rafi menilai dirinya kurang mampu dalam beberapa mata pelajaran tertentu, meskipun data scan menunjukkan kapasitas kognitif yang memadai. Gap antara self-perception dan kemampuan aktual ini adalah area prioritas dalam pendampingan.`,

  priorities: [
    {
      rank: 1, icon: "🎯", color: T.red,
      title: "Bangun strategi atensi yang konkret",
      why: "Atensi 55 + stres 44 adalah kombinasi yang saling memperburuk. Ini yang paling berdampak langsung pada nilai akademik.",
      timeframe: "2–4 minggu pertama",
    },
    {
      rank: 2, icon: "💭", color: T.gold,
      title: "Perbaiki self-concept akademik",
      why: "Rafi meremehkan kemampuannya sendiri. Tanpa ini diperbaiki, intervensi kognitif apapun akan direspon dengan resistensi.",
      timeframe: "Paralel dengan prioritas 1",
    },
    {
      rank: 3, icon: "⚡", color: T.blue,
      title: "Kanalkan kekuatan spasial-logis ke strategi belajar",
      why: "Spasial 88 + Logika 82 adalah kombinasi langka. Mengubah gaya belajar ke visual-based akan melipatgandakan efisiensi belajarnya.",
      timeframe: "Mulai minggu ke-3",
    },
  ],

  recommendations: {
    parent: [
      "Hindari kalimat 'kamu pasti bisa' tanpa konteks — Rafi butuh bukti konkret, bukan penyemangat abstrak",
      "Batasi sesi belajar 25 menit, lalu istirahat aktif 5 menit — jangan paksa belajar marathon",
      "Buat lingkungan belajar dengan gangguan minimal: HP di luar kamar saat belajar",
    ],
    teacher: [
      "Gunakan diagram, peta konsep, dan tabel saat menjelaskan — Rafi belajar 3× lebih cepat lewat visual",
      "Saat Rafi tampak 'lost' di kelas, kemungkinan besar bukan tidak mengerti — tapi fokusnya sudah berpindah",
      "Berikan tugas yang terbagi jadi langkah-langkah kecil daripada instruksi panjang sekaligus",
    ],
    child: [
      "Ubah catatanmu menjadi mind map atau gambar — ini cara otakmu bekerja paling optimal",
      "Sebelum belajar, tulis 1 hal spesifik yang ingin kamu selesaikan hari ini",
      "Kalau merasa stres atau tidak bisa fokus: 3 napas dalam dulu, baru mulai lagi",
    ],
  },

  clinicalNote: "Tidak ditemukan indikasi kondisi klinis yang memerlukan intervensi medis. Pola yang teridentifikasi merespons baik terhadap coaching behavioral dan modifikasi strategi belajar.",
  referralNeeded: false,
};

/* ══════════════════════════════════════════════════════════════════════
   ONBOARDING GATE — 3 questions
══════════════════════════════════════════════════════════════════════ */
function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ who: "", goal: "", challenge: "" });
  const [vis, setVis] = useState(true);

  const slide = fn => { setVis(false); setTimeout(() => { fn(); setVis(true); }, 200); };

  const steps = [
    {
      q: "Siapa yang menggunakan laporan ini?",
      hint: "Ini membantu kami menyesuaikan tampilan dan bahasa yang digunakan.",
      field: "who",
      opts: [
        { v: "parent", label: "Orang Tua", sub: "Saya ingin memahami profil belajar anak saya", icon: "👨‍👩‍👧" },
        { v: "child",  label: "Siswa Sendiri", sub: "Saya ingin memahami cara belajar saya", icon: "🧑‍🎓" },
        { v: "teacher",label: "Guru / Konselor", sub: "Saya mendampingi siswa ini", icon: "👩‍🏫" },
      ],
    },
    {
      q: "Apa tujuan utama dari profiling ini?",
      field: "goal",
      opts: [
        { v: "academic",  label: "Meningkatkan prestasi akademik", icon: "📚" },
        { v: "college",   label: "Persiapan masuk perguruan tinggi", icon: "🎓" },
        { v: "career",    label: "Eksplorasi minat & karier", icon: "🧭" },
        { v: "wellbeing", label: "Keseimbangan belajar & emosi", icon: "🌱" },
      ],
    },
    {
      q: "Apa tantangan terbesar yang dirasakan saat ini?",
      hint: "Boleh pilih lebih dari satu yang paling terasa.",
      field: "challenge",
      opts: [
        { v: "focus",   label: "Sulit fokus & konsentrasi", icon: "🎯" },
        { v: "stress",  label: "Stres & tekanan belajar", icon: "😰" },
        { v: "method",  label: "Tidak tahu cara belajar yang efektif", icon: "❓" },
        { v: "conf",    label: "Kurang percaya diri akademik", icon: "💭" },
      ],
    },
  ];

  const s = steps[step];
  const val = data[s.field];

  return (
    <div style={{ background: T.bg, minHeight: "100vh", maxWidth: 420, margin: "0 auto", display: "flex", flexDirection: "column", fontFamily: T.sans }}>
      {/* header */}
      <div style={{ background: T.surface, padding: "18px 20px 14px", borderBottom: `1px solid ${T.border}`, boxShadow: SH.sm }}>
        <div style={{ fontSize: 9, color: T.blue, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.16em", marginBottom: 3 }}>OTAQKU LEARN</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: T.text, letterSpacing: "-0.02em" }}>Profil Minat Bakat</div>
        {/* progress dots */}
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          {steps.map((_, i) => (
            <div key={i} style={{ height: 5, flex: i === step ? 2 : 1, borderRadius: 99, background: i <= step ? T.blue : T.border, transition: "all 0.3s", boxShadow: i === step ? SH.blue : "none" }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
          <span style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono }}>Langkah {step + 1} dari {steps.length}</span>
          <span style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono }}>~1 menit</span>
        </div>
      </div>

      {/* question */}
      <div style={{ flex: 1, padding: "24px 20px 0", opacity: vis ? 1 : 0, transform: vis ? "translateX(0)" : "translateX(20px)", transition: "all 0.2s" }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: T.text, lineHeight: 1.35, letterSpacing: "-0.02em", marginBottom: s.hint ? 8 : 24 }}>{s.q}</div>
        {s.hint && <div style={{ fontSize: 12, color: T.textSm, marginBottom: 20, lineHeight: 1.6 }}>{s.hint}</div>}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {s.opts.map(opt => {
            const sel = val === opt.v;
            return (
              <div key={opt.v} onClick={() => setData(d => ({ ...d, [s.field]: opt.v }))} style={{
                padding: "14px 16px", borderRadius: 16, cursor: "pointer",
                background: sel ? T.blue : T.surface,
                border: `2px solid ${sel ? T.blue : T.border}`,
                boxShadow: sel ? SH.blue : SH.xs,
                display: "flex", alignItems: "center", gap: 14,
                transition: "all 0.18s",
              }}>
                <span style={{ fontSize: 22 }}>{opt.icon}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: sel ? "#fff" : T.text }}>{opt.label}</div>
                  {opt.sub && <div style={{ fontSize: 11.5, color: sel ? "rgba(255,255,255,0.8)" : T.textSm, marginTop: 2 }}>{opt.sub}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* nav */}
      <div style={{ padding: "20px 20px 36px", display: "flex", gap: 10 }}>
        {step > 0 && (
          <button onClick={() => slide(() => setStep(i => i - 1))} style={{ width: 48, height: 48, borderRadius: 14, border: `2px solid ${T.border}`, background: T.surface, cursor: "pointer", fontSize: 18, color: T.textMd, boxShadow: SH.xs }}>←</button>
        )}
        <button
          onClick={() => { if (!val) return; if (step < steps.length - 1) slide(() => setStep(i => i + 1)); else onDone(data); }}
          disabled={!val}
          style={{ flex: 1, height: 48, borderRadius: 14, border: "none", background: val ? T.blue : T.border, color: val ? "#fff" : T.textSm, fontWeight: 700, fontSize: 14, cursor: val ? "pointer" : "not-allowed", fontFamily: T.sans, boxShadow: val ? SH.blue : "none", transition: "all 0.2s" }}>
          {step === steps.length - 1 ? "Lihat Hasil Scan →" : "Lanjut →"}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   SHARED COMPONENTS
══════════════════════════════════════════════════════════════════════ */
function PercentileBar({ score, color, delay = 0 }) {
  const v = useAnim(score, delay);
  const tier = laiTier(score);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: tier.color, fontFamily: T.mono }}>{v}</span>
        <span style={{ fontSize: 9.5, color: tier.color, background: tier.bg, borderRadius: 99, padding: "2px 8px", fontFamily: T.mono, fontWeight: 600 }}>{tier.label}</span>
      </div>
      <div style={{ height: 6, background: T.border, borderRadius: 99, overflow: "hidden", boxShadow: SH.inset }}>
        <div style={{ width: `${v}%`, height: "100%", background: color, borderRadius: 99, transition: `width 1s cubic-bezier(.4,0,.2,1) ${delay}ms` }} />
      </div>
    </div>
  );
}

function SectionLabel({ text, sub }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.14em" }}>{text}</div>
      {sub && <div style={{ fontSize: 12, color: T.textMd, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{ background: T.surface, borderRadius: 20, padding: 18, boxShadow: SH.sm, border: `1px solid ${T.border}`, ...style }}>
      {children}
    </div>
  );
}

function PillBadge({ label, color, bg }) {
  return (
    <span style={{ background: bg || color + "18", color, border: `1px solid ${color}30`, borderRadius: 99, padding: "3px 10px", fontSize: 10, fontWeight: 600, fontFamily: T.mono }}>
      {label}
    </span>
  );
}


/* ── Minat Bakat Section component ─────────────────────────────────── */
function MinatBakatSection() {
  const [expanded, setExpanded] = useState(null);
  const [view, setView] = useState("jurusan"); // jurusan | karier

  return (
    <div style={{ marginBottom: 22 }}>
      {/* section header */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.14em" }}>REKOMENDASI MINAT BAKAT</div>
        <div style={{ fontSize: 13, color: T.textMd, marginTop: 3 }}>Berdasarkan profil otak Rafi secara keseluruhan</div>
      </div>

      {/* archetype chip */}
      <div style={{
        background: MINAT_BAKAT.archetype.color + "14",
        border: `1px solid ${MINAT_BAKAT.archetype.color}30`,
        borderRadius: 14, padding: "12px 16px", marginBottom: 14,
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <span style={{ fontSize: 28 }}>{MINAT_BAKAT.archetype.icon}</span>
        <div>
          <div style={{ fontSize: 9.5, color: MINAT_BAKAT.archetype.color, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.1em" }}>TIPE BERPIKIR DOMINAN</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: T.text, letterSpacing: "-0.01em" }}>{MINAT_BAKAT.archetype.label}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 6 }}>
            {MINAT_BAKAT.dominant.map(d => (
              <span key={d} style={{ background: MINAT_BAKAT.archetype.color + "18", color: MINAT_BAKAT.archetype.color, borderRadius: 99, padding: "2px 9px", fontSize: 9.5, fontFamily: T.mono, fontWeight: 600 }}>{d}</span>
            ))}
          </div>
        </div>
      </div>

      {/* jurusan / karier toggle */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
        {[{ id: "jurusan", label: "🎓 Jurusan" }, { id: "karier", label: "💼 Karier" }].map(v => (
          <button key={v.id} onClick={() => setView(v.id)} style={{
            flex: 1, padding: "8px 0", borderRadius: 12, border: `1px solid ${view === v.id ? T.blue : T.border}`,
            background: view === v.id ? T.blue : T.raised,
            color: view === v.id ? "#fff" : T.textMd,
            fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: T.sans,
            boxShadow: view === v.id ? SH.blue : SH.xs, transition: "all 0.2s",
          }}>{v.label}</button>
        ))}
      </div>

      {/* ── JURUSAN view ── */}
      {view === "jurusan" && (
        <div>
          {MINAT_BAKAT.jurusan.map((j, i) => {
            const isOpen = expanded === i;
            return (
              <div key={i} onClick={() => setExpanded(isOpen ? null : i)} style={{
                background: T.surface, borderRadius: 18, marginBottom: 10, overflow: "hidden",
                border: `2px solid ${isOpen ? j.color + "55" : i === 0 ? j.color + "33" : T.border}`,
                boxShadow: isOpen ? SH.md : i === 0 ? SH.sm : SH.xs,
                transition: "all 0.22s", cursor: "pointer",
              }}>
                {/* row */}
                <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                  {/* rank bubble */}
                  <div style={{
                    width: 36, height: 36, borderRadius: 12, flexShrink: 0,
                    background: i === 0 ? j.color : T.raised,
                    border: `2px solid ${i === 0 ? j.color : T.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: i === 0 ? `0 4px 12px ${j.color}44` : "none",
                  }}>
                    <span style={{ fontSize: i === 0 ? 18 : 16 }}>{i === 0 ? j.icon : `#${j.rank}`}</span>
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                      {i === 0 && <span style={{ fontSize: 8.5, background: j.color, color: "#fff", borderRadius: 99, padding: "2px 7px", fontFamily: T.mono, fontWeight: 700 }}>PALING COCOK</span>}
                      <span style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono }}>{j.category}</span>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: T.text, letterSpacing: "-0.01em" }}>{j.name}</div>
                  </div>

                  {/* fit score */}
                  <div style={{ textAlign: "center", flexShrink: 0 }}>
                    <div style={{ fontSize: 20, fontWeight: 900, color: j.color, fontFamily: T.mono, lineHeight: 1 }}>{j.fit}%</div>
                    <div style={{ fontSize: 8.5, color: T.textSm, fontFamily: T.mono }}>kecocokan</div>
                  </div>
                </div>

                {/* fit bar */}
                <div style={{ margin: "0 16px 12px" }}>
                  <div style={{ height: 5, background: T.border, borderRadius: 99, overflow: "hidden", boxShadow: SH.inset }}>
                    <div style={{ width: `${j.fit}%`, height: "100%", background: j.color, borderRadius: 99 }} />
                  </div>
                </div>

                {/* expanded detail */}
                {isOpen && (
                  <div style={{ margin: "0 16px 16px", paddingTop: 12, borderTop: `1px solid ${T.border}` }}>
                    {/* why */}
                    <div style={{ fontSize: 9, color: j.color, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.1em", marginBottom: 6 }}>MENGAPA COCOK?</div>
                    <p style={{ fontSize: 12.5, color: T.text, lineHeight: 1.75, margin: "0 0 14px" }}>{j.why}</p>

                    {/* skills */}
                    <div style={{ fontSize: 9, color: T.textSm, fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.1em", marginBottom: 8 }}>KEMAMPUAN YANG DIPAKAI</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                      {j.skills.map(sk => (
                        <span key={sk} style={{ background: j.color + "14", color: j.color, borderRadius: 99, padding: "4px 10px", fontSize: 10.5, fontFamily: T.mono, fontWeight: 600 }}>{sk}</span>
                      ))}
                    </div>

                    {/* uni suggestions */}
                    <div style={{ fontSize: 9, color: T.textSm, fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.1em", marginBottom: 8 }}>UNIVERSITAS YANG DIREKOMENDASIKAN</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {j.uni.map(u => (
                        <span key={u} style={{ background: T.raised, border: `1px solid ${T.border}`, borderRadius: 10, padding: "5px 10px", fontSize: 11, fontFamily: T.mono, fontWeight: 600, color: T.textMd }}>{u}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Not a fit section */}
          <div style={{ marginTop: 6, background: T.raised, border: `1px solid ${T.border}`, borderRadius: 16, padding: "14px 16px" }}>
            <div style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.12em", marginBottom: 10 }}>KURANG COCOK SAAT INI</div>
            {MINAT_BAKAT.notFit.map((nf, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: i < MINAT_BAKAT.notFit.length - 1 ? 10 : 0 }}>
                <span style={{ color: T.red, fontSize: 14, flexShrink: 0, marginTop: 1 }}>✕</span>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: T.textMd }}>{nf.name}</div>
                  <div style={{ fontSize: 11, color: T.textSm, marginTop: 2, lineHeight: 1.5 }}>{nf.reason}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 10, fontSize: 10.5, color: T.textSm, fontStyle: "italic", lineHeight: 1.6 }}>
              ℹ️ "Kurang cocok saat ini" tidak berarti tidak bisa — hanya butuh usaha ekstra. Dengan coaching, area-area ini bisa berkembang.
            </div>
          </div>
        </div>
      )}

      {/* ── KARIER view ── */}
      {view === "karier" && (
        <div>
          <div style={{ fontSize: 12, color: T.textMd, lineHeight: 1.65, marginBottom: 16 }}>
            Karier berikut paling selaras dengan profil kognitif Rafi — berdasarkan dominansi kecerdasan spasial-logis dan kapasitas memori tinggi.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {MINAT_BAKAT.karier.map((k, i) => (
              <Card key={i} style={{ padding: "14px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 26, marginBottom: 6 }}>{k.icon}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: T.text, marginBottom: 6, lineHeight: 1.3 }}>{k.label}</div>
                {/* fit bar mini */}
                <div style={{ height: 4, background: T.border, borderRadius: 99, marginBottom: 4, overflow: "hidden" }}>
                  <div style={{ width: `${k.fit}%`, height: "100%", background: k.fit >= 90 ? T.blue : k.fit >= 85 ? T.green : T.gold, borderRadius: 99 }} />
                </div>
                <div style={{ fontSize: 10, color: T.textSm, fontFamily: T.mono }}>{k.fit}% cocok</div>
              </Card>
            ))}
          </div>
          <div style={{ marginTop: 14, background: T.blueLt, border: `1px solid ${T.blueMid}`, borderRadius: 14, padding: "12px 14px" }}>
            <div style={{ fontSize: 11.5, color: T.text, lineHeight: 1.7 }}>
              💡 Rekomendasi karier ini bersifat <strong>indikatif</strong> — perlu dikonfirmasi lebih lanjut dalam sesi coaching bersama Psikolog untuk mempertimbangkan faktor motivasi, lingkungan, dan nilai hidup Rafi.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   TAB 1 — DASHBOARD (LAI Overview)
══════════════════════════════════════════════════════════════════════ */
function TabDashboard() {
  const [openCluster, setOpenCluster] = useState(null);
  const laiAnim = useAnim(LAI_SCORE, 300);
  const tier = laiTier(LAI_SCORE);

  // Radar-like SVG for LAI visual
  const RADAR_R = 70, RADAR_CX = 88, RADAR_CY = 88;
  const [radarP, setRadarP] = useState(0);
  useEffect(() => { setTimeout(() => setRadarP(1), 500); }, []);
  const clusterAvgs = LAI_CLUSTERS.map(c => ({ ...c, avg: Math.round(c.items.reduce((a, b) => a + b.score, 0) / c.items.length) }));
  const angle = i => (i / clusterAvgs.length) * 2 * Math.PI - Math.PI / 2;
  const pt = (i, r) => ({ x: RADAR_CX + r * Math.cos(angle(i)), y: RADAR_CY + r * Math.sin(angle(i)) });
  const shape = clusterAvgs.map((c, i) => { const p = pt(i, (c.avg / 100) * RADAR_R * radarP); return `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`; }).join(" ") + " Z";
  const gridLevels = [0.33, 0.66, 1];

  return (
    <div style={{ paddingTop: 20 }}>

      {/* child info strip */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${T.blue}, #6BAEE8)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: SH.blue, flexShrink: 0 }}>
          <span style={{ fontSize: 18, fontWeight: 900, color: "#fff", fontFamily: T.mono }}>RA</span>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, color: T.text, letterSpacing: "-0.01em" }}>{CHILD.name}</div>
          <div style={{ fontSize: 10.5, color: T.textSm, fontFamily: T.mono }}>{CHILD.grade} · {CHILD.school}</div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <PillBadge label="Scan Selesai" color={T.green} />
          <div style={{ fontSize: 9, color: T.textSm, fontFamily: T.mono, marginTop: 3 }}>{CHILD.scanDate}</div>
        </div>
      </div>

      {/* LAI Hero */}
      <Card style={{ marginBottom: 14, background: `linear-gradient(135deg, ${T.navy} 0%, #2E4080 100%)`, border: "none", boxShadow: SH.lg }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.14em", marginBottom: 4 }}>LEARNING AGILITY INDEX</div>
            <div style={{ fontSize: 64, fontWeight: 900, color: "#fff", lineHeight: 1, letterSpacing: "-0.04em" }}>{laiAnim}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>persentil</div>
            <div style={{ background: tier.bg, color: tier.color, borderRadius: 99, padding: "4px 14px", fontSize: 11, fontWeight: 700, fontFamily: T.mono, marginTop: 8, display: "inline-block" }}>{tier.label}</div>
          </div>
          {/* radar */}
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <svg width={176} height={176} viewBox="0 0 176 176">
              {gridLevels.map((lv, li) => (
                <polygon key={li}
                  points={clusterAvgs.map((_, i) => { const p = pt(i, RADAR_R * lv); return `${p.x},${p.y}`; }).join(" ")}
                  fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={1} />
              ))}
              {clusterAvgs.map((_, i) => { const p = pt(i, RADAR_R); return <line key={i} x1={RADAR_CX} y1={RADAR_CY} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.1)" strokeWidth={1} />; })}
              <path d={shape} fill="rgba(74,144,217,0.35)" stroke="#4A90D9" strokeWidth={2} style={{ transition: "all 1.2s cubic-bezier(.4,0,.2,1)" }} />
              {clusterAvgs.map((c, i) => {
                const p = pt(i, (c.avg / 100) * RADAR_R * radarP);
                const lp = pt(i, RADAR_R + 14);
                return (
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r={4} fill={c.color} stroke="#fff" strokeWidth={1.5} style={{ transition: "all 1.2s" }} />
                    <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.75)" fontSize="9" fontFamily={T.mono}>{c.icon}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
        {/* bottom description */}
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 11.5, color: "rgba(255,255,255,0.7)", lineHeight: 1.65 }}>
          Persentil {LAI_SCORE} menunjukkan Rafi berada di atas <strong style={{ color: "#fff" }}>{LAI_SCORE}%</strong> siswa dalam kelompok usia yang sama.
        </div>
      </Card>

      {/* Minat Bakat Recommendations */}
      <MinatBakatSection />

      {/* 4 cluster cards */}
      <SectionLabel text="4 KATEGORI KEMAMPUAN" sub="Tap tiap kategori untuk detail" />

      {LAI_CLUSTERS.map((cluster, ci) => {
        const avg = Math.round(cluster.items.reduce((a, b) => a + b.score, 0) / cluster.items.length);
        const isOpen = openCluster === cluster.id;
        const t = laiTier(avg);
        return (
          <div key={cluster.id} onClick={() => setOpenCluster(isOpen ? null : cluster.id)} style={{
            background: T.surface, borderRadius: 18, marginBottom: 10, overflow: "hidden",
            border: `1px solid ${isOpen ? cluster.color + "44" : T.border}`,
            boxShadow: isOpen ? SH.md : SH.xs, transition: "all 0.25s", cursor: "pointer",
          }}>
            {/* header */}
            <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: cluster.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{cluster.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: T.text, letterSpacing: "-0.01em" }}>{cluster.label}</div>
                <div style={{ fontSize: 10.5, color: T.textSm, marginTop: 2 }}>{cluster.desc}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: cluster.color, fontFamily: T.mono, lineHeight: 1 }}>{avg}</div>
                <PillBadge label={t.label} color={t.color} />
              </div>
            </div>

            {/* expanded: item bars */}
            {isOpen && (
              <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${T.border}` }}>
                <div style={{ paddingTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
                  {cluster.items.map((item, ii) => (
                    <div key={item.name}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 11.5, color: T.textMd, fontFamily: T.sans }}>{item.name}</span>
                      </div>
                      <PercentileBar score={item.score} color={cluster.color} delay={ii * 80} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Status cards row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 6, marginBottom: 4 }}>
        <Card style={{ padding: 14 }}>
          <div style={{ fontSize: 18 }}>📋</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: T.text, marginTop: 6, marginBottom: 2 }}>Psikometri</div>
          <PillBadge label="Belum dimulai" color={T.gold} />
        </Card>
        <Card style={{ padding: 14 }}>
          <div style={{ fontSize: 18 }}>📄</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: T.text, marginTop: 6, marginBottom: 2 }}>One-Pager</div>
          <PillBadge label="Menunggu" color={T.textSm} />
        </Card>
      </div>

    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   TAB 2 — PSIKOMETRI
══════════════════════════════════════════════════════════════════════ */
function TabPsikometri() {
  const [phase, setPhase] = useState("intro"); // intro | parent | child | done
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [vis, setVis] = useState(true);

  const parentQs = PSIKO_Q.filter(q => q.who === "parent");
  const childQs  = PSIKO_Q.filter(q => q.who === "child");
  const activeQs = phase === "parent" ? parentQs : childQs;
  const q = activeQs[qIdx];
  const totalDone = Object.keys(answers).length;
  const totalQ = PSIKO_Q.length;

  const slide = fn => { setVis(false); setTimeout(() => { fn(); setVis(true); }, 180); };

  const goNext = () => {
    if (qIdx < activeQs.length - 1) {
      slide(() => setQIdx(i => i + 1));
    } else if (phase === "parent") {
      slide(() => { setPhase("child"); setQIdx(0); });
    } else {
      setPhase("done");
    }
  };
  const goBack = () => {
    if (qIdx > 0) slide(() => setQIdx(i => i - 1));
    else if (phase === "child") slide(() => { setPhase("parent"); setQIdx(parentQs.length - 1); });
  };

  if (phase === "intro") return (
    <div style={{ paddingTop: 20 }}>
      <Card style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 28, marginBottom: 10 }}>📋</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: T.text, letterSpacing: "-0.02em", marginBottom: 8 }}>Psikometri Perilaku</div>
        <p style={{ fontSize: 13, color: T.textMd, lineHeight: 1.7, marginBottom: 16 }}>
          Tes singkat 10 pertanyaan untuk melengkapi data scan otak dengan perspektif perilaku dan emosional. Dibagi dua bagian: untuk <strong>Orang Tua</strong> dan untuk <strong>Rafi sendiri</strong>.
        </p>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {[{ icon: "⏱", text: "~10 menit" }, { icon: "🔒", text: "Rahasia" }, { icon: "🧠", text: "10 pertanyaan" }].map(c => (
            <div key={c.text} style={{ flex: 1, background: T.raised, borderRadius: 12, padding: "10px 8px", textAlign: "center", border: `1px solid ${T.border}` }}>
              <div style={{ fontSize: 18 }}>{c.icon}</div>
              <div style={{ fontSize: 10, color: T.textSm, marginTop: 4, fontFamily: T.mono }}>{c.text}</div>
            </div>
          ))}
        </div>

        {/* two-part explainer */}
        {[
          { who: "Orang Tua", n: parentQs.length, color: T.blue,  bg: T.blueLt,  icon: "👨‍👩‍👧", desc: "Pengamatan Anda sebagai orang tua terhadap perilaku Rafi sehari-hari" },
          { who: "Rafi",      n: childQs.length,  color: T.green, bg: T.greenLt, icon: "🧑‍🎓", desc: "Rafi menjawab sendiri tentang perasaan dan pengalamannya" },
        ].map(p => (
          <div key={p.who} style={{ background: p.bg, borderRadius: 14, padding: "12px 14px", marginBottom: 10, display: "flex", gap: 12 }}>
            <span style={{ fontSize: 22 }}>{p.icon}</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: p.color }}>Bagian {p.who} — {p.n} pertanyaan</div>
              <div style={{ fontSize: 11.5, color: T.textMd, marginTop: 2, lineHeight: 1.5 }}>{p.desc}</div>
            </div>
          </div>
        ))}

        <button onClick={() => setPhase("parent")} style={{ width: "100%", padding: "14px 0", background: T.blue, border: "none", borderRadius: 14, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: T.sans, boxShadow: SH.blue, marginTop: 4 }}>
          Mulai Bagian Orang Tua →
        </button>
      </Card>
    </div>
  );

  if (phase === "done") return (
    <div style={{ paddingTop: 20 }}>
      <Card style={{ textAlign: "center", padding: "32px 20px", marginBottom: 14 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: T.text, letterSpacing: "-0.02em", marginBottom: 8 }}>Psikometri Selesai!</div>
        <p style={{ fontSize: 13, color: T.textMd, lineHeight: 1.7, marginBottom: 20 }}>Terima kasih. Jawaban Anda telah dikirim ke Psikolog kami untuk dianalisis bersama dengan data scan otak Rafi.</p>
        <div style={{ background: T.blueLt, border: `1px solid ${T.blueMid}`, borderRadius: 14, padding: "14px 16px", textAlign: "left", marginBottom: 16 }}>
          <div style={{ fontSize: 9.5, color: T.blue, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 6 }}>SELANJUTNYA</div>
          <div style={{ fontSize: 12.5, color: T.text, lineHeight: 1.7 }}>Psikolog kami, <strong>Dra. Sari Wulandari, M.Psi.</strong>, akan mereview kedua data dan menyiapkan <strong>One-Pager</strong> personal untuk Rafi. Estimasi: <strong>3–5 hari kerja.</strong></div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1, background: T.raised, borderRadius: 12, padding: "12px 8px", textAlign: "center", border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: T.blue, fontFamily: T.mono }}>{totalDone}</div>
            <div style={{ fontSize: 10, color: T.textSm, fontFamily: T.mono }}>Pertanyaan dijawab</div>
          </div>
          <div style={{ flex: 1, background: T.raised, borderRadius: 12, padding: "12px 8px", textAlign: "center", border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: T.green, fontFamily: T.mono }}>3–5</div>
            <div style={{ fontSize: 10, color: T.textSm, fontFamily: T.mono }}>Hari kerja</div>
          </div>
        </div>
      </Card>
    </div>
  );

  // active questionnaire
  const isParent = phase === "parent";
  const accent = isParent ? T.blue : T.green;
  const progress = ((totalDone / totalQ) * 100);

  return (
    <div style={{ paddingTop: 20 }}>
      {/* who is answering */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[{ label: "Orang Tua", active: isParent, color: T.blue }, { label: "Rafi", active: !isParent, color: T.green }].map(p => (
          <div key={p.label} style={{ flex: 1, padding: "8px 12px", borderRadius: 12, background: p.active ? p.color : T.raised, border: `1px solid ${p.active ? p.color : T.border}`, textAlign: "center" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: p.active ? "#fff" : T.textSm }}>{p.label}</span>
          </div>
        ))}
      </div>

      {/* progress */}
      <div style={{ background: T.border, borderRadius: 99, height: 5, marginBottom: 6, boxShadow: SH.inset }}>
        <div style={{ width: `${progress}%`, height: "100%", background: accent, borderRadius: 99, transition: "width 0.4s" }} />
      </div>
      <div style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono, marginBottom: 16, textAlign: "right" }}>{totalDone}/{totalQ} selesai</div>

      {/* question card */}
      <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateX(0)" : "translateX(20px)", transition: "all 0.18s" }}>
        <Card style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 9, color: accent, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.14em", marginBottom: 12 }}>
            PERTANYAAN {qIdx + 1} / {activeQs.length} · {isParent ? "ORANG TUA" : "RAFI SENDIRI"}
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: T.text, lineHeight: 1.5, letterSpacing: "-0.01em", marginBottom: 22 }}>{q.q}</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {PSIKO_OPTS.map((opt, oi) => {
              const sel = answers[q.id] === oi;
              return (
                <div key={opt} onClick={() => setAnswers(a => ({ ...a, [q.id]: oi }))} style={{
                  padding: "13px 16px", borderRadius: 14, cursor: "pointer",
                  background: sel ? accent : T.raised,
                  border: `2px solid ${sel ? accent : T.border}`,
                  boxShadow: sel ? `0 4px 14px ${accent}33` : SH.xs,
                  display: "flex", alignItems: "center", gap: 12,
                  transition: "all 0.18s",
                }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: sel ? "#fff" : T.surface, border: `2px solid ${sel ? "#fff" : T.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {sel && <div style={{ width: 8, height: 8, borderRadius: "50%", background: accent }} />}
                  </div>
                  <span style={{ fontSize: 13.5, fontWeight: sel ? 700 : 500, color: sel ? "#fff" : T.text }}>{opt}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* nav */}
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={goBack} style={{ width: 48, height: 48, borderRadius: 14, border: `2px solid ${T.border}`, background: T.surface, cursor: "pointer", fontSize: 18, color: T.textMd, boxShadow: SH.xs }}>←</button>
        <button onClick={goNext} disabled={answers[q.id] === undefined} style={{
          flex: 1, height: 48, borderRadius: 14, border: "none",
          background: answers[q.id] !== undefined ? accent : T.border,
          color: answers[q.id] !== undefined ? "#fff" : T.textSm,
          fontWeight: 700, fontSize: 14, cursor: answers[q.id] !== undefined ? "pointer" : "not-allowed",
          fontFamily: T.sans, boxShadow: answers[q.id] !== undefined ? `0 4px 16px ${accent}44` : "none",
          transition: "all 0.2s",
        }}>
          {qIdx === activeQs.length - 1 && phase === "child" ? "Selesai ✓" : qIdx === activeQs.length - 1 && phase === "parent" ? "Lanjut ke Bagian Rafi →" : "Lanjut →"}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   TAB 3 — ONE-PAGER (Psikolog's written review)
══════════════════════════════════════════════════════════════════════ */
function TabOnePager() {
  const [section, setSection] = useState("profil");

  return (
    <div style={{ paddingTop: 20 }}>

      {/* Psikolog signature card */}
      <Card style={{ marginBottom: 14, background: `linear-gradient(135deg, #1a2340, #2E4080)`, border: "none" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ width: 46, height: 46, borderRadius: "50%", background: T.purple, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 12px rgba(124,92,191,0.5)" }}>
            <span style={{ fontSize: 16, fontWeight: 900, color: "#fff", fontFamily: T.mono }}>SW</span>
          </div>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#fff" }}>{ONE_PAGER.writtenBy}</div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.65)", marginTop: 1 }}>{COACH.title}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[
            { label: "✓ Scan Reviewed",    active: ONE_PAGER.reviewedScan },
            { label: "✓ Psikometri Reviewed", active: ONE_PAGER.reviewedPsiko },
          ].map(b => (
            <div key={b.label} style={{ background: b.active ? "rgba(46,158,82,0.25)" : "rgba(255,255,255,0.08)", border: `1px solid ${b.active ? "#2E9E52" : "rgba(255,255,255,0.1)"}`, borderRadius: 99, padding: "4px 10px", fontSize: 9.5, color: b.active ? "#7DF4A0" : "rgba(255,255,255,0.5)", fontFamily: T.mono, fontWeight: 600 }}>{b.label}</div>
          ))}
          <div style={{ marginLeft: "auto", fontSize: 9.5, color: "rgba(255,255,255,0.5)", fontFamily: T.mono, paddingTop: 4 }}>{ONE_PAGER.writtenDate}</div>
        </div>
      </Card>

      {/* section nav */}
      <div style={{ display: "flex", gap: 6, marginBottom: 18, overflowX: "auto", scrollbarWidth: "none" }}>
        {[{ id: "profil", label: "Profil" }, { id: "prioritas", label: "Prioritas" }, { id: "rekomendasi", label: "Rekomendasi" }].map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} style={{
            padding: "7px 16px", borderRadius: 99, border: "none", cursor: "pointer", whiteSpace: "nowrap",
            background: section === s.id ? T.blue : T.raised,
            color: section === s.id ? "#fff" : T.textMd,
            fontWeight: section === s.id ? 700 : 500, fontSize: 12.5, fontFamily: T.sans,
            boxShadow: section === s.id ? SH.blue : SH.xs,
            transition: "all 0.2s",
          }}>{s.label}</button>
        ))}
      </div>

      {/* ── Profil section ── */}
      {section === "profil" && (
        <div>
          <SectionLabel text="PROFIL SINGKAT" sub="Interpretasi klinis dari scan + psikometri" />
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 9.5, color: T.blue, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 12 }}>SIAPA RAFI SEBAGAI PELAJAR?</div>
            {ONE_PAGER.profil.split("\n\n").map((para, i) => (
              <p key={i} style={{ fontSize: 13, color: i === 0 ? T.text : T.textMd, lineHeight: 1.8, margin: "0 0 12px", fontWeight: i === 0 ? 500 : 400 }}>{para}</p>
            ))}
          </Card>

          {/* clinical flag */}
          <div style={{ background: T.greenLt, border: `1px solid ${T.green}33`, borderRadius: 14, padding: "12px 14px", display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 14 }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>✅</span>
            <div>
              <div style={{ fontSize: 10, color: T.green, fontFamily: T.mono, fontWeight: 700, marginBottom: 3 }}>CATATAN KLINIS</div>
              <div style={{ fontSize: 12, color: T.text, lineHeight: 1.65 }}>{ONE_PAGER.clinicalNote}</div>
            </div>
          </div>

          {/* key numbers */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[
              { label: "LAI Overall", val: LAI_SCORE, color: T.blue },
              { label: "Kekuatan Tertinggi", val: "88", sub: "Spasial Visual", color: T.green },
              { label: "Area Prioritas", val: "44", sub: "Mengelola Stres", color: T.red },
            ].map(s => (
              <Card key={s.label} style={{ padding: "12px 10px", textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: s.color, fontFamily: T.mono, letterSpacing: "-0.03em" }}>{s.val}</div>
                {s.sub && <div style={{ fontSize: 9, color: s.color, fontFamily: T.mono, fontWeight: 600, marginBottom: 2 }}>{s.sub}</div>}
                <div style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono }}>{s.label}</div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ── Prioritas section ── */}
      {section === "prioritas" && (
        <div>
          <SectionLabel text="TIGA PRIORITAS" sub="Dipilih berdasarkan dampak dan kemudahan intervensi" />
          {ONE_PAGER.priorities.map((p, i) => (
            <Card key={i} style={{ marginBottom: 12, borderLeft: `4px solid ${p.color}` }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: p.color + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 18 }}>{p.icon}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontSize: 9, fontFamily: T.mono, fontWeight: 700, color: p.color, background: p.color + "18", borderRadius: 99, padding: "2px 8px" }}>PRIORITAS {p.rank}</span>
                    <span style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono }}>{p.timeframe}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: T.text, letterSpacing: "-0.01em", marginBottom: 6 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: T.textMd, lineHeight: 1.7 }}>{p.why}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* ── Rekomendasi section ── */}
      {section === "rekomendasi" && (
        <div>
          <SectionLabel text="REKOMENDASI KONKRET" sub="Tindakan spesifik untuk tiga pihak" />
          {[
            { who: "Untuk Orang Tua", icon: "👨‍👩‍👧", color: T.blue,   items: ONE_PAGER.recommendations.parent },
            { who: "Untuk Guru",      icon: "👩‍🏫",  color: T.purple, items: ONE_PAGER.recommendations.teacher },
            { who: "Untuk Rafi",      icon: "🧑‍🎓",  color: T.green,  items: ONE_PAGER.recommendations.child },
          ].map(group => (
            <Card key={group.who} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 20 }}>{group.icon}</span>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: group.color }}>{group.who}</div>
              </div>
              {group.items.map((rec, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: i < group.items.length - 1 ? 12 : 0 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: group.color + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: group.color, fontFamily: T.mono }}>{i + 1}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: T.text, lineHeight: 1.7, flex: 1 }}>{rec}</div>
                </div>
              ))}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   TAB 4 — SELF-GUIDED TRAINING
══════════════════════════════════════════════════════════════════════ */
function TabTraining() {
  const [completedDays, setCompletedDays] = useState({ "0-0": true, "0-1": true });
  const [activeWeek, setActiveWeek] = useState(0);
  const [showExercise, setShowExercise] = useState(false);
  const [streak, setStreak] = useState(2);

  const toggleDay = (wk, di) => {
    const key = `${wk}-${di}`;
    setCompletedDays(p => ({ ...p, [key]: !p[key] }));
  };

  if (showExercise) return (
    <div style={{ paddingTop: 20 }}>
      <button onClick={() => setShowExercise(false)} style={{ background: T.raised, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 14px", fontSize: 12, color: T.textMd, cursor: "pointer", marginBottom: 16, display: "flex", alignItems: "center", gap: 6, fontFamily: T.sans }}>
        ← Kembali
      </button>

      <Card style={{ background: `linear-gradient(135deg, ${TODAY_EXERCISE.color}, ${TODAY_EXERCISE.color}cc)`, border: "none", marginBottom: 14 }}>
        <div style={{ fontSize: 9.5, color: "rgba(255,255,255,0.7)", fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.12em", marginBottom: 6 }}>LATIHAN HARI INI</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: 4 }}>{TODAY_EXERCISE.title}</div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ background: "rgba(255,255,255,0.2)", borderRadius: 99, padding: "3px 10px", fontSize: 10, color: "#fff", fontFamily: T.mono }}>⏱ {TODAY_EXERCISE.duration}</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>{TODAY_EXERCISE.target}</span>
        </div>
      </Card>

      <Card style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 9.5, color: T.blue, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 12 }}>CARA MELAKUKAN</div>
        <p style={{ fontSize: 13, color: T.textMd, lineHeight: 1.7, marginBottom: 16 }}>{TODAY_EXERCISE.desc}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {TODAY_EXERCISE.steps.map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: T.blue, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#fff", fontFamily: T.mono }}>{i + 1}</span>
              </div>
              <div style={{ fontSize: 12.5, color: T.text, lineHeight: 1.65, flex: 1, paddingTop: 2 }}>{step}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ background: T.goldLt, border: `1px solid ${T.gold}44`, marginBottom: 14 }}>
        <div style={{ fontSize: 9.5, color: T.gold, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 8 }}>REFLEKSI SETELAH LATIHAN</div>
        <div style={{ fontSize: 13, color: T.text, lineHeight: 1.7 }}>{TODAY_EXERCISE.reflection}</div>
        <textarea placeholder="Tulis refleksimu di sini..." rows={3}
          style={{ width: "100%", marginTop: 12, borderRadius: 10, border: `2px solid ${T.gold}44`, padding: "10px 12px", fontSize: 12.5, fontFamily: T.sans, background: "#fff", resize: "none", outline: "none", boxSizing: "border-box", color: T.text }} />
      </Card>

      <button onClick={() => { setCompletedDays(p => ({ ...p, "0-2": true })); setStreak(s => s + 1); setShowExercise(false); }}
        style={{ width: "100%", padding: "14px 0", background: T.green, border: "none", borderRadius: 14, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: T.sans, boxShadow: SH.green }}>
        ✓ Tandai Selesai
      </button>
    </div>
  );

  const week = TRAINING_PLAN[activeWeek];
  const doneCount = Object.values(completedDays).filter(Boolean).length;

  return (
    <div style={{ paddingTop: 20 }}>

      {/* streak + progress */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 18 }}>
        {[
          { val: `${streak}🔥`, label: "Hari Streak", color: T.gold,  bg: T.goldLt  },
          { val: doneCount,     label: "Selesai",      color: T.blue,  bg: T.blueLt  },
          { val: "3",           label: "Minggu Total", color: T.green, bg: T.greenLt },
        ].map(s => (
          <Card key={s.label} style={{ padding: "12px 8px", textAlign: "center", background: s.bg, border: `1px solid ${s.color}22` }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: s.color, fontFamily: T.mono }}>{s.val}</div>
            <div style={{ fontSize: 9, color: s.color, fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.04em" }}>{s.label.toUpperCase()}</div>
          </Card>
        ))}
      </div>

      {/* today's exercise CTA */}
      <div onClick={() => setShowExercise(true)} style={{ background: `linear-gradient(135deg, ${T.blue}, #6BAEE8)`, borderRadius: 20, padding: "18px 20px", marginBottom: 18, cursor: "pointer", boxShadow: SH.blue }}>
        <div style={{ fontSize: 9.5, color: "rgba(255,255,255,0.7)", fontFamily: T.mono, fontWeight: 600, letterSpacing: "0.12em", marginBottom: 4 }}>LATIHAN HARI INI</div>
        <div style={{ fontSize: 17, fontWeight: 800, color: "#fff", letterSpacing: "-0.01em", marginBottom: 6 }}>{TODAY_EXERCISE.title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>⏱ {TODAY_EXERCISE.duration} · {TODAY_EXERCISE.target}</span>
          <span style={{ background: "rgba(255,255,255,0.2)", borderRadius: 99, padding: "6px 14px", fontSize: 12, fontWeight: 700, color: "#fff" }}>Mulai →</span>
        </div>
      </div>

      {/* week selector */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {TRAINING_PLAN.map((w, i) => (
          <button key={i} onClick={() => setActiveWeek(i)} style={{
            flex: 1, padding: "8px 6px", borderRadius: 12, border: `1px solid ${i === activeWeek ? w.color : T.border}`,
            background: i === activeWeek ? w.bg : T.raised, cursor: "pointer", fontFamily: T.sans,
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: i === activeWeek ? w.color : T.textSm }}>Minggu {w.week}</div>
            <div style={{ fontSize: 9, color: i === activeWeek ? w.color : T.textSm, marginTop: 2, fontFamily: T.mono }}>{w.focus.split(" ")[0]}</div>
          </button>
        ))}
      </div>

      {/* week detail */}
      <Card style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 9.5, color: week.color, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.1em" }}>MINGGU {week.week}</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: T.text, letterSpacing: "-0.01em" }}>{week.focus}</div>
          </div>
          <PillBadge label={week.targetScore} color={week.color} />
        </div>

        {week.days.map((d, di) => {
          const key = `${activeWeek}-${di}`;
          const done = completedDays[key] || d.done;
          const isToday = activeWeek === 0 && di === 2;
          return (
            <div key={di} onClick={() => toggleDay(activeWeek, di)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 12, marginBottom: 6,
              background: done ? week.bg : isToday ? T.blueLt : T.raised,
              border: `1px solid ${done ? week.color + "40" : isToday ? T.blue + "44" : T.border}`,
              cursor: "pointer", transition: "all 0.2s",
            }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: done ? week.color : T.border, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: done ? "#fff" : T.textSm, fontFamily: T.mono }}>{done ? "✓" : d.day}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: done ? T.textMd : T.text, textDecoration: done ? "line-through" : "none" }}>{d.title}</div>
                <div style={{ fontSize: 10.5, color: T.textSm, marginTop: 2 }}>{d.duration} · {d.type}</div>
              </div>
              {isToday && !done && <span style={{ background: T.blue, color: "#fff", borderRadius: 99, padding: "3px 8px", fontSize: 9, fontFamily: T.mono, fontWeight: 700 }}>HARI INI</span>}
            </div>
          );
        })}
      </Card>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   TAB 5 — COACHING SCHEDULE
══════════════════════════════════════════════════════════════════════ */
function TabCoaching() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [booked, setBooked] = useState(false);
  const [showPrep, setShowPrep] = useState(false);

  if (booked) return (
    <div style={{ paddingTop: 20 }}>
      <Card style={{ textAlign: "center", padding: "28px 20px", marginBottom: 14, background: `linear-gradient(135deg, ${T.navy}, #2E4080)`, border: "none" }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>📅</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", marginBottom: 6 }}>Sesi Terjadwal!</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", marginBottom: 14 }}>{SESSION_SLOTS[selectedSlot].date} · {SESSION_SLOTS[selectedSlot].time}</div>
        <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 14, padding: "12px 16px", marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: T.purple, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "#fff", fontFamily: T.mono }}>SW</div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#fff" }}>{COACH.name}</div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.65)" }}>Sesi Pertama — 60 menit</div>
          </div>
        </div>
        <button onClick={() => setShowPrep(true)} style={{ width: "100%", padding: "13px 0", background: T.blue, border: "none", borderRadius: 14, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: T.sans, boxShadow: SH.blue }}>
          Lihat Persiapan Sesi →
        </button>
      </Card>

      {showPrep && (
        <Card style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 9.5, color: T.blue, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 14 }}>PERSIAPAN SEBELUM SESI</div>
          {[
            { icon: "📄", title: "One-Pager sudah disiapkan", sub: "Dra. Sari akan membawa ringkasan hasil analisis", done: true },
            { icon: "📋", title: "Review hasil psikometri", sub: "Baca kembali jawaban dari tes perilaku", done: false },
            { icon: "✍️", title: "Siapkan 2–3 pertanyaan", sub: "Hal yang paling ingin kamu tanyakan ke psikolog", done: false },
            { icon: "📵", title: "Pastikan koneksi internet stabil", sub: "Sesi dilakukan via video call", done: false },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < 3 ? `1px solid ${T.border}` : "none" }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: item.done ? T.textSm : T.text, textDecoration: item.done ? "line-through" : "none" }}>{item.title}</div>
                <div style={{ fontSize: 11, color: T.textSm, marginTop: 2 }}>{item.sub}</div>
              </div>
              {item.done && <span style={{ color: T.green, fontSize: 18, flexShrink: 0 }}>✓</span>}
            </div>
          ))}
        </Card>
      )}
    </div>
  );

  return (
    <div style={{ paddingTop: 20 }}>

      {/* coach card */}
      <Card style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: `linear-gradient(135deg, ${T.purple}, #9B7ED4)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 14px rgba(124,92,191,0.4)" }}>
            <span style={{ fontSize: 20, fontWeight: 900, color: "#fff", fontFamily: T.mono }}>{COACH.photo}</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: T.text, letterSpacing: "-0.01em", lineHeight: 1.3 }}>{COACH.name}</div>
            <div style={{ fontSize: 11, color: T.textSm, marginTop: 3 }}>{COACH.title}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              {COACH.focus.map(f => <PillBadge key={f} label={f} color={T.purple} />)}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, borderTop: `1px solid ${T.border}`, paddingTop: 14 }}>
          {[
            { val: `⭐ ${COACH.rating}`, label: "Rating" },
            { val: COACH.sessions,       label: "Sesi" },
            { val: COACH.exp,            label: "Pengalaman" },
          ].map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: T.text, fontFamily: T.mono }}>{s.val}</div>
              <div style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* why coaching block */}
      <Card style={{ background: T.blueLt, border: `1px solid ${T.blueMid}`, marginBottom: 18 }}>
        <div style={{ fontSize: 9.5, color: T.blue, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.12em", marginBottom: 8 }}>MENGAPA SESI INI PENTING?</div>
        <p style={{ fontSize: 12.5, color: T.text, lineHeight: 1.75, margin: 0 }}>
          One-Pager Rafi menunjukkan <strong>3 area prioritas</strong> yang merespons paling baik dengan coaching terstruktur — terutama gap antara <strong>self-concept dan kemampuan aktual</strong> yang tidak bisa diatasi lewat latihan mandiri saja.
        </p>
      </Card>

      {/* schedule picker */}
      <SectionLabel text="PILIH JADWAL SESI" sub="Sesi pertama 60 menit via video call" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 18 }}>
        {SESSION_SLOTS.map((slot, i) => {
          const sel = selectedSlot === i;
          return (
            <div key={i} onClick={() => slot.available && setSelectedSlot(i)} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 16,
              background: !slot.available ? T.raised : sel ? T.blue : T.surface,
              border: `2px solid ${!slot.available ? T.border : sel ? T.blue : T.border}`,
              boxShadow: sel ? SH.blue : slot.available ? SH.xs : "none",
              cursor: slot.available ? "pointer" : "not-allowed",
              opacity: slot.available ? 1 : 0.45,
              transition: "all 0.18s",
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: sel ? "rgba(255,255,255,0.2)" : T.raised, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `1px solid ${sel ? "rgba(255,255,255,0.3)" : T.border}` }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: sel ? "#fff" : T.textSm, fontFamily: T.mono }}>{slot.date.split(",")[0].slice(0, 3).toUpperCase()}</span>
                <span style={{ fontSize: 14, fontWeight: 900, color: sel ? "#fff" : T.text, fontFamily: T.mono, lineHeight: 1 }}>{slot.date.split(" ")[1]}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: sel ? "#fff" : T.text }}>{slot.date}</div>
                <div style={{ fontSize: 11.5, color: sel ? "rgba(255,255,255,0.8)" : T.textSm, marginTop: 2 }}>🕐 {slot.time} · 60 menit</div>
              </div>
              {!slot.available && <span style={{ fontSize: 10, color: T.textSm, fontFamily: T.mono }}>PENUH</span>}
              {sel && <span style={{ fontSize: 18 }}>✓</span>}
            </div>
          );
        })}
      </div>

      {/* price + book */}
      {selectedSlot !== null && (
        <Card style={{ marginBottom: 14, border: `1px solid ${T.blue}33` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Sesi Pertama</div>
              <div style={{ fontSize: 10, color: T.textSm, fontFamily: T.mono }}>60 menit · Via video call</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: T.blue, fontFamily: T.mono }}>Rp 450k</div>
              <div style={{ fontSize: 9.5, color: T.textSm, fontFamily: T.mono }}>/ sesi</div>
            </div>
          </div>
          <button onClick={() => setBooked(true)} style={{ width: "100%", padding: "14px 0", background: T.blue, border: "none", borderRadius: 14, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: T.sans, boxShadow: SH.blue }}>
            Konfirmasi Jadwal →
          </button>
          <div style={{ textAlign: "center", marginTop: 10, fontSize: 10.5, color: T.textSm }}>Bisa dibatalkan hingga 24 jam sebelum sesi</div>
        </Card>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════════════════════════════════ */
const TABS = [
  { id: "dashboard",  label: "Dashboard",  icon: "📊" },
  { id: "psikometri", label: "Psikometri", icon: "📋" },
  { id: "onepager",   label: "One-Pager",  icon: "📄" },
  { id: "training",   label: "Latihan",    icon: "🎯" },
  { id: "coaching",   label: "Coaching",   icon: "🧑‍⚕️" },
];

export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [tab, setTab] = useState("dashboard");

  if (!onboarded) return <Onboarding onDone={() => setOnboarded(true)} />;

  const tabComponents = {
    dashboard:  <TabDashboard />,
    psikometri: <TabPsikometri />,
    onepager:   <TabOnePager />,
    training:   <TabTraining />,
    coaching:   <TabCoaching />,
  };

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: T.sans, maxWidth: 420, margin: "0 auto", paddingBottom: 80, color: T.text }}>

      {/* ── HEADER ── */}
      <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "14px 20px 12px", position: "sticky", top: 0, zIndex: 50, boxShadow: SH.sm }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 9, color: T.blue, fontFamily: T.mono, fontWeight: 700, letterSpacing: "0.16em" }}>OTAQKU LEARN</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: T.text, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              {TABS.find(t => t.id === tab)?.label}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${T.blue}, #6BAEE8)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: SH.blue }}>
              <span style={{ fontSize: 13, fontWeight: 900, color: "#fff", fontFamily: T.mono }}>RA</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{ padding: "0 20px" }}>
        {tabComponents[tab]}
      </div>

      {/* ── BOTTOM NAV ── */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 420, background: T.surface,
        borderTop: `1px solid ${T.border}`, padding: "8px 8px 18px",
        display: "flex", justifyContent: "space-around",
        boxShadow: "0 -4px 20px rgba(26,35,64,0.08)",
      }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "6px 4px",
            borderRadius: 12,
            background: tab === t.id ? T.blueLt : "transparent",
            transition: "background 0.2s",
          }}>
            <span style={{ fontSize: 18, filter: tab === t.id ? "none" : "grayscale(50%)" }}>{t.icon}</span>
            <span style={{ fontSize: 8.5, fontWeight: tab === t.id ? 700 : 500, fontFamily: T.mono, letterSpacing: "0.02em", color: tab === t.id ? T.blue : T.textSm }}>{t.label.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
