import { useState } from "react";

const days = [
  {
    id: 0,
    label: "SEN",
    fullName: "Senin",
    type: "push",
    typeLabel: "💪 Push Day",
    typeColor: "#f97316",
    desc: "Dada · Bahu · Trisep",
    duration: "35–40 menit",
    warmup: [
      "Arm circles — 30 detik",
      "Shoulder rolls depan & belakang — 30 detik",
      "Cat-cow stretch — 30 detik",
      "Jumping jacks ringan — 1 menit",
    ],
    exercises: [
      { name: "Push-up Standard", sets: "3 set", reps: "10–12 rep", note: "Fokus kontrol turun perlahan (2 detik)" },
      { name: "Dumbbell Shoulder Press", sets: "3 set", reps: "12 rep", note: "Pakai dumbbell set, pilih beban yang menantang tapi terkontrol" },
      { name: "Dumbbell Lateral Raise", sets: "3 set", reps: "15 rep", note: "Pakai dumbbell 2kg, angkat sampai sejajar bahu" },
      { name: "Floor Chest Fly", sets: "3 set", reps: "12 rep", note: "Berbaring di lantai, rasakan regangan di dada" },
      { name: "Diamond Push-up", sets: "3 set", reps: "8–10 rep", note: "Tangan bentuk berlian, fokus trisep" },
      { name: "Plank Hold", sets: "3 set", reps: "30–45 detik", note: "Core kencang, jangan pantat naik" },
    ],
    cooldown: "Chest opener stretch + cross-body shoulder stretch — 5 menit",
    tip: "Kalau push-up terasa terlalu mudah, coba elevasi kaki ke kursi untuk versi lebih sulit.",
  },
  {
    id: 1,
    label: "SEL",
    fullName: "Selasa",
    type: "cardio",
    typeLabel: "🚴 Bersepeda",
    typeColor: "#22c55e",
    desc: "Cardio · Core Ringan",
    duration: "30–45 menit ride + 10 menit core",
    warmup: ["Pemanasan 5 menit gowes santai"],
    exercises: [
      { name: "Gowes Santai (Warm-up)", sets: "5 menit", reps: "—", note: "RPE 3/10, napas santai" },
      { name: "Gowes Sedang (Main)", sets: "20–30 menit", reps: "—", note: "RPE 5–6/10, bisa ngobrol tapi sedikit ngos-ngosan" },
      { name: "Gowes Santai (Cool-down)", sets: "5 menit", reps: "—", note: "Turunkan intensitas perlahan" },
    ],
    bonus: [
      { name: "Crunches", sets: "3 set", reps: "15 rep", note: "Setelah balik dari bersepeda" },
      { name: "Reverse Crunch", sets: "3 set", reps: "12 rep", note: "" },
      { name: "Plank", sets: "2 set", reps: "30 detik", note: "" },
    ],
    cooldown: "Quad stretch + hamstring stretch — 5 menit",
    tip: "Jangan langsung duduk di depan laptop setelah bersepeda. Lakuin core dulu selagi badan masih hangat.",
  },
  {
    id: 2,
    label: "RAB",
    fullName: "Rabu",
    type: "pull",
    typeLabel: "🔝 Pull Day",
    typeColor: "#8b5cf6",
    desc: "Punggung · Bisep · Core",
    duration: "35–40 menit",
    warmup: [
      "Dead hang di pull-up bar — 20 detik",
      "Shoulder circle — 30 detik",
      "Cat-cow stretch — 30 detik",
      "Band pull-apart simulasi (tangan lurus tarik ke samping) — 10 rep",
    ],
    exercises: [
      { name: "Negative Pull-up / Assisted", sets: "3 set", reps: "5–8 rep", note: "Kalau belum bisa full pull-up: loncat ke posisi atas, turun PELAN 3–5 detik. Itu sudah cukup berat!" },
      { name: "Chin-up (underhand grip)", sets: "3 set", reps: "5–8 rep", note: "Lebih mudah dari pull-up, bagus untuk bisep sekaligus" },
      { name: "Dumbbell Bent-over Row", sets: "3 set", reps: "12 rep", note: "Bungkuk 45°, tarik siku ke belakang pinggul" },
      { name: "Dumbbell Hammer Curl", sets: "3 set", reps: "12 rep", note: "Pegangan netral, angkat perlahan" },
      { name: "Dead Hang", sets: "3 set", reps: "20–30 detik", note: "Bagus untuk dekompresi tulang belakang & grip strength" },
      { name: "Hanging Knee Raise", sets: "3 set", reps: "10 rep", note: "Gantung di pull-up bar, angkat lutut ke dada. Killer untuk perut bawah!" },
    ],
    cooldown: "Lat stretch + bicep wall stretch — 5 menit",
    tip: "Pull-up adalah latihan paling efektif untuk membentuk punggung V-taper. Bersabarlah, 4–6 minggu konsisten kamu akan lihat progres nyata.",
  },
  {
    id: 3,
    label: "KAM",
    fullName: "Kamis",
    type: "recovery",
    typeLabel: "🧘 Active Recovery",
    typeColor: "#06b6d4",
    desc: "Istirahat Aktif",
    duration: "15–20 menit",
    warmup: [],
    exercises: [
      { name: "Full Body Stretching", sets: "—", reps: "15–20 menit", note: "Fokus area yang paling pegal: bahu, punggung, paha" },
      { name: "Jalan Santai (opsional)", sets: "—", reps: "15–20 menit", note: "Kalau mau keluar rumah sebentar, tidak perlu memaksakan diri" },
      { name: "Deep Breathing / Relaksasi", sets: "—", reps: "5 menit", note: "Inhale 4 detik, tahan 4, exhale 4. Bantu recovery otot" },
    ],
    cooldown: "",
    tip: "Hari ini fokus ISTIRAHAT. Tubuh tumbuh saat recovery, bukan saat latihan. Jangan skip hari ini dengan alasan produktif.",
  },
  {
    id: 4,
    label: "JUM",
    fullName: "Jumat",
    type: "fullbody",
    typeLabel: "🔥 Full Body + Core",
    typeColor: "#ef4444",
    desc: "Full Body · Core Blast",
    duration: "40–45 menit",
    warmup: [
      "Squat bodyweight 10 rep",
      "Hip circle 10 rep per arah",
      "Inchworm stretch — 5 rep",
      "Jumping jacks — 1 menit",
    ],
    exercises: [
      { name: "Goblet Squat (Dumbbell)", sets: "3 set", reps: "15 rep", note: "Pegang dumbbell di depan dada, squat dalam, dada tegak" },
      { name: "Dumbbell Lunge", sets: "3 set", reps: "10 rep/kaki", note: "Langkah panjang, lutut belakang hampir menyentuh lantai" },
      { name: "Push-up ke Row", sets: "3 set", reps: "8 rep", note: "Push-up, lalu row dumbbell kanan, lalu kiri. Full body compound!" },
      { name: "Romanian Deadlift (Dumbbell)", sets: "3 set", reps: "12 rep", note: "Badan maju, dumbbell turun sepanjang kaki, rasakan hamstring stretch" },
      { name: "Dumbbell Shoulder Press", sets: "3 set", reps: "10 rep", note: "Standing, aktifkan core" },
    ],
    corefinisher: [
      { name: "Crunches", reps: "15 rep" },
      { name: "Reverse Crunch", reps: "15 rep" },
      { name: "Side Plank", reps: "20 detik/sisi" },
      { name: "Mountain Climber", reps: "20 detik" },
      { name: "Hanging Leg Raise", reps: "10 rep (pull-up bar)" },
    ],
    cooldown: "Full body stretch — 5 menit",
    tip: "Core finisher dilakukan back-to-back tanpa istirahat antar gerakan (circuit). Istirahat 60 detik antar round. Lakukan 2–3 round.",
  },
  {
    id: 5,
    label: "SAB",
    fullName: "Sabtu",
    type: "cardio",
    typeLabel: "🚴 Long Ride",
    typeColor: "#22c55e",
    desc: "Cardio Panjang · Explore",
    duration: "45–60 menit",
    warmup: ["Gowes santai 5 menit sebagai pemanasan"],
    exercises: [
      { name: "Gowes Warm-up", sets: "5 menit", reps: "—", note: "RPE 3/10" },
      { name: "Steady-State Ride", sets: "30–40 menit", reps: "—", note: "RPE 5/10. Pilih rute baru, bikin bersepeda terasa seperti eksplorasi, bukan beban" },
      { name: "Interval Ringan (opsional)", sets: "3x", reps: "2 menit cepat / 3 menit santai", note: "Tambahkan ini jika sudah merasa nyaman setelah 3 minggu" },
      { name: "Cool-down Gowes", sets: "5 menit", reps: "—", note: "RPE 2/10, perlambat perlahan" },
    ],
    cooldown: "Quad, hamstring & calf stretch setelah sampai rumah — 5 menit",
    tip: "Sabtu adalah hari kamu untuk menikmati latihan. Jangan stres soal pace atau jarak. Yang penting bergerak dan enjoy.",
  },
  {
    id: 6,
    label: "MIN",
    fullName: "Minggu",
    type: "rest",
    typeLabel: "😴 Rest Total",
    typeColor: "#64748b",
    desc: "Istirahat Penuh",
    duration: "—",
    warmup: [],
    exercises: [
      { name: "Tidak ada latihan", sets: "—", reps: "—", note: "Tubuh kamu butuh waktu untuk memperbaiki dan membangun otot. Rest adalah bagian dari program." },
      { name: "Tidur cukup 7–9 jam", sets: "—", reps: "—", note: "Growth hormone paling banyak diproduksi saat tidur dalam" },
      { name: "Makan bergizi & hidrasi baik", sets: "—", reps: "—", note: "Ini yang menentukan kualitas recovery kamu minggu ini" },
    ],
    cooldown: "",
    tip: "Kalau kamu merasa sangat ingin bergerak, boleh jalan santai 20 menit. Tapi jangan latihan intens — itu kontraproduktif.",
  },
];

const typeColors = {
  push: "#f97316",
  pull: "#8b5cf6",
  cardio: "#22c55e",
  recovery: "#06b6d4",
  fullbody: "#ef4444",
  rest: "#64748b",
};

const nutritionTips = [
  { icon: "🥩", title: "Target Protein", desc: "70–90g/hari (~1.6–2g per kg BB). Telor, tempe, tahu, ayam, ikan, susu adalah sumbermu." },
  { icon: "⚡", title: "Kalori Surplus Kecil", desc: "+200–300 kkal dari kebutuhan harian. BB 45kg butuh ~1.600–1.800 kkal. Makan sedikit lebih banyak untuk bangun otot." },
  { icon: "💧", title: "Hidrasi", desc: "Minimal 2 liter air/hari. Dehidrasi bikin performa turun drastis dan perut terasa kembung." },
  { icon: "🌾", title: "Karbohidrat Cerdas", desc: "Nasi merah, oat, ubi, pisang. Makan sebelum latihan untuk energi, setelah latihan untuk recovery." },
  { icon: "🚫", title: "Hindari", desc: "Makanan ultra-processed, minuman manis berlebih, dan skip makan — semua musuh tubuh atletis." },
  { icon: "⏰", title: "Timing Makan", desc: "Makan 1–2 jam sebelum latihan. Post-workout: protein + karbo dalam 60 menit setelah selesai." },
];

const consistencyTips = [
  { icon: "📅", tip: "Jadwalkan seperti meeting penting — tulis di kalender, set alarm." },
  { icon: "👟", tip: "Taruh alat latihan di tempat yang terlihat, bukan disembunyikan di sudut kamar." },
  { icon: "⏱️", tip: "Rule 10 menit: kalau malas, mulai saja 10 menit. Seringkali kamu akan terus melanjutkan." },
  { icon: "📸", tip: "Foto progress setiap 2 minggu sekali — pagi hari, pencahayaan sama. Visual progress = motivasi nyata." },
  { icon: "✅", tip: "Centang setiap hari selesai. Jaga streak mingguanmu — jangan putus rantai!" },
  { icon: "🎯", tip: "Kalau skip 1 hari, JANGAN skip 2. Satu hari tidak merusak progres, tapi kebiasaan skip iya." },
];

export default function WorkoutPlan() {
  const [activeDay, setActiveDay] = useState(0);
  const [activeTab, setActiveTab] = useState("program");
  const day = days[activeDay];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e2e8f0",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      padding: "0 0 60px 0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1a1a2e 100%)",
        borderBottom: "1px solid #1e293b",
        padding: "28px 20px 20px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#64748b", textTransform: "uppercase", marginBottom: 6 }}>
          Program Latihan Mingguan
        </div>
        <h1 style={{
          fontSize: 26,
          fontWeight: 800,
          margin: 0,
          background: "linear-gradient(90deg, #f97316, #ef4444)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.5px",
        }}>
          FitRoom × Cycling
        </h1>
        <p style={{ fontSize: 13, color: "#64748b", margin: "6px 0 0", fontWeight: 400 }}>
          BB 45kg · TB 155cm · Target: Atletis & Fit
        </p>

        {/* Stats strip */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: 20,
          marginTop: 16,
          flexWrap: "wrap",
        }}>
          {[
            { label: "Hari Aktif", value: "5" },
            { label: "Rest Day", value: "2" },
            { label: "Durasi/Sesi", value: "35–60'"},
            { label: "Level", value: "Pemula+" },
          ].map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#f97316" }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Tab Nav */}
      <div style={{
        display: "flex",
        borderBottom: "1px solid #1e293b",
        background: "#0f172a",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        {[
          { id: "program", label: "📋 Program" },
          { id: "nutrition", label: "🥗 Nutrisi" },
          { id: "tips", label: "⚡ Konsistensi" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: "14px 8px",
              background: "none",
              border: "none",
              color: activeTab === tab.id ? "#f97316" : "#475569",
              fontSize: 13,
              fontWeight: activeTab === tab.id ? 700 : 500,
              cursor: "pointer",
              borderBottom: activeTab === tab.id ? "2px solid #f97316" : "2px solid transparent",
              transition: "all 0.2s",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PROGRAM TAB */}
      {activeTab === "program" && (
        <div>
          {/* Day Selector */}
          <div style={{
            display: "flex",
            gap: 8,
            padding: "16px 16px 0",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}>
            {days.map((d, i) => (
              <button
                key={d.id}
                onClick={() => setActiveDay(i)}
                style={{
                  flexShrink: 0,
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: activeDay === i ? `2px solid ${d.typeColor}` : "2px solid #1e293b",
                  background: activeDay === i ? `${d.typeColor}18` : "#0f172a",
                  color: activeDay === i ? d.typeColor : "#475569",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: 0.5,
                  transition: "all 0.2s",
                }}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Day Header Card */}
          <div style={{ padding: "16px 16px 0" }}>
            <div style={{
              borderRadius: 16,
              padding: "20px",
              background: `linear-gradient(135deg, ${day.typeColor}22, ${day.typeColor}08)`,
              border: `1px solid ${day.typeColor}40`,
              marginBottom: 12,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 13, color: day.typeColor, fontWeight: 700, marginBottom: 4 }}>
                    {day.typeLabel}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>{day.fullName}</div>
                  <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>{day.desc}</div>
                </div>
                <div style={{
                  background: `${day.typeColor}22`,
                  border: `1px solid ${day.typeColor}40`,
                  borderRadius: 10,
                  padding: "6px 12px",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: 10, color: day.typeColor, letterSpacing: 1 }}>DURASI</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0" }}>{day.duration}</div>
                </div>
              </div>
            </div>

            {/* Warmup */}
            {day.warmup.length > 0 && (
              <Section title="🔥 Warm-Up" color="#fbbf24">
                {day.warmup.map((w, i) => (
                  <div key={i} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 0",
                    borderBottom: i < day.warmup.length - 1 ? "1px solid #1e293b" : "none",
                  }}>
                    <div style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: "#fbbf24", flexShrink: 0
                    }} />
                    <span style={{ fontSize: 13, color: "#cbd5e1" }}>{w}</span>
                  </div>
                ))}
              </Section>
            )}

            {/* Exercises */}
            {day.exercises.length > 0 && (
              <Section title="💪 Latihan Utama" color={day.typeColor}>
                {day.exercises.map((ex, i) => (
                  <ExerciseCard key={i} ex={ex} color={day.typeColor} last={i === day.exercises.length - 1} />
                ))}
              </Section>
            )}

            {/* Bonus for Selasa */}
            {day.bonus && (
              <Section title="➕ Core Bonus (Setelah Ride)" color="#84cc16">
                {day.bonus.map((ex, i) => (
                  <ExerciseCard key={i} ex={ex} color="#84cc16" last={i === day.bonus.length - 1} />
                ))}
              </Section>
            )}

            {/* Core Finisher for Jumat */}
            {day.corefinisher && (
              <Section title="🔥 Core Finisher (Circuit)" color="#ef4444">
                <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 10 }}>
                  Lakukan back-to-back tanpa istirahat. Istirahat 60 detik antar round. 2–3 round.
                </div>
                {day.corefinisher.map((ex, i) => (
                  <div key={i} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: i < day.corefinisher.length - 1 ? "1px solid #1e293b" : "none",
                  }}>
                    <span style={{ fontSize: 13, color: "#e2e8f0" }}>{ex.name}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#ef4444" }}>{ex.reps}</span>
                  </div>
                ))}
              </Section>
            )}

            {/* Cooldown */}
            {day.cooldown && (
              <Section title="🧊 Cool Down" color="#06b6d4">
                <p style={{ fontSize: 13, color: "#cbd5e1", margin: 0 }}>{day.cooldown}</p>
              </Section>
            )}

            {/* Tip */}
            <div style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              borderLeft: `3px solid ${day.typeColor}`,
              borderRadius: 10,
              padding: "12px 16px",
              marginBottom: 16,
            }}>
              <div style={{ fontSize: 11, color: day.typeColor, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
                💡 PRO TIP
              </div>
              <p style={{ fontSize: 13, color: "#94a3b8", margin: 0, lineHeight: 1.6 }}>{day.tip}</p>
            </div>
          </div>
        </div>
      )}

      {/* NUTRITION TAB */}
      {activeTab === "nutrition" && (
        <div style={{ padding: "16px" }}>
          <div style={{
            background: "linear-gradient(135deg, #14532d22, #14532d08)",
            border: "1px solid #16a34a40",
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
          }}>
            <div style={{ fontSize: 13, color: "#4ade80", fontWeight: 700, marginBottom: 6 }}>
              ⚠️ Catatan Penting Untuk Kamu
            </div>
            <p style={{ fontSize: 13, color: "#94a3b8", margin: 0, lineHeight: 1.7 }}>
              Dengan BB 45kg dan TB 155cm, BMI kamu ~18.7 (batas bawah normal). Untuk tujuan tubuh lebih atletis dan berisi,
              kamu perlu <span style={{ color: "#4ade80", fontWeight: 700 }}>makan lebih banyak, bukan lebih sedikit</span>. Fokus pada kualitas makanan dan asupan protein yang cukup.
            </p>
          </div>

          {nutritionTips.map((tip, i) => (
            <div key={i} style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              borderRadius: 12,
              padding: "14px 16px",
              marginBottom: 10,
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
            }}>
              <div style={{ fontSize: 24, flexShrink: 0 }}>{tip.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 4 }}>{tip.title}</div>
                <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{tip.desc}</div>
              </div>
            </div>
          ))}

          <div style={{
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: 12,
            padding: "16px",
            marginTop: 4,
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#f97316", marginBottom: 12 }}>
              📋 Contoh Menu Sehari
            </div>
            {[
              { waktu: "Sarapan 07.00", menu: "2 telor rebus + oatmeal + pisang + segelas susu" },
              { waktu: "Snack 10.00", menu: "Segenggam kacang mete atau 1 buah apel + selai kacang" },
              { waktu: "Makan Siang 12.00", menu: "Nasi merah + ayam/ikan bakar + sayur tumis + tempe" },
              { waktu: "Pre-workout Snack", menu: "Pisang atau roti gandum 1 jam sebelum latihan" },
              { waktu: "Makan Malam 18.00", menu: "Nasi merah (porsi lebih kecil) + protein + sayur" },
              { waktu: "Post-workout", menu: "Telor + karbohidrat sederhana dalam 60 menit setelah latihan" },
            ].map((m, i) => (
              <div key={i} style={{
                padding: "8px 0",
                borderBottom: i < 5 ? "1px solid #1e293b" : "none",
              }}>
                <div style={{ fontSize: 11, color: "#f97316", fontWeight: 700, letterSpacing: 0.5 }}>{m.waktu}</div>
                <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>{m.menu}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CONSISTENCY TAB */}
      {activeTab === "tips" && (
        <div style={{ padding: "16px" }}>
          <div style={{
            background: "linear-gradient(135deg, #1e1b4b22, #1e1b4b08)",
            border: "1px solid #4f46e540",
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
          }}>
            <div style={{ fontSize: 13, color: "#818cf8", fontWeight: 700, marginBottom: 6 }}>
              🧠 Konsistensi > Intensitas
            </div>
            <p style={{ fontSize: 13, color: "#94a3b8", margin: 0, lineHeight: 1.7 }}>
              Latihan 4x seminggu secara konsisten selama 3 bulan jauh lebih efektif daripada latihan intens 2 minggu lalu absen 1 bulan. 
              Bangun <span style={{ color: "#818cf8", fontWeight: 700 }}>sistem & kebiasaan</span>, bukan bergantung pada motivasi.
            </p>
          </div>

          {consistencyTips.map((t, i) => (
            <div key={i} style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              borderRadius: 12,
              padding: "14px 16px",
              marginBottom: 10,
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
            }}>
              <div style={{ fontSize: 24, flexShrink: 0 }}>{t.icon}</div>
              <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{t.tip}</div>
            </div>
          ))}

          <Section title="📅 Timeline Progres Realistis" color="#8b5cf6">
            {[
              { period: "Minggu 1–2", title: "Adaptasi", desc: "Tubuh belajar gerakan, mungkin pegal. Ini normal. Jangan berhenti." },
              { period: "Minggu 3–4", title: "Mulai Terasa", desc: "Energi lebih baik, napas lebih kuat saat bersepeda, postur membaik." },
              { period: "Bulan 2", title: "Pertama Terlihat", desc: "Orang mulai komentar. Pull-up mulai membaik. Core lebih kencang." },
              { period: "Bulan 3", title: "Transformasi Nyata", desc: "Bahu lebih lebar, perut lebih flat, body composition berubah signifikan." },
            ].map((p, i, arr) => (
              <div key={i} style={{
                display: "flex",
                gap: 12,
                padding: "12px 0",
                borderBottom: i < arr.length - 1 ? "1px solid #1e293b" : "none",
              }}>
                <div style={{
                  flexShrink: 0,
                  background: "#1e293b",
                  borderRadius: 8,
                  padding: "4px 8px",
                  fontSize: 10,
                  color: "#8b5cf6",
                  fontWeight: 700,
                  height: "fit-content",
                  letterSpacing: 0.5,
                }}>
                  {p.period}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </Section>

          <div style={{
            background: "linear-gradient(135deg, #f97316, #ef4444)",
            borderRadius: 16,
            padding: 20,
            textAlign: "center",
            marginTop: 4,
          }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🏆</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 6 }}>
              Ingat 1 Hal Ini
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.7 }}>
              Kamu tidak harus sempurna. Kamu hanya harus lebih baik dari kemarin.
              Mulai hari ini, satu rep pada satu waktu.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, color, children }) {
  return (
    <div style={{
      background: "#0f172a",
      border: "1px solid #1e293b",
      borderRadius: 14,
      padding: "14px 16px",
      marginBottom: 12,
    }}>
      <div style={{
        fontSize: 12,
        fontWeight: 700,
        color: color,
        letterSpacing: 0.5,
        marginBottom: 12,
        textTransform: "uppercase",
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function ExerciseCard({ ex, color, last }) {
  return (
    <div style={{
      padding: "10px 0",
      borderBottom: last ? "none" : "1px solid #1e293b",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9" }}>{ex.name}</div>
          {ex.note && (
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 3, lineHeight: 1.5 }}>
              {ex.note}
            </div>
          )}
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: 12, color: color, fontWeight: 700 }}>{ex.sets}</div>
          {ex.reps !== "—" && (
            <div style={{ fontSize: 12, color: "#64748b" }}>{ex.reps}</div>
          )}
        </div>
      </div>
    </div>
  );
}
