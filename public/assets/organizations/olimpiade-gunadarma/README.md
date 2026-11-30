# olimpiade-gunadarma images

Folder ini disiapkan untuk foto olimpiade-gunadarma.

- `cover.jpg` — cover kartu + header modal (rasio 16:10, ideal 1600x1000)
- `01.jpg`, `02.jpg`, `03.jpg` — screenshot tambahan untuk galeri (rasio 4:3)

Setelah file ditaruh di sini, aktifkan path-nya di `app/site-config.ts`
(baris yang masih dikomentari di objek `images` milik olimpiade-gunadarma):

```ts
images: {
  cover: "/assets/organizations/olimpiade-gunadarma/cover.jpg",
  gallery: ["/assets/organizations/olimpiade-gunadarma/01.jpg"],
},
```
