# it-troubleshooting-handbook images

Folder ini disiapkan untuk foto it-troubleshooting-handbook.

- `cover.jpg` — cover kartu + header modal (rasio 16:10, ideal 1600x1000)
- `01.jpg`, `02.jpg`, `03.jpg` — screenshot tambahan untuk galeri (rasio 4:3)

Setelah file ditaruh di sini, aktifkan path-nya di `app/site-config.ts`
(baris yang masih dikomentari di objek `images` milik it-troubleshooting-handbook):

```ts
images: {
  cover: "/assets/projects/it-troubleshooting-handbook/cover.jpg",
  gallery: ["/assets/projects/it-troubleshooting-handbook/01.jpg"],
},
```
