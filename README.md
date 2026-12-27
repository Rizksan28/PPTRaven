# Raven Pitch Deck

Deck presentasi interaktif Tugas Besar UI Lanjut Kelompok 5. 18 slide utama mengikuti 8 bagian "Struktur Pitch Deck" di panduan, plus 4 slide cadangan (C1–C4) untuk tanya jawab. Gaya dan engine presentasi diadaptasi dari deck Kelompok C1.

## Menjalankan

Buka `index.html` di Chrome atau Edge, lalu tekan **F** untuk layar penuh. Tidak perlu internet.

| Tombol | Fungsi |
|---|---|
| `→` `Space` `PgDn` | Tahap atau slide berikutnya |
| `←` `PgUp` | Kembali |
| `Shift` + `→` | Langsung ke slide berikutnya |
| `↑` `↓` | Pindah item di slide Heuristik dan Arsitektur |
| `1`–`4` | Pilih anggota di slide Identitas tim |
| `B` | Buka / tutup cadangan |
| `O` | Ikhtisar |
| `M` | Kurangi animasi |

## Isi

1. Pembuka · 2. Project overview · 3. Identitas tim · 4. User problem dan solusi · 5. UI design · 6. Heuristik · 7. Component architecture · 8. BaseButton playground · 9. User flow · 10. State management (simulasi form Contact) · 11. API integration (simulasi request-response) · 12. Loading, error, empty · 13. Hasil pengujian · 14. Temuan dan tindak lanjut · 15. Sprint dan Jira · 16. Jejak di GitHub · 17. Kontribusi · 18. Penutup

Cadangan: C1 peta rubrik · C2 keamanan data (RLS) · C3 aksesibilitas · C4 kenapa tanpa supabase-js

Interaksi lain: klik atau arahkan kursor ke langkah Analysis–Launch di cover untuk melihat cara kerja Raven; di slide Sprint, klik kartu sprint untuk detailnya dan klik tahap alur kerja (atau "Majukan tugas") untuk menggerakkan contoh tugas dari Todo sampai Done.

## Sebelum presentasi

- Slide 15 menyebut evaluasi lewat kuesioner dengan total 20 responden. Teksnya ada di `js/slides.js`; sesuaikan kalau datanya berubah.
- Slide 13 dan 14 memakai hasil uji dari `Test_case_Raven_hasil_revisi.xlsx` (45 test case: 44 lulus, 0 gagal, 1 belum diuji; 4 test case validasi lulus setelah harapannya direvisi pada 22 Des 2026 tanpa uji ulang, dan IMG-03 lulus setelah satu baris kode di ImageField.vue diperbaiki dan diverifikasi manual). CON-03, IMG-02, dan IMG-04 diuji ke backend production pada 27 Des 2026; hasilnya ada di `js/testdata.js` dan perlu disalin juga ke Excel. Datanya ada di `js/testdata.js`. Kalau Excel diperbarui, ekstrak ulang ke file itu. 10 test case dijalankan dengan mock Supabase (hanya membuktikan perilaku frontend), dan 1 (ADL-07, butuh akun non-admin) belum diuji; ini tertulis di slide.
- Kolom "Tindak lanjut (usulan)" di slide 14 adalah analisis atas hasil uji dan kode, bukan perbaikan yang sudah dikerjakan. Sesuaikan kalau tim sudah memperbaikinya.
- Respons di slide 11 dan data di tampilan "Ada data" slide 12 adalah contoh bentuk data, bukan data asli. Tunjukkan request-response asli lewat demo di website (DevTools, tab Network).
- Angka di slide 16 dan bukti GitHub di slide 17 diambil dari repo per 27 Des 2026 (50 commit, 10 PR, 9 di-merge, 9 branch). Perbarui `commitsPerDay` dan `prs` di `js/slides.js` kalau ada commit atau PR baru sebelum presentasi.
- Isi teks ada di `index.html`; data tim, heuristik, dan interaksi ada di `js/slides.js`.
