import { useState } from "react";

const days = [
  {
    id: 0,
    label: "SEN",
    fullName: "Senin",
    typeLabel: "🦵 Legs A — Quad Focus",
    typeColor: "#f59e0b",
    desc: "Compound Lower Body + Core",
    duration: "40–45 menit",
    warmup: [
      "Bodyweight squat — 15 rep",
      "Hip circle — 10 rep/arah",
      "Leg swing depan-belakang — 10 rep/kaki",
      "Ankle circle — 30 detik",
    ],
    exercises: [
      { name: "Dumbbell Goblet Squat", sets: "4 set", reps: "10–12 rep", note: "Compound utama. Pegang dumbbell di depan dada, squat dalam, dada tegak" },
      { name: "Dumbbell Walking Lunge", sets: "3 set", reps: "10 rep/kaki", note: "Langkah panjang, lutut belakang nyaris sentuh lantai" },
      { name: "Bulgarian Split Squat", sets: "3 set", reps: "8–10 rep/kaki", note: "Kaki belakang di atas kursi/tempat tidur, pegang dumbbell di kedua tangan" },
      { name: "Dumbbell Calf Raise", sets: "3 set", reps: "15–20 rep", note: "Berdiri, pegang dumbbell, naik ke ujung kaki, tahan 1 detik di atas" },
      { name: "Hanging Knee Raise", sets: "3 set", reps: "12 rep", note: "Gantung di pull-up bar, angkat lutut ke dada" },
    ],
    cooldown: "Quad stretch + hip flexor stretch — 5 menit",
    tip: "Squat adalah raja compound movement untuk legs. Tambah beban dumbbell secara gradual setiap 1–2 minggu kalau sudah terasa ringan.",
  },
  {
    id: 1,
    label: "SEL",
    fullName: "Selasa",
    typeLabel: "🔝 Back A — Vertical Pull",
    typeColor: "#8b5cf6",
    desc: "Compound Back + Biceps",
    duration: "40–45 menit",
    warmup: [
      "Dead hang di pull-up bar — 20 detik",
      "Shoulder circle — 30 detik",
      "Band pull-apart simulasi (tangan lurus tarik ke samping) — 10 rep",
      "Cat-cow stretch — 30 detik",
    ],
    exercises: [
      { name: "Pull-up / Negative Pull-up", sets: "4 set", reps: "5–8 rep", note: "Compound utama untuk lebar punggung. Kalau belum full rep, loncat ke atas lalu turun PELAN 3–5 detik" },
      { name: "Chin-up (underhand grip)", sets: "3 set", reps: "5–8 rep", note: "Lebih ringan dari pull-up, sekaligus melatih bisep" },
      { name: "Renegade Row", sets: "3 set", reps: "8 rep/sisi", note: "Posisi plank, pegang dumbbell di tiap tangan, row satu sisi bergantian. Compound: back + core" },
      { name: "Dumbbell Hammer Curl", sets: "3 set", reps: "12 rep", note: "Pegangan netral, kontrol gerakan turun" },
      { name: "Dead Hang", sets: "3 set", reps: "20–30 detik", note: "Dekompresi tulang belakang + grip strength" },
    ],
    cooldown: "Lat stretch + bicep wall stretch — 5 menit",
    tip: "Pull-up paling efektif untuk V-taper. Kalau masih sulit, fokus dulu di negative pull-up dan dead hang — itu fondasinya.",
  },
  {
    id: 2,
    label: "RAB",
    fullName: "Rabu",
    typeLabel: "🦵 Legs B — Posterior Chain",
    typeColor: "#f59e0b",
    desc: "Compound Hamstring & Glute + Core",
    duration: "40–45 menit",
    warmup: [
      "Glute bridge bodyweight — 15 rep",
      "Leg swing samping — 10 rep/kaki",
      "Hip circle — 10 rep/arah",
      "Cat-cow stretch — 30 detik",
    ],
    exercises: [
      { name: "Dumbbell Romanian Deadlift", sets: "4 set", reps: "10–12 rep", note: "Compound utama hamstring & glute. Badan maju, dumbbell turun sepanjang kaki, punggung lurus" },
      { name: "Single-leg RDL", sets: "3 set", reps: "8 rep/kaki", note: "Pegang 1 dumbbell, angkat satu kaki ke belakang, jaga balance" },
      { name: "Dumbbell Hip Thrust", sets: "3 set", reps: "12–15 rep", note: "Punggung di lantai/tepi tempat tidur, dumbbell di pinggul, dorong naik" },
      { name: "Curtsy Lunge", sets: "3 set", reps: "10 rep/kaki", note: "Silangkan kaki ke belakang diagonal, kena glute medius" },
      { name: "Reverse Crunch", sets: "3 set", reps: "15 rep", note: "Core finisher" },
    ],
    cooldown: "Hamstring stretch + glute stretch — 5 menit",
    tip: "RDL adalah compound terbaik untuk posterior chain. Mulai dengan beban ringan dulu sampai form benar-benar terasa nyaman.",
  },
  {
    id: 3,
    label: "KAM",
    fullName: "Kamis",
    typeLabel: "🧘 Rest / Active Recovery",
    typeColor: "#64748b",
    desc: "Istirahat — Otot Tumbuh Saat Ini",
    duration: "15–20 menit (opsional)",
    warmup: [],
    exercises: [
      { name: "Full Body Stretching", sets: "—", reps: "15–20 menit", note: "Fokus area paling pegal: paha, punggung bawah, bahu" },
      { name: "Jalan santai (opsional)", sets: "—", reps: "15–20 menit", note: "Boleh dilakukan kalau ingin, tidak wajib" },
    ],
    cooldown: "",
    tip: "Hari rest sama pentingnya dengan hari latihan saat tujuanmu menaikkan berat badan & otot. Jangan diisi latihan tambahan.",
  },
  {
    id: 4,
    label: "JUM",
    fullName: "Jumat",
    typeLabel: "🔝 Back B — Horizontal Pull",
    typeColor: "#8b5cf6",
    desc: "Compound Back Thickness + Triceps",
    duration: "40–45 menit",
    warmup: [
      "Shoulder rolls depan-belakang — 30 detik",
      "Dead hang — 15 detik",
      "Arm circles — 30 detik",
      "Cat-cow stretch — 30 detik",
    ],
    exercises: [
      { name: "Dumbbell Bent-over Row", sets: "4 set", reps: "10–12 rep", note: "Compound utama ketebalan punggung. Bungkuk 45°, tarik siku ke belakang pinggul" },
      { name: "Single-arm Dumbbell Row", sets: "3 set", reps: "10 rep/sisi", note: "Satu tangan/lutut tumpu di kursi/tempat tidur, row dengan tangan lain" },
      { name: "Wide-grip Pull-up", sets: "3 set", reps: "5–8 rep", note: "Variasi grip lebih lebar untuk menekan otot lat dari sudut berbeda" },
      { name: "Superman Hold", sets: "3 set", reps: "12 rep", note: "Berbaring tengkurap, angkat tangan & kaki bersamaan, untuk lower back" },
      { name: "Overhead Tricep Extension", sets: "3 set", reps: "12 rep", note: "Pegang dumbbell dua tangan di belakang kepala, ekstensi ke atas" },
      { name: "Diamond Push-up", sets: "2 set", reps: "8–10 rep", note: "Tangan bentuk berlian, fokus trisep tambahan" },
    ],
    cooldown: "Lat stretch + tricep stretch — 5 menit",
    tip: "Row melatih ketebalan punggung, sementara pull-up melatih lebarnya. Kombinasi keduanya bikin back terlihat lebih atletis.",
  },
  {
    id: 5,
    label: "SAB",
    fullName: "Sabtu",
    typeLabel: "🔥 Push — Chest, Shoulders, Arms",
    typeColor: "#ef4444",
    desc: "Compound Upper Body + Abs",
    duration: "40–45 menit",
    warmup: [
      "Arm circles — 30 detik",
      "Shoulder rolls — 30 detik",
      "Push-up ringan 5 rep sebagai pemanasan",
      "Cat-cow stretch — 30 detik",
    ],
    exercises: [
      { name: "Dumbbell Floor Press", sets: "4 set", reps: "10–12 rep", note: "Compound utama dada. Berbaring di lantai, dumbbell di dada, dorong ke atas" },
      { name: "Push-up Standard", sets: "3 set", reps: "10–12 rep", note: "Kontrol turun perlahan 2 detik" },
      { name: "Dumbbell Shoulder Press", sets: "3 set", reps: "10–12 rep", note: "Berdiri/duduk, aktifkan core" },
      { name: "Dumbbell Lateral Raise", sets: "3 set", reps: "15 rep", note: "Pakai dumbbell 2kg, angkat sejajar bahu" },
      { name: "Dumbbell Bicep Curl", sets: "3 set", reps: "12 rep", note: "Kontrol gerakan, jangan pakai momentum" },
      { name: "Plank + Russian Twist", sets: "3 set", reps: "30 detik + 15 rep", note: "Core finisher, pakai dumbbell ringan untuk twist" },
    ],
    cooldown: "Chest opener stretch + shoulder stretch — 5 menit",
    tip: "Floor press adalah pengganti bench press yang efektif tanpa bench. Jaga siku tidak menyentuh lantai keras-keras agar bahu tetap aman.",
  },
  {
    id: 6,
    label: "MIN",
    fullName: "Minggu",
    typeLabel: "🚴 Cycling — Santai / Long Ride",
    typeColor: "#22c55e",
    desc: "Cardio Ringan, Pemulihan Aktif",
    duration: "30–60 menit",
    warmup: ["Gowes santai 5 menit sebagai pemanasan"],
    exercises: [
      { name: "Gowes Warm-up", sets: "5 menit", reps: "—", note: "RPE 3/10" },
      { name: "Gowes Utama", sets: "20–45 menit", reps: "—", note: "Pilih sendiri: santai (RPE 4/10) atau long ride (RPE 5–6/10) tergantung mood & energi minggu itu" },
      { name: "Cool-down Gowes", sets: "5 menit", reps: "—", note: "Turunkan intensitas perlahan sebelum berhenti" },
    ],
    cooldown: "Quad, hamstring & calf stretch setelah sampai rumah — 5 menit",
    tip: "Karena fokus utamamu sekarang nambah otot & berat badan, jangan jadikan hari ini cardio intens berlebihan — itu bisa melawan tujuan surplus kalori kamu.",
  },
];

function Section({ title, color, children }) {
  return (
    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: "14px 16px", marginBottom: 12 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color, letterSpacing: 0.5, marginBottom: 12, textTransform: "uppercase" }}>{title}</div>
      {children}
    </div>
  );
}

function ExerciseCard({ ex, color, last }) {
  return (
    <div style={{ padding: "10px 0", borderBottom: last ? "none" : "1px solid #1e293b" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9" }}>{ex.name}</div>
          {ex.note && <div style={{ fontSize: 12, color: "#64748b", marginTop: 3, lineHeight: 1.5 }}>{ex.note}</div>}
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: 12, color, fontWeight: 700 }}>{ex.sets}</div>
          {ex.reps !== "—" && <div style={{ fontSize: 12, color: "#64748b" }}>{ex.reps}</div>}
        </div>
      </div>
    </div>
  );
}

export default function BulkingProgram() {
  const [activeDay, setActiveDay] = useState(0);
  const day = days[activeDay];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'DM Sans','Segoe UI',sans-serif", padding: "0 0 60px 0" }}>
      <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1a1a2e 100%)", borderBottom: "1px solid #1e293b", padding: "28px 20px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#64748b", textTransform: "uppercase", marginBottom: 6 }}>Program Bulking — Back & Legs Priority</div>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, background: "linear-gradient(90deg, #8b5cf6, #f59e0b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.5px" }}>
          Build & Grow
        </h1>
        <p style={{ fontSize: 13, color: "#64748b", margin: "6px 0 0", fontWeight: 400 }}>Target: 45kg → 50kg · Otot Back & Legs · Compound Movement</p>

        <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 16, flexWrap: "wrap" }}>
          {[
            { label: "Legs/Minggu", value: "2x" },
            { label: "Back/Minggu", value: "2x" },
            { label: "Push", value: "1x" },
            { label: "Cycling", value: "1x" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#f59e0b" }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#475569", textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, padding: "16px 16px 0", overflowX: "auto", scrollbarWidth: "none" }}>
        {days.map((d, i) => (
          <button
            key={d.id}
            onClick={() => setActiveDay(i)}
            style={{
              flexShrink: 0, padding: "10px 14px", borderRadius: 10,
              border: activeDay === i ? `2px solid ${d.typeColor}` : "2px solid #1e293b",
              background: activeDay === i ? `${d.typeColor}18` : "#0f172a",
              color: activeDay === i ? d.typeColor : "#475569",
              fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5, transition: "all 0.2s",
            }}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "16px 16px 0" }}>
        <div style={{
          borderRadius: 16, padding: "20px",
          background: `linear-gradient(135deg, ${day.typeColor}22, ${day.typeColor}08)`,
          border: `1px solid ${day.typeColor}40`, marginBottom: 12,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 13, color: day.typeColor, fontWeight: 700, marginBottom: 4 }}>{day.typeLabel}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>{day.fullName}</div>
              <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>{day.desc}</div>
            </div>
            <div style={{ background: `${day.typeColor}22`, border: `1px solid ${day.typeColor}40`, borderRadius: 10, padding: "6px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: day.typeColor, letterSpacing: 1 }}>DURASI</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0" }}>{day.duration}</div>
            </div>
          </div>
        </div>

        {day.warmup.length > 0 && (
          <Section title="🔥 Warm-Up" color="#fbbf24">
            {day.warmup.map((w, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < day.warmup.length - 1 ? "1px solid #1e293b" : "none" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fbbf24", flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "#cbd5e1" }}>{w}</span>
              </div>
            ))}
          </Section>
        )}

        {day.exercises.length > 0 && (
          <Section title="💪 Latihan Utama" color={day.typeColor}>
            {day.exercises.map((ex, i) => (
              <ExerciseCard key={i} ex={ex} color={day.typeColor} last={i === day.exercises.length - 1} />
            ))}
          </Section>
        )}

        {day.cooldown && (
          <Section title="🧊 Cool Down" color="#06b6d4">
            <p style={{ fontSize: 13, color: "#cbd5e1", margin: 0 }}>{day.cooldown}</p>
          </Section>
        )}

        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderLeft: `3px solid ${day.typeColor}`, borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: day.typeColor, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>💡 PRO TIP</div>
          <p style={{ fontSize: 13, color: "#94a3b8", margin: 0, lineHeight: 1.6 }}>{day.tip}</p>
        </div>
      </div>
    </div>
  );
}
