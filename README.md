# Python Playground

Website latihan Python yang berjalan 100% di browser. Tidak ada backend, tidak ada
`python app.py`, tidak perlu buka CMD.

Python dijalankan lewat [Pyodide](https://pyodide.org) — CPython yang dikompilasi ke
WebAssembly. Setiap eksekusi berjalan di Web Worker terpisah, jadi loop tak berujung
bisa dihentikan tanpa membekukan halaman.

## Fitur

- 35 materi dasar Python: tipe data, kontrol alur, fungsi, OOP, error handling, file, algoritma
- Editor dengan penomoran baris dan tombol Jalankan (Ctrl+Enter)
- Output real-time, error ditampilkan lengkap dengan traceback dan penanda baris
- Kotak stdin untuk melayani `input()`
- Tombol Stop untuk menghentikan eksekusi
- Kode & materi terakhir tersimpan di localStorage

## Struktur
