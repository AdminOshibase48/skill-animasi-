# Isian episode.json

Isi: [kerangka](#kerangka) · [tokoh](#tokoh) · [shot](#shot) · [aktor](#aktor) · [benda](#benda) · [kamera](#kamera) · [latar](#latar-dan-waktu) · [suara](#suara) · [resep](#resep-shot)

Koordinat dalam meter. Lantai di y=0. x ke kanan, z mendekati penonton. Titik [0,0] adalah panggung kosong; kamera biasanya di z positif. Tinggi tokoh sekitar 1,8.

## Kerangka
```json
{"judul":"...","waktu":"siang","latar":"kampung","musik":"misteri","tokoh":{...},"shot":[...],"ekor":1.4}
```
`waktu`, `latar`, `musik` adalah bawaan dan bisa diganti di tiap shot. Pilihan lain: `sukuPerDetik` (tempo tanpa rekaman, 7.6), `captionY` (0.7), `warnaSorot`, `caption:false`, `tutupGelap:false`, `lebar`/`tinggi` (1080x1920), `eksposur`.

## Tokoh
```json
"budi":{"kulit":"#c98f63","rambut":{"gaya":"ikal","warna":"#3a2a22"},"baju":{"warna":"#4d7ea8","pola":"lurik","warna2":"#f2ead9"},"bawahan":{"jenis":"celana","warna":"#3a4256","pendek":true},"tinggi":0.85}
```
- `rambut.gaya`: poni, jambul, belah, ikal, panjang, kepang, sanggul, botak, jilbab
- `baju.pola` / `bawahan.pola`: polos, garis, lurik, kotak, bunga, batik, anyam. `warna2` warna motifnya.
- `bawahan.jenis`: celana, rok, sarung. `lenganPendek`, `bawahan.pendek`, `alas` (warna sepatu)
- `topi`: peci, caping, helm. `kumis`, `janggut`, `syal` diisi warna. `kacamata`, `tua` diisi true.
- `tinggi`: 1 dewasa, 0.8 anak, 0.92 lansia

Beri tiap tokoh satu warna baju khas supaya dikenali dari jauh.

## Shot
```json
{"teks":"Aku tanya Ibu.","latar":"rumah","waktu":"malam","aktor":[...],"benda":[...],"kamera":{...},"sfx":["denting"],"sorot":["ibu"]}
```
- `teks`: potongan narasi untuk shot ini. Potong di jeda alami.
- `jeda`: detik hening tambahan sesudahnya (hanya tanpa rekaman). Pakai sebelum kejutan.
- `sorot`: kata (huruf kecil, tanpa tanda baca) yang captionnya kuning. Paling banyak satu per dua atau tiga shot.
- `partikel`: hujan, kunang, daun, debu, salju. `kilat`: true untuk kilatan putih.
- `cahaya`: `[{"pos":[x,y,z],"warna":"#ffb765","kuat":8,"jauh":8}]`, berguna untuk benda penting waktu malam.

## Aktor
`{"id":"budi","pos":[x,z],"hadap":0,"pose":"diam","wajah":"datar"}`
- `pos`: [x,z] atau [x,z,tinggi]. `ke`: [x,z] untuk bergerak selama shot; arah hadap dan pose jalan otomatis. Jarak wajar: 1 sampai 1,5 m per detik jalan, 3 m lari.
- `hadap`: derajat. 0 menghadap kamera (+z), 90 ke kanan layar, -90 ke kiri, 180 membelakangi.
- `pose`: diam, jalan, lari, duduk, bersila, jongkok, tidur, tunjuk, tunjukAtas, angkat, lambai, takut, sedih, pikir, pegang, pinggang, loncat, salto, joget, joget2, joget3
- `loncat`: berulang tiap 0,8 detik, bisa sambil `ke`; atur `tinggiLoncat` (0.6 m). `salto`: sekali per shot, beri shot 1 sampai 1,8 detik.
- `joget` goyang badan, `joget2` tangan di atas, `joget3` berputar. Tempo lewat `bpm` (120). Joget ramai-ramai kompak secara bawaan; `beda:true` membuat tiap orang tidak serempak.
- `wajah`: datar, senyum, tawa, kaget, sedih, nangis, marah, takut, licik, tidur, bingung, teriak, haru, malas. `wajah2` menggantinya di tengah shot, bagus untuk reaksi.
- `bicara`: true menggerakkan mulut saat kata terucap. `kaget`: true membuatnya terlonjak.
- `tengok`, `tunduk`: derajat kepala. `pegang`: jenis benda di tangan kanan, dengan `pegangOpsi`.
- `duduk` di bangku: tinggi = 0.28 di tanah, 0.67 di teras rumah kampung (lantai teras 0.25, z sekitar -1.8).

## Benda
`{"id":"p","jenis":"pohon","pos":[x,y,z],"putar":[0,45,0],"skala":1}`
- Jenis: pohon, pisang, tunas, rumah, kios, cangkir, gantungan, meja, bangku, tikar, lentera, ember, kertas, surat, peti, motor, perahu, kentongan, api, batu, lemari, kasur, papan, awan, makhluk, rakit
- Opsi: pohon `tinggi` `warna` `benih`; rumah `warna` `atap` `panggung`; ember `isi`; bangku `panjang`; banyak yang menerima `warna`.
- Gerak: `skala:[0,1]` tumbuh dengan pantulan (`halus:true` tanpa pantulan), `ke:[x,y,z]`, `pusing` derajat, `goyang`.
- **makhluk**: `tinggi`, `warna`, `mata` (jumlah), `warnaMata`, `mulut:false`, `benih`. Selalu bergoyang dan berkedip.
- **rakit** untuk benda apa pun yang belum ada, dari bentuk dasar:
```json
{"id":"radio","jenis":"rakit","pos":[0,0.6,0],"bagian":[
 {"bentuk":"kotak","ukuran":[0.5,0.3,0.15],"warna":"#a5402f","pos":[0,0.15,0]},
 {"bentuk":"tabung","ukuran":[0.09,0.09,0.02],"warna":"#222222","pos":[-0.12,0.15,0.08],"putar":[90,0,0]}]}
```
Bentuk dan `ukuran`: kotak [x,y,z], bola [r], tabung [rAtas,rBawah,t], kerucut [r,t], cincin [r,tebal]. Tambahan: `pola`, `putar` derajat, `gepeng` [x,y,z], `lengkung`, `opsi:{"nyala":1}` untuk menyala, `opsi:{"tembus":0.5}`. Rakit makhluk utama dari sini supaya khas; 8 sampai 20 bagian sudah cukup.

## Kamera
Cara mudah: `{"jenis":"dekat","target":"budi","arah":20,"gerak":"dorong"}`
- `jenis`: wajah, dekat, sedang, penuh, lebar, jauh, detail. `jarak` menggantinya.
- `target`: id tokoh, id benda, titik [x,y,z], atau dua tokoh ["a","b"] (jarak melebar otomatis). Bawaan: aktor pertama.
- `arah`: derajat dari depan tokoh, mengikuti arah hadapnya. 0 depan, 30 tiga perempat, 180 punggung. `dunia:true` mengabaikan arah hadap.
- `tinggi`: derajat kamera. Bawaan 6; -10 dari bawah (berkuasa, seram), 40 dari atas (kecil, kesepian).
- `gerak`: dorong, mundur, geser, orbit, naik, diam. `kuat` pengalinya. `getar` 1-2 untuk debum. `miring` derajat untuk rasa janggal.
- `geserX`, `geserY`: geser bingkai. `fov` bawaan 38.

Cara bebas: `{"dari":[x,y,z],"ke":[x,y,z],"dari2":[x,y,z],"ke2":[x,y,z],"fokus":"budi"}`. Isi `fokus` dengan yang wajib terlihat supaya `--periksa` ikut mengawasinya.

Layar tegak itu sempit: di jarak 6 m lebarnya hanya sekitar 2,3 m. Susun ke depan dan belakang, bukan berjajar.

## Latar dan waktu
- `kampung`: rumah utama di z=-5, teras z -3.4 sampai -1.6, halaman kosong di tengah, jalan di x 3 sampai 6. Opsi `{"jenis":"kampung","rumah":"#hex","atap":"#hex"}` untuk rumah milik orang berbeda.
- `rumah`: ruang dalam 8x8, jendela di z=-3, lemari kiri, kasur kanan, tikar tengah. Kamera di z di bawah 4 dan |x| di bawah 3.5.
- `sawah`: pematang sepanjang x di z=0 (tinggi 0.12), saung di [4.2,-4].
- `hutan`: tanah kosong radius 4, pohon di sekelilingnya.
- `dermaga`: papan selebar 3 dari z 5.5 ke -5.5, air di y=-0.75, rumah panggung di belakang.
- `pasar`: lorong di antara kios x=±3.4, lampu hias di atas.
- `kosong`: tanah dan bukit saja, isi sendiri.

`waktu`: pagi, siang, sore, malam, kabut, mendung, kenangan.

**Berubah di dalam satu shot:** isi dua waktu, misalnya `"waktu":["siang","malam"]` atau `["malam","pagi"]`. Langit, matahari, bulan, bintang, dan lampu rumah ikut berganti. Beri shot 2 sampai 3 detik (`durasi` atau `jeda`), kamera lebar yang memperlihatkan langit, dan gerak `diam`.

Ganti waktu adalah cara termurah memberi tahu penonton bahwa adegan pindah.

## Suara
- `musik`: misteri, hangat, tegang, lucu, hening. Berlaku terus sampai diganti. `hening` tepat sebelum kejutan sangat ampuh.
- `sfx`: wus, pop, debum, tetes, tumbuh, langkah, kentongan, denting, kaget, petir, bisik, geram, gong, motor, kresek. Bentuk lengkap: `{"jenis":"pop","pada":0.5,"kuat":0.8}`; `pada` 0 sampai 1 dalam shot.
- Cukup satu efek di sekitar separuh shot. Suasana malam, angin, dan hujan ditambahkan otomatis.

## Resep shot
- **Aturan terjadi**: benda `skala:[0,1]`, tokoh kecil di samping `wajah:"kaget"`, sfx `tumbuh` lalu `debum`.
- **Berpikir**: wajah, `wajah2` berbeda, gerak dorong `kuat:2`, musik hening.
- **Takut**: kamera belakang tokoh (`arah:180`, sedang), makhluk besar di z jauh, `tinggi:-6`.
- **Petunjuk**: jenis detail ke benda, sfx denting, kata disorot.
- **Dialog**: satu shot berdua, lalu wajah A `arah:20`, lalu wajah B `arah:-20`.
- **Menghitung**: 3 shot pendek beruntun dengan bingkai sama persis, jumlah benda bertambah. Ini satu-satunya saat bingkai boleh diulang.
- **Gema akhir**: kamera mundur pelan, `ekor` 1.4 sampai 2.
