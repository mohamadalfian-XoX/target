import type { Folder, Task } from "@/types";

/**
 * MOCK DATA — hanya untuk Phase 1. Di Phase 3 file ini digantikan data dari Firebase Realtime Database
 * dengan bentuk (type) yang sama. Tanggal dibuat relatif terhadap hari ini supaya "aktivitas terbaru" selalu terlihat segar.
 */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const ago = (days: number, hour = 9): string => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, (days * 7) % 60, 0, 0);
  return d.toISOString();
};

const day = (offset: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function folder(n: number, id: string, name: string, description: string, cover: string, createdDaysAgo: number): Folder {
  return {
    id,
    name,
    description,
    coverImage: asset(`covers/${cover}.svg`),
    createdAt: ago(createdDaysAgo),
    updatedAt: ago(Math.max(0, createdDaysAgo - 10)),
    sortOrder: n,
  };
}

let seq = 0;
interface TaskOptions {
  desc?: string;
  img?: string;
  created: number;
  /** jumlah hari lalu tugas diselesaikan; kosong = masih pending */
  done?: number;
  /** selisih hari dari hari ini untuk target tanggal */
  due?: number;
}

function task(folderId: string, title: string, o: TaskOptions): Task {
  seq += 1;
  const completed = o.done !== undefined;
  return {
    id: `t-${String(seq).padStart(2, "0")}`,
    folderId,
    title,
    description: o.desc,
    image: o.img ? asset(`task-images/${o.img}.svg`) : undefined,
    status: completed ? "completed" : "pending",
    targetDate: o.due !== undefined ? day(o.due) : undefined,
    createdAt: ago(o.created),
    updatedAt: ago(completed ? (o.done as number) : o.created),
    completedAt: completed ? ago(o.done as number, 17) : undefined,
    sortOrder: seq,
  };
}

export const mockFolders: Folder[] = [
  folder(1, "f-olahraga", "Olahraga", "Bangun rutinitas olahraga yang konsisten dan siap menyelesaikan lari 10K tahun ini.", "olahraga", 70),
  folder(2, "f-pendidikan", "Pendidikan", "Selesaikan kursus pemrograman dan bangun kebiasaan belajar harian.", "pendidikan", 65),
  folder(3, "f-keuangan", "Keuangan", "Bangun dana darurat dan biasakan mencatat pengeluaran setiap hari.", "keuangan", 55),
  folder(4, "f-gaming", "Gaming", "Bermain dengan seimbang dan raih target ranking tanpa mengorbankan jam tidur.", "gaming", 48),
  folder(5, "f-kesehatan", "Kesehatan", "Perbaiki pola tidur dan makan, serta jaga kondisi tubuh tetap prima.", "kesehatan", 42),
  folder(6, "f-diri", "Pengembangan Diri", "Latih fokus, kebiasaan baik, dan keterampilan komunikasi.", "pengembangan-diri", 36),
  folder(7, "f-2027", "Target 2027", "Rencana besar untuk tahun depan.", "target-2027", 12),
];

export const mockTasks: Task[] = [
  // Olahraga — 5 dari 8 selesai
  task("f-olahraga", "Lari 3 kali seminggu selama sebulan", { desc: "Catat jarak dan waktu setiap sesi.", created: 40, done: 3 }),
  task("f-olahraga", "Beli sepatu lari baru", { desc: "Cari yang nyaman untuk jarak jauh.", img: "sepatu", created: 38, done: 21 }),
  task("f-olahraga", "Ikut fun run 5K", { created: 30, done: 9 }),
  task("f-olahraga", "Latihan kekuatan 2 kali seminggu", { desc: "Fokus squat, push-up, dan plank.", created: 28, due: 14 }),
  task("f-olahraga", "Stretching 10 menit setiap pagi", { created: 26 }),
  task("f-olahraga", "Tantangan push-up 30 hari", { created: 25, done: 12 }),
  task("f-olahraga", "Lari 10K tanpa berhenti", { desc: "Target akhir untuk tahun ini.", created: 24, due: 45 }),
  task("f-olahraga", "Gabung komunitas lari lokal", { created: 22, done: 17 }),

  // Pendidikan — 2 dari 6 selesai
  task("f-pendidikan", "Susun jadwal belajar mingguan", { desc: "Blok waktu 1 jam setiap malam.", img: "jadwal", created: 35, done: 5 }),
  task("f-pendidikan", "Selesaikan kursus dasar TypeScript", { desc: "Modul 1–8 beserta latihannya.", created: 33, due: 20 }),
  task("f-pendidikan", "Baca satu buku teknis per bulan", { created: 30 }),
  task("f-pendidikan", "Bangun satu proyek portofolio", { created: 29, due: 60 }),
  task("f-pendidikan", "Ikut webinar bulanan", { created: 27, done: 14 }),
  task("f-pendidikan", "Rangkum catatan setiap akhir pekan", { created: 20 }),

  // Keuangan — 4 dari 5 selesai
  task("f-keuangan", "Buat rekening khusus dana darurat", { created: 50, done: 40 }),
  task("f-keuangan", "Setor dana darurat bulan ini", { desc: "Sisihkan 20% dari penghasilan.", img: "tabungan", created: 18, done: 2 }),
  task("f-keuangan", "Catat pengeluaran harian selama 30 hari", { created: 45, done: 8 }),
  task("f-keuangan", "Evaluasi langganan yang tidak terpakai", { created: 44, done: 25 }),
  task("f-keuangan", "Capai dana darurat 3 bulan pengeluaran", { desc: "Dihitung dari rata-rata pengeluaran bulanan.", created: 40, due: 90 }),

  // Gaming — 4 dari 4 selesai (Completed)
  task("f-gaming", "Batasi bermain maksimal 2 jam per hari", { created: 46, done: 30 }),
  task("f-gaming", "Naik ke rank Epic", { created: 44, done: 15 }),
  task("f-gaming", "Ikut turnamen komunitas", { created: 40, done: 6 }),
  task("f-gaming", "Susun jadwal bermain mingguan", { created: 35, done: 1 }),

  // Kesehatan — 1 dari 5 selesai
  task("f-kesehatan", "Tidur sebelum jam 11 malam selama 2 minggu", { created: 20, due: 7 }),
  task("f-kesehatan", "Minum air 2 liter setiap hari", { created: 19, done: 4 }),
  task("f-kesehatan", "Cek kesehatan rutin", { desc: "Jadwalkan pemeriksaan di klinik terdekat.", created: 18, due: 30 }),
  task("f-kesehatan", "Kurangi minuman manis", { created: 17 }),
  task("f-kesehatan", "Meal prep setiap hari Minggu", { created: 15 }),

  // Pengembangan Diri — 2 dari 4 selesai
  task("f-diri", "Mulai jurnal harian", { created: 34, done: 11 }),
  task("f-diri", "Meditasi 5 menit setiap pagi", { created: 30 }),
  task("f-diri", "Latihan public speaking", { desc: "Rekam diri dan evaluasi hasilnya.", created: 28, due: 25 }),
  task("f-diri", "Kurangi waktu layar sebelum tidur", { created: 26, done: 7 }),

  // Target 2027 — 0 dari 3 selesai (Not Started)
  task("f-2027", "Tentukan tiga target utama 2027", { created: 10, due: 30 }),
  task("f-2027", "Pecah target menjadi langkah bulanan", { created: 9 }),
  task("f-2027", "Tinjau ulang target setiap kuartal", { created: 8 }),
];
