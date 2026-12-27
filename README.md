# Raven Pitch Deck

Deck presentasi interaktif Tugas Besar UI Lanjut Kelompok 5. 21 slide utama mengikuti 8 bagian "Struktur Pitch Deck" di panduan, plus 4 slide cadangan (C1–C4) untuk tanya jawab. Gaya dan engine presentasi diadaptasi dari deck Kelompok C1.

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

1. Pembuka · 2. Project overview · 3. Identitas tim · 4. User problem dan solusi · 5. UI design (7 layar situs) · 6. Heuristik · 7. Teknologi · 8. Component architecture · 9. BaseButton playground · 10. User flow · 11. State management (simulasi form Contact) · 12. API integration (contoh request-response) · 13. Loading, error, empty · 14. Strategi pengujian · 15. Hasil pengujian · 16. Temuan dan tindak lanjut · 17. Uji perangkat, aksesibilitas, dan SUS · 18. Sprint · 19. Board Jira RVN · 20. Kontribusi · 21. Penutup

Cadangan: C1 peta rubrik · C2 keamanan data (RLS) · C3 aksesibilitas · C4 kenapa tanpa supabase-js

Interaksi lain: klik atau arahkan kursor ke langkah Analysis–Launch di cover untuk melihat cara kerja Raven; di slide Sprint, klik kartu sprint untuk detailnya dan klik tahap alur kerja (atau "Majukan tugas") untuk menggerakkan contoh tugas dari Todo sampai Done.

## Membuat PDF untuk dibagikan

File jadi: `Raven-Pitch-Deck.pdf` (32 halaman, rasio 16:9). Isinya dibuat dari mode cetak, bukan dari tombol cetak biasa, karena mencetak halaman slide langsung hanya menghasilkan 2 halaman.

- Mode cetak menyusun tiap slide menjadi satu halaman dengan semua poin sudah tampil. Slide yang isinya baru muncul lewat klik dicetak per keadaan penting: tab Uji perangkat, aksesibilitas, dan SUS (3 halaman), status Loading, Error, Empty, dan Ada data (4 halaman), dua contoh API (2 halaman), serta dua tahap penutup (2 halaman). Slide cadangan C1 sampai C4 ikut sebagai lampiran.
- Slide yang berisi daftar panjang (hasil uji 45 baris, 114 issue Jira) hanya menampilkan bagian atas daftarnya. Daftar lengkapnya bisa dibuka di tampilan interaktif.
- Cara membuat ulang setelah ada perubahan: buka `index.html?print` di Edge atau Chrome, tekan Ctrl+P, pilih Simpan sebagai PDF, margin Tidak ada, dan aktifkan Grafik latar. Atau lewat perintah (sesuaikan lokasi Edge):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --virtual-time-budget=60000 --no-pdf-header-footer --print-to-pdf="Raven-Pitch-Deck.pdf" "file:///$PWD/index.html?print"
```

- Tambahkan `&p=5` di alamat (`index.html?print&p=5`) untuk melihat satu halaman saja.

## Sebelum presentasi

- Slide 14, 15, dan 16 memakai hasil uji dari `Test_case_Raven_hasil_revisi.xlsx` (45 test case: 44 lulus, 0 gagal, 1 belum diuji, yaitu ADL-07). Datanya ada di `js/testdata.js`; kalau Excel diperbarui, ekstrak ulang ke file itu. Empat test case validasi (ADK-02, ADK-03, ADK-07, ADT-02) lulus setelah harapannya direvisi pada 22 Des 2026 tanpa uji ulang, dan IMG-03 lulus setelah satu baris kode di `ImageField.vue` diperbaiki dan diverifikasi manual. CON-03, IMG-02, dan IMG-04 diuji ke backend production pada 27 Des 2026. Pastikan perbaikan `ImageField.vue` benar-benar ada di repo proyek dan sudah di-deploy sebelum slide ini ditampilkan.
- Kolom "Tindak lanjut (usulan)" di slide 16 adalah analisis atas hasil uji dan kode, bukan perbaikan yang sudah dikerjakan. Sesuaikan kalau tim sudah memperbaikinya.
- Slide 12 (API) dan data di tampilan "Ada data" slide 13 adalah contoh bentuk data, bukan data asli. Tunjukkan request-response asli lewat demo di website (DevTools, tab Network).
- Slide 17 bersumber dari komentar hasil uji di Jira RVN-97 (lintas perangkat) dan RVN-109 (aksesibilitas) tertanggal 9 Des 2026, serta status tugas SUS di board. Jira tidak mencatat angka skor SUS, jadi slide hanya menyebut bahwa rekap dan laporannya selesai. Tambahkan skor rata-rata di `js/slides.js` (bagian `uxTabs`) kalau datanya ada.
- Slide 19 dan 20 memakai data board Jira RVN yang dibaca langsung pada 27 Des 2026 (114 issue, 111 selesai, 3 epic masih To Do) di `js/jiradata.js`. Kalau status di Jira berubah sebelum presentasi, ambil ulang datanya.
- Slide "Jejak di GitHub" (riwayat commit dan PR) tidak disertakan dalam versi ini. Versi yang memuatnya ada di riwayat Git (commit `c5c4160`).
- Isi teks ada di `index.html`; data tim, heuristik, dan interaksi ada di `js/slides.js`.
