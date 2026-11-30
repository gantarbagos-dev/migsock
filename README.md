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

## Pengaturan timeout KICK ALL

- `KICK_SEND_TIMEOUT` — batas waktu untuk memperoleh lock pengiriman dan menyelesaikan penulisan pesan ke upstream WebSocket. Default versi ini `5.0` detik; nilai yang diterima `0.1`–`30` detik.
- Timeout ini **bukan** waktu tunggu konfirmasi target benar-benar keluar dari room. Konfirmasi tetap bergantung pada event upstream (`room.participant.kicked` / event sejenis), dan controller saat ini tidak menunggu event tersebut per target.
- Batas rate tetap `200` percobaan per WebSocket dalam jendela `500` ms, kecuali nilai per job lebih rendah.

Contoh override saat menjalankan:

```bash
KICK_SEND_TIMEOUT=8 ./start.sh
```
