# Contributing to JAGOSMASH POS

Terima kasih atas ketertarikan Anda untuk berkontribusi! Dokumen ini menjelaskan alur kerja yang dipakai proyek ini.

## Menyiapkan Environment

1. Fork repositori dan clone hasil fork Anda.
2. Ikuti langkah instalasi pada [README](README.md#memulai).
3. Buat branch baru dari `main`:

   ```bash
   git checkout -b feat/nama-fitur
   ```

## Aturan Branch

| Prefix | Kegunaan | Contoh |
| :--- | :--- | :--- |
| `feat/` | Fitur baru | `feat/pos-checkout` |
| `fix/` | Perbaikan bug | `fix/low-stock-count` |
| `docs/` | Dokumentasi | `docs/setup-guide` |
| `refactor/` | Refactor tanpa mengubah perilaku | `refactor/table-component` |
| `chore/` | Tooling & maintenance | `chore/update-deps` |

## Commit Message

Gunakan format [Conventional Commits](https://www.conventionalcommits.org):

```text
<type>(<scope>): <deskripsi singkat>
```

Contoh:

```text
feat(dashboard): tambah filter grafik penjualan
fix(seed): perbaiki relasi produk dan brand
docs(readme): lengkapi panduan instalasi
```

## Standar Kode

- Gunakan **TypeScript** dan hindari `any` kecuali benar-benar diperlukan.
- Ikuti **ESLint** (`npm run lint`) dan pastikan build berhasil (`npm run build`).
- Gunakan komponen dari `src/components/ui` dan token warna di `src/app/globals.css` agar tampilan konsisten.
- Pertahankan penamaan file dan folder yang sudah ada.
- Sertakan data contoh (mock) hanya jika modul belum terhubung ke database, dan beri catatan yang jelas.

## Pull Request

1. Pastikan `npm run lint` dan `npm run build` lulus.
2. Isi template pull request dengan ringkasan perubahan dan langkah pengujian.
3. Sertakan screenshot untuk perubahan UI bila memungkinkan.
4. Jaga pull request tetap kecil dan fokus pada satu topik.

## Melaporkan Bug

Gunakan [issue template](.github/ISSUE_TEMPLATE/bug_report.yml) dan sertakan:

- langkah reproduksi,
- perilaku yang diharapkan vs aktual,
- versi Node.js dan sistem operasi,
- screenshot atau log error bila ada.
