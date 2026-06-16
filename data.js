/**
 * Workout Plan Data
 * Extracted from the original React JSX component
 */

const DAYS = [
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

const NUTRITION_TIPS = [
  { icon: "🥩", title: "Target Protein", desc: "70–90g/hari (~1.6–2g per kg BB). Telor, tempe, tahu, ayam, ikan, susu adalah sumbermu." },
  { icon: "⚡", title: "Kalori Surplus Kecil", desc: "+200–300 kkal dari kebutuhan harian. BB 45kg butuh ~1.600–1.800 kkal. Makan sedikit lebih banyak untuk bangun otot." },
  { icon: "💧", title: "Hidrasi", desc: "Minimal 2 liter air/hari. Dehidrasi bikin performa turun drastis dan perut terasa kembung." },
  { icon: "🌾", title: "Karbohidrat Cerdas", desc: "Nasi merah, oat, ubi, pisang. Makan sebelum latihan untuk energi, setelah latihan untuk recovery." },
  { icon: "🚫", title: "Hindari", desc: "Makanan ultra-processed, minuman manis berlebih, dan skip makan — semua musuh tubuh atletis." },
  { icon: "⏰", title: "Timing Makan", desc: "Makan 1–2 jam sebelum latihan. Post-workout: protein + karbo dalam 60 menit setelah selesai." },
];

const DAILY_MENU = [
  { waktu: "Sarapan 07.00", menu: "2 telor rebus + oatmeal + pisang + segelas susu" },
  { waktu: "Snack 10.00", menu: "Segenggam kacang mete atau 1 buah apel + selai kacang" },
  { waktu: "Makan Siang 12.00", menu: "Nasi merah + ayam/ikan bakar + sayur tumis + tempe" },
  { waktu: "Pre-workout Snack", menu: "Pisang atau roti gandum 1 jam sebelum latihan" },
  { waktu: "Makan Malam 18.00", menu: "Nasi merah (porsi lebih kecil) + protein + sayur" },
  { waktu: "Post-workout", menu: "Telor + karbohidrat sederhana dalam 60 menit setelah latihan" },
];

const CONSISTENCY_TIPS = [
  { icon: "📅", tip: "Jadwalkan seperti meeting penting — tulis di kalender, set alarm." },
  { icon: "👟", tip: "Taruh alat latihan di tempat yang terlihat, bukan disembunyikan di sudut kamar." },
  { icon: "⏱️", tip: "Rule 10 menit: kalau malas, mulai saja 10 menit. Seringkali kamu akan terus melanjutkan." },
  { icon: "📸", tip: "Foto progress setiap 2 minggu sekali — pagi hari, pencahayaan sama. Visual progress = motivasi nyata." },
  { icon: "✅", tip: "Centang setiap hari selesai. Jaga streak mingguanmu — jangan putus rantai!" },
  { icon: "🎯", tip: "Kalau skip 1 hari, JANGAN skip 2. Satu hari tidak merusak progres, tapi kebiasaan skip iya." },
];

const PROGRESS_TIMELINE = [
  { period: "Minggu 1–2", title: "Adaptasi", desc: "Tubuh belajar gerakan, mungkin pegal. Ini normal. Jangan berhenti." },
  { period: "Minggu 3–4", title: "Mulai Terasa", desc: "Energi lebih baik, napas lebih kuat saat bersepeda, postur membaik." },
  { period: "Bulan 2", title: "Pertama Terlihat", desc: "Orang mulai komentar. Pull-up mulai membaik. Core lebih kencang." },
  { period: "Bulan 3", title: "Transformasi Nyata", desc: "Bahu lebih lebar, perut lebih flat, body composition berubah signifikan." },
];

const HEADER_STATS = [
  { label: "Legs/Minggu", value: "2x" },
  { label: "Back/Minggu", value: "2x" },
  { label: "Push", value: "1x" },
  { label: "Cycling", value: "1x" },
];

const TABS = [
  { id: "program", label: "📋 Program" },
  { id: "nutrition", label: "🥗 Nutrisi" },
  { id: "tips", label: "⚡ Konsistensi" },
];
