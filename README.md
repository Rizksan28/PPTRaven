# Raven Pitch Deck

Deck presentasi interaktif Tugas Besar UI Lanjut Kelompok 5. 17 slide utama mengikuti 8 bagian "Struktur Pitch Deck" di panduan, plus 4 slide cadangan (C1–C4) untuk tanya jawab. Gaya dan engine presentasi diadaptasi dari deck Kelompok C1.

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

1. Pembuka · 2. Project overview · 3. Identitas tim · 4. User problem dan solusi · 5. UI design · 6. Heuristik · 7. Component architecture · 8. BaseButton playground · 9. User flow · 10. State management (simulasi form Contact) · 11. API integration (simulasi request-response) · 12. Loading, error, empty · 13. Testing · 14. Sprint dan Jira · 15. Jejak di GitHub · 16. Kontribusi · 17. Penutup

Cadangan: C1 peta rubrik · C2 keamanan data (RLS) · C3 aksesibilitas · C4 kenapa tanpa supabase-js

Interaksi lain: klik atau arahkan kursor ke langkah Analysis–Launch di cover untuk melihat cara kerja Raven; di slide Sprint, klik kartu sprint untuk detailnya dan klik tahap alur kerja (atau "Majukan tugas") untuk menggerakkan contoh tugas dari Todo sampai Done.

## Sebelum presentasi

- Slide 13: klik Pass atau Fail di tiap test case sesuai hasil uji tim. Pilihan tersimpan di browser yang dipakai, dan bisa dikosongkan dengan tombol "Kosongkan hasil".
- Respons di slide 11 dan data di tampilan "Ada data" slide 12 adalah contoh bentuk data, bukan data asli. Tunjukkan request-response asli lewat demo di website (DevTools, tab Network).
- Angka di slide 15 dan bukti GitHub di slide 16 diambil dari repo per 10 Des 2026 (49 commit, 10 PR, 9 di-merge, 9 branch). Perbarui `commitsPerDay` dan `prs` di `js/slides.js` kalau ada commit atau PR baru sebelum presentasi.
- Isi teks ada di `index.html`; data tim, heuristik, test case, dan interaksi ada di `js/slides.js`.
