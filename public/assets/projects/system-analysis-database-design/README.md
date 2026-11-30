# system-analysis-database-design images

Folder ini disiapkan untuk foto system-analysis-database-design.

- `cover.jpg` — cover kartu + header modal (rasio 16:10, ideal 1600x1000)
- `01.jpg`, `02.jpg`, `03.jpg` — screenshot tambahan untuk galeri (rasio 4:3)

Setelah file ditaruh di sini, aktifkan path-nya di `app/site-config.ts`
(baris yang masih dikomentari di objek `images` milik system-analysis-database-design):

```ts
images: {
  cover: "/assets/projects/system-analysis-database-design/cover.jpg",
  gallery: ["/assets/projects/system-analysis-database-design/01.jpg"],
},
```
