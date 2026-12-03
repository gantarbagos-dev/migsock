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

- `KICK_SEND_TIMEOUT` — batas waktu untuk memperoleh lock pengiriman WebSocket. Timeout ini tidak membatalkan frame yang sudah mulai ditulis, agar pembatalan di tengah frame tidak merusak koneksi. Default `0.04` detik (40 ms); nilai yang diterima `0.04`–`30` detik.
- Timeout ini **bukan** waktu tunggu konfirmasi target benar-benar keluar dari room. Konfirmasi tetap bergantung pada event upstream (`room.participant.kicked` / event sejenis), dan controller saat ini tidak menunggu event tersebut per target.
- Batas rate tetap `200` percobaan per WebSocket dalam jendela `500` ms, kecuali nilai per job lebih rendah.

Contoh override saat menjalankan:

```bash
KICK_SEND_TIMEOUT=0.04 ./start.sh
```

## Timer Auto KICK ALL dari Developer MIG33 API

- Backend hanya memulai countdown dari event `room.kick.state` yang berisi timer API yang valid.
- Prioritas sumber waktu: `remaining_ms` dari payload API, lalu durasi yang tertulis di `status_message`/`message` API.
- Jika kedua sumber tersebut tidak tersedia atau tidak valid, countdown ditandai tidak tersedia dan Auto KICK ALL tidak dijalankan.
- `countdownMs` yang dikirim antarmuka masih diterima demi kompatibilitas API lama, tetapi tidak digunakan sebagai timer pengganti.
- Timestamp event Unix (detik/milidetik) atau ISO-8601 dengan zona waktu dipakai untuk mengurangi umur event sebelum membuat deadline monotonic backend.
- Browser hanya menampilkan update countdown dari backend; event mentah dari upstream tidak lagi memulai timer lokal.


### On-demand kick payload serialization + single sender per WebSocket

Kick payloads are serialized on demand for each send and are not retained in a
frontend or backend payload cache. The existing bounded per-WS FIFO queue
(capacity 256), exactly one shared writer per WebSocket, and per-WS
rolling-window limiter remain in place.

### Penerapan batch Target dan Socket

- Backend memakai satu global loop controller untuk seluruh WebSocket pada fase yang sedang berjalan; tidak ada lagi satu loop target independen untuk setiap WS.
- `Target Apply` (`targetApplyEvery`) dihitung sekali secara global: setelah setiap N posisi target, semua WS pada shard yang sedang dijadwalkan menyelesaikan target tersebut, lalu controller menunggu `Delay Target` sebelum maju ke batch target berikutnya.
- `Socket Apply` (`socketApplyEvery`) membagi WS aktif menjadi shard berisi maksimal N socket. Untuk setiap target, satu shard menyelesaikan pengiriman ke seluruh WS di dalamnya sebelum controller menunggu `Delay Socket` dan melanjutkan ke shard berikutnya.
- Pada Split Socket, satu controller global menjalankan Group 1 terlebih dahulu. Countdown split berjalan bersamaan; Group 2 dimulai setelah Group 1 selesai dan timer split terpenuhi. Group 2 memakai `Delay Socket Split` serta `Delay Target Split`.
- Fanout replacement tetap memakai shared sender per WS dan mengikuti pembatasan shard.
- Semua pengiriman tetap melewati satu shared writer per WebSocket dan rate limiter yang sudah ada. Pengaturan batch tidak menaikkan batas rate.

## Optimasi render UI (2026-12-03)
- Log respons API Kick kini dikumpulkan dalam batch singkat sebelum DOM diperbarui; batas 300 entri tetap dipertahankan.
- Auto-scroll log hanya berjalan jika pengguna memang sedang berada dekat bagian bawah log.
- Baris participant diindeks berdasarkan username sehingga penghapusan target terkonfirmasi tidak perlu memindai seluruh elemen DOM.
- Animasi/transisi dekoratif dinonaktifkan selama Kick All aktif untuk mengurangi beban paint/layout di perangkat mobile.
- Indikator progres menampilkan jumlah target unik yang sudah mendapat konfirmasi backend/API. Angka ini adalah konfirmasi aktual, bukan estimasi jumlah paket yang dikirim.
- Algoritma pengiriman Kick, antrean, lock, urutan target, delay, rate limit, dan backend tidak diubah.
