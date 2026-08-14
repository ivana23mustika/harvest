# 🌾 Kebun Mandarin Cilik (萌萌小农场 / Cute Mandarin Farm)

Game simulasi bertani santai (*cozy farming*) bergaya **Harvest Moon** yang dirancang khusus untuk membantu anak-anak **Kelas 1 SD** (usia 6–7 tahun) belajar dasar-dasar **Bahasa Mandarin** secara interaktif dan menyenangkan.

---

## 🌟 Fitur Utama Permainan

1. **🌾 Ladang Pertanian (农田 Nóngtián)**
   - Gemburkan tanah (**土 tǔ**), pilih dan tanam aneka benih (**种子 zhǒngzi**).
   - Jawab tantangan suara Mandarin untuk menanam benih.
   - Siram air (**水 shuǐ**) dan beri sinar matahari (**日 rì**) untuk mempercepat pertumbuhan.
   - Panen buah manis (**丰收 fēngshōu**) untuk mendapatkan Koin Emas (🪙) dan EXP (⭐).

2. **🐄 Kandang & Padang Hewan Ternak (牧场 Mùchǎng)**
   - Berinteraksi dengan Sapi (**牛 niú**), Domba (**羊 yáng**), Ayam (**鸡 jī**), Bebek (**鸭 yā**), Anjing (**狗 gǒu**), Kucing (**猫 māo**), dan Ikan (**鱼 yú**).
   - Beri makan dan kumpulkan hasil ternak: Susu Sapi (**牛奶 niúnǎi**), Telur Ayam (**鸡蛋 jīdàn**), dan Bulu Domba (**羊毛 yángmáo**).

3. **🏬 Pasar & Misi Penduduk Desa (集市与订单 Jíshì)**
   - Selesaikan pesanan harian dari Paman Li (李叔叔), Xiao Mei (小美), Panda BaoBao (宝宝), Nenek Wang (王奶奶), dan Guru Chen (陈老师).
   - Toko dekorasi kebun: Pasang Orang-orangan Sawah (稻草人), Kincir Angin (小风车), Kolam Bebek (小池塘), dan Taman Bunga (花圃).

4. **📖 Buku Ajaib Hanzi & Latihan Menulis (魔法汉字书)**
   - Flashcards materi Mandarin Kelas 1 SD: Angka 1-10, Alam, Buah/Sayur, Hewan, Warna, Salam, dan Anggota Tubuh.
   - Dilengkapi pelafalan suara asli (🔊) serta **mode suara pelan (🐢)**.
   - Kanvas latihan menulis goresan karakter Hanzi di kotak kaligrafi **米字格 (Mǐ Zì Gé)**.

5. **🎮 Arena Mini-Games Edukasi (小游戏乐园)**
   - **Tangkap Buah (接水果)**: Gerakkan keranjang untuk menangkap buah sesuai audio Mandarin yang dibacakan.
   - **Kartu Memori (翻翻乐)**: Cocokkan pasangan karakter Hanzi dengan gambar & pinyin.
   - **Tebak Suara (听音猜词)**: Tebak nama dan suara hewan dalam bahasa Mandarin.

6. **🎵 Efek Suara & Musik Santai**
   - Efek suara retro 8-bit & BGM Kalimba menggunakan Web Audio API.
   - Cuaca dinamis: Hari Cerah (☀️) dan Hujan Sejuk (🌧️).
   - Penyimpanan otomatis (*Auto-save*) ke browser LocalStorage.

---

## 🚀 Cara Menjalankan Secara Online (GitHub Pages)

1. Upload seluruh berkas proyek ke repository GitHub Anda.
2. Di halaman repository GitHub, buka menu **Settings** > **Pages**.
3. Pada bagian **Build and deployment** > **Source**, pilih `Deploy from a branch`.
4. Pilih branch `main` (atau `master`) dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1-2 menit, game Anda akan live dan bisa dimainkan lewat link:
   `https://<username-anda>.github.io/<nama-repo>/`

---

## 💻 Cara Menjalankan Secara Lokal

Cukup buka berkas `index.html` langsung menggunakan peramban web apa saja (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari). Tidak memerlukan instalasi server atau dependensi tambahan.

---

## 📂 Struktur Berkas

```text
├── index.html          # Halaman utama game
├── style.css           # Styling visual cute Harvest Moon & tata letak responsif
├── js/
│   ├── app.js          # Controller utama game & LocalStorage
│   ├── audio.js        # Web Audio Synthesizer & Web Speech API Mandarin
│   ├── barn.js         # Logika kandang hewan & interaksi pakan
│   ├── book.js         # Kamus flashcard & kanvas kaligrafi 米字格
│   ├── curriculum.js   # Database materi Mandarin Kelas 1 SD
│   ├── farm.js         # Logika ladang bertani & pertumbuhan tanaman
│   ├── market.js       # Pasar desa, misi pesanan & dekorasi
│   └── minigames.js    # Mini-game tangkap buah, kartu memori, & kuis suara
└── README.md           # Dokumentasi proyek
```
