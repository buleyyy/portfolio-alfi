# college-practicum-projects images

Folder ini disiapkan untuk foto college-practicum-projects.

- `cover.jpg` — cover kartu + header modal (rasio 16:10, ideal 1600x1000)
- `01.jpg`, `02.jpg`, `03.jpg` — screenshot tambahan untuk galeri (rasio 4:3)

Setelah file ditaruh di sini, aktifkan path-nya di `app/site-config.ts`
(baris yang masih dikomentari di objek `images` milik college-practicum-projects):

```ts
images: {
  cover: "/assets/projects/college-practicum-projects/cover.jpg",
  gallery: ["/assets/projects/college-practicum-projects/01.jpg"],
},
```
