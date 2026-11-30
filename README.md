# MigSock

Aplikasi backend Python dengan antarmuka web di folder `public/`.

## Isi arsip

- `app.py` — server dan backend aplikasi.
- `auth.py` — autentikasi dan pengelolaan akun.
- `auth.db` — database akun yang sudah ada; jangan hapus jika ingin mempertahankan data akun.
- `requirements.txt` — dependensi Python.
- `start.sh` — memasang dependensi dan menjalankan aplikasi.
- `stop.sh` — skrip penghentian proses.
- `doctor.sh` — pemeriksaan lingkungan, sintaks, dan endpoint lokal.
- `public/` — halaman login, panel utama, panel admin, dan logo.

## Menjalankan

```bash
chmod +x start.sh stop.sh doctor.sh
./start.sh
```

Secara default aplikasi berjalan pada port `3000`. Untuk mengganti port:

```bash
PORT=8080 ./start.sh
```

Pemeriksaan instalasi:

```bash
./doctor.sh
```

## Catatan database

`auth.db` menyimpan data akun dan pengaturan autentikasi. Buat salinan cadangan sebelum mengganti arsip atau memperbarui aplikasi. Jangan membagikan database ini kepada pihak lain.
