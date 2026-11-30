# cyberspace-2024 images

Folder ini disiapkan untuk foto cyberspace-2024.

- `cover.jpg` — cover kartu + header modal (rasio 16:10, ideal 1600x1000)
- `01.jpg`, `02.jpg`, `03.jpg` — screenshot tambahan untuk galeri (rasio 4:3)

Setelah file ditaruh di sini, aktifkan path-nya di `app/site-config.ts`
(baris yang masih dikomentari di objek `images` milik cyberspace-2024):

```ts
images: {
  cover: "/assets/organizations/cyberspace-2024/cover.jpg",
  gallery: ["/assets/organizations/cyberspace-2024/01.jpg"],
},
```
