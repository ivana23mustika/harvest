/**
 * DATA KURIKULUM BAHASA MANDARIN KELAS 1 SD (小学一年级华语)
 * Sesuai dengan materi dasar SD: Angka, Alam/Pertanian, Tanaman & Buah, Hewan, Warna, Salam & Frasa Sehari-hari.
 */

const MANDARIN_CURRICULUM = {
  // 1. ANGKA & BERHITUNG (数字)
  numbers: [
    { id: 'num_1', hanzi: '一', pinyin: 'yī', tone: 1, arti: 'Satu', category: 'Angka', strokes: 1, icon: '1️⃣', strokeOrder: ['M 20 50 L 80 50'] },
    { id: 'num_2', hanzi: '二', pinyin: 'èr', tone: 4, arti: 'Dua', category: 'Angka', strokes: 2, icon: '2️⃣', strokeOrder: ['M 30 35 L 70 35', 'M 20 65 L 80 65'] },
    { id: 'num_3', hanzi: '三', pinyin: 'sān', tone: 1, arti: 'Tiga', category: 'Angka', strokes: 3, icon: '3️⃣', strokeOrder: ['M 30 30 L 70 30', 'M 35 50 L 65 50', 'M 20 70 L 80 70'] },
    { id: 'num_4', hanzi: '四', pinyin: 'sì', tone: 4, arti: 'Empat', category: 'Angka', strokes: 5, icon: '4️⃣', strokeOrder: ['M 25 25 L 25 75', 'M 25 25 L 75 25 L 75 75', 'M 40 40 L 40 60', 'M 60 40 L 60 60', 'M 25 75 L 75 75'] },
    { id: 'num_5', hanzi: '五', pinyin: 'wǔ', tone: 3, arti: 'Lima', category: 'Angka', strokes: 4, icon: '5️⃣', strokeOrder: ['M 25 25 L 75 25', 'M 50 25 L 40 55', 'M 40 55 L 75 55 L 75 75', 'M 20 75 L 80 75'] },
    { id: 'num_6', hanzi: '六', pinyin: 'liù', tone: 4, arti: 'Enam', category: 'Angka', strokes: 4, icon: '6️⃣', strokeOrder: ['M 50 20 L 50 35', 'M 20 45 L 80 45', 'M 35 55 L 25 75', 'M 65 55 L 75 75'] },
    { id: 'num_7', hanzi: '七', pinyin: 'qī', tone: 1, arti: 'Tujuh', category: 'Angka', strokes: 2, icon: '7️⃣', strokeOrder: ['M 20 45 L 80 40', 'M 50 20 L 50 65 Q 50 80 70 80'] },
    { id: 'num_8', hanzi: '八', pinyin: 'bā', tone: 1, arti: 'Delapan', category: 'Angka', strokes: 2, icon: '8️⃣', strokeOrder: ['M 45 35 L 25 75', 'M 55 30 L 75 80'] },
    { id: 'num_9', hanzi: '九', pinyin: 'jiǔ', tone: 3, arti: 'Sembilan', category: 'Angka', strokes: 2, icon: '9️⃣', strokeOrder: ['M 45 25 L 30 75', 'M 30 45 L 70 45 L 70 70 Q 70 85 85 80'] },
    { id: 'num_10', hanzi: '十', pinyin: 'shí', tone: 2, arti: 'Sepuluh', category: 'Angka', strokes: 2, icon: '🔟', strokeOrder: ['M 20 50 L 80 50', 'M 50 20 L 50 80'] }
  ],

  // 2. ELEMEN ALAM & PERTANIAN (自然与农田)
  nature: [
    { id: 'nat_water', hanzi: '水', pinyin: 'shuǐ', tone: 3, arti: 'Air', category: 'Alam', strokes: 4, desc: 'Penting untuk menyiram tanaman!', icon: '💧', strokeOrder: ['M 50 20 L 50 75 Q 50 85 40 80', 'M 25 40 L 40 55', 'M 20 70 L 40 55', 'M 75 35 L 55 55', 'M 55 55 L 80 80'] },
    { id: 'nat_sun', hanzi: '日', pinyin: 'rì', tone: 4, arti: 'Matahari / Hari', category: 'Alam', strokes: 4, desc: 'Sinar matahari menghangatkan kebun', icon: '☀️', strokeOrder: ['M 30 25 L 30 75', 'M 30 25 L 70 25 L 70 75', 'M 30 50 L 70 50', 'M 30 75 L 70 75'] },
    { id: 'nat_wood', hanzi: '木', pinyin: 'mù', tone: 4, arti: 'Kayu / Pohon', category: 'Alam', strokes: 4, desc: 'Pohon rindang di tepi kebun', icon: '🪵', strokeOrder: ['M 20 40 L 80 40', 'M 50 20 L 50 80', 'M 50 40 L 25 75', 'M 50 40 L 75 75'] },
    { id: 'nat_soil', hanzi: '土', pinyin: 'tǔ', tone: 3, arti: 'Tanah', category: 'Alam', strokes: 3, desc: 'Tanah subur untuk menanam', icon: '🌱', strokeOrder: ['M 30 40 L 70 40', 'M 50 20 L 50 75', 'M 15 75 L 85 75'] },
    { id: 'nat_field', hanzi: '田', pinyin: 'tián', tone: 2, arti: 'Ladang / Sawah', category: 'Alam', strokes: 5, desc: 'Petak ladang tempat sayur tumbuh', icon: '🌾', strokeOrder: ['M 25 25 L 25 75', 'M 25 25 L 75 25 L 75 75', 'M 50 25 L 50 75', 'M 25 50 L 75 50', 'M 25 75 L 75 75'] },
    { id: 'nat_grass', hanzi: '草', pinyin: 'cǎo', tone: 3, arti: 'Rumput', category: 'Alam', strokes: 9, desc: 'Makanan kesukaan sapi dan domba', icon: '🌿' },
    { id: 'nat_flower', hanzi: '花', pinyin: 'huā', tone: 1, arti: 'Bunga', category: 'Alam', strokes: 7, desc: 'Bunga mekar yang cantik dan wangi', icon: '🌸' },
    { id: 'nat_moon', hanzi: '月', pinyin: 'yuè', tone: 4, arti: 'Bulan', category: 'Alam', strokes: 4, desc: 'Bulan di langit malam yang damai', icon: '🌙' },
    { id: 'nat_rain', hanzi: '雨', pinyin: 'yǔ', tone: 3, arti: 'Hujan', category: 'Alam', strokes: 8, desc: 'Hujan menyegarkan ladang', icon: '🌧️' },
    { id: 'nat_seed', hanzi: '种子', pinyin: 'zhǒng zi', tone: 3, arti: 'Benih / Biji', category: 'Pertanian', strokes: 9, desc: 'Benih yang siap ditanam di tanah', icon: '🌰' }
  ],

  // 3. TANAMAN & HASIL PANEN (植物与农作物)
  crops: [
    {
      id: 'crop_carrot',
      hanzi: '胡萝卜',
      pinyin: 'hú luó bo',
      arti: 'Wortel',
      category: 'Tanaman',
      price: 5,
      sellPrice: 15,
      growTime: 7,
      exp: 10,
      icon: '🥕',
      desc: 'Wortel oranye yang manis dan renyah',
      seedName: 'Benih 胡萝卜'
    },
    {
      id: 'crop_strawberry',
      hanzi: '草莓',
      pinyin: 'cǎo méi',
      arti: 'Stroberi',
      category: 'Tanaman',
      price: 8,
      sellPrice: 24,
      growTime: 9,
      exp: 15,
      icon: '🍓',
      desc: 'Stroberi merah manis segar',
      seedName: 'Benih 草莓'
    },
    {
      id: 'crop_tomato',
      hanzi: '番茄',
      pinyin: 'fān qié',
      arti: 'Tomat',
      category: 'Tanaman',
      price: 6,
      sellPrice: 18,
      growTime: 8,
      exp: 12,
      icon: '🍅',
      desc: 'Tomat merah kaya vitamin',
      seedName: 'Benih 番茄'
    },
    {
      id: 'crop_corn',
      hanzi: '玉米',
      pinyin: 'yù mǐ',
      arti: 'Jagung',
      category: 'Tanaman',
      price: 10,
      sellPrice: 30,
      growTime: 12,
      exp: 20,
      icon: '🌽',
      desc: 'Jagung kuning manis lezat',
      seedName: 'Benih 玉米'
    },
    {
      id: 'crop_watermelon',
      hanzi: '西瓜',
      pinyin: 'xī guā',
      arti: 'Semangka',
      category: 'Tanaman',
      price: 15,
      sellPrice: 45,
      growTime: 15,
      exp: 30,
      icon: '🍉',
      desc: 'Semangka besar dan segar',
      seedName: 'Benih 西瓜'
    },
    {
      id: 'crop_apple',
      hanzi: '苹果',
      pinyin: 'píng guǒ',
      arti: 'Apel',
      category: 'Tanaman',
      price: 12,
      sellPrice: 35,
      growTime: 14,
      exp: 25,
      icon: '🍎',
      desc: 'Apel merah ranum dari pohon kebun',
      seedName: 'Bibit Pohon 苹果'
    },
    {
      id: 'crop_rice',
      hanzi: '米',
      pinyin: 'mǐ',
      arti: 'Beras / Padi',
      category: 'Tanaman',
      price: 4,
      sellPrice: 12,
      growTime: 7,
      exp: 8,
      icon: '🌾',
      desc: 'Padi emas dari sawah',
      seedName: 'Benih Padi 米'
    }
  ],

  // 4. HEWAN TERNAK & PELIHARAAN (农场动物)
  animals: [
    {
      id: 'anim_cow',
      hanzi: '牛',
      pinyin: 'niú',
      tone: 2,
      arti: 'Sapi',
      category: 'Hewan',
      sound: 'Moooo~',
      icon: '🐄',
      produce: { id: 'produce_milk', hanzi: '牛奶', pinyin: 'niú nǎi', arti: 'Susu Sapi', price: 20, icon: '🥛' },
      favoriteFood: '草 (Rumput)',
      desc: 'Sapi ramah yang menghasilkan susu segar'
    },
    {
      id: 'anim_sheep',
      hanzi: '羊',
      pinyin: 'yáng',
      tone: 2,
      arti: 'Domba',
      category: 'Hewan',
      sound: 'Mbeeek~',
      icon: '🐑',
      produce: { id: 'produce_wool', hanzi: '羊毛', pinyin: 'yáng máo', arti: 'Bulu Domba', price: 25, icon: '🧶' },
      favoriteFood: '草 (Rumput)',
      desc: 'Domba berbulu lembut dan hangat'
    },
    {
      id: 'anim_chicken',
      hanzi: '鸡',
      pinyin: 'jī',
      tone: 1,
      arti: 'Ayam',
      category: 'Hewan',
      sound: 'Kukuruyuk~',
      icon: '🐔',
      produce: { id: 'produce_egg', hanzi: '鸡蛋', pinyin: 'jī dàn', arti: 'Telur Ayam', price: 10, icon: '🥚' },
      favoriteFood: '米 (Beras/Jagung)',
      desc: 'Ayam petelur yang rajin berkokok di pagi hari'
    },
    {
      id: 'anim_duck',
      hanzi: '鸭',
      pinyin: 'yā',
      tone: 1,
      arti: 'Bebek',
      category: 'Hewan',
      sound: 'Kwek kwek~',
      icon: '🦆',
      produce: { id: 'produce_duck_egg', hanzi: '鸭蛋', pinyin: 'yā dàn', arti: 'Telur Bebek', price: 12, icon: '🪺' },
      favoriteFood: '米 (Beras)',
      desc: 'Bebek lucu yang suka berenang di kolam'
    },
    {
      id: 'anim_dog',
      hanzi: '狗',
      pinyin: 'gǒu',
      tone: 3,
      arti: 'Anjing',
      category: 'Peliharaan',
      sound: 'Guk guk~',
      icon: '🐕',
      desc: 'Anjing penjaga kebun yang setia dan ceria'
    },
    {
      id: 'anim_cat',
      hanzi: '猫',
      pinyin: 'māo',
      tone: 1,
      arti: 'Kucing',
      category: 'Peliharaan',
      sound: 'Meooong~',
      icon: '🐱',
      desc: 'Kucing manis penjaga lumbung padi'
    },
    {
      id: 'anim_fish',
      hanzi: '鱼',
      pinyin: 'yú',
      tone: 2,
      arti: 'Ikan',
      category: 'Hewan Kolam',
      sound: 'Blub blub~',
      icon: '🐟',
      desc: 'Ikan mas berenang ceria di kolam kebun'
    }
  ],

  // 5. WARNA (颜色)
  colors: [
    { id: 'col_red', hanzi: '红', pinyin: 'hóng', tone: 2, arti: 'Merah', colorHex: '#e74c3c', example: '草莓是红色的 (Stroberi berwarna merah)' },
    { id: 'col_yellow', hanzi: '黄', pinyin: 'huáng', tone: 2, arti: 'Kuning', colorHex: '#f1c40f', example: '玉米是黄色的 (Jagung berwarna kuning)' },
    { id: 'col_green', hanzi: '绿', pinyin: 'lǜ', tone: 4, arti: 'Hijau', colorHex: '#2ecc71', example: '草是绿色的 (Rumput berwarna hijau)' },
    { id: 'col_blue', hanzi: '蓝', pinyin: 'lán', tone: 2, arti: 'Biru', colorHex: '#3498db', example: '天空是蓝色的 (Langit berwarna biru)' },
    { id: 'col_white', hanzi: '白', pinyin: 'bái', tone: 2, arti: 'Putih', colorHex: '#ffffff', example: '牛奶是白色的 (Susu berwarna putih)' },
    { id: 'col_black', hanzi: '黑', pinyin: 'hēi', tone: 1, arti: 'Hitam', colorHex: '#2c3e50', example: '泥土有黑色的 (Ada tanah yang hitam)' }
  ],

  // 6. PERCAKAPAN RAMAH & SALAM (问候)
  greetings: [
    { id: 'grt_hello', hanzi: '你好', pinyin: 'nǐ hǎo', arti: 'Halo / Apa kabar', desc: 'Salam ramah saat bertemu teman di kebun', icon: '👋' },
    { id: 'grt_thanks', hanzi: '谢谢', pinyin: 'xiè xie', arti: 'Terima kasih', desc: 'Diucapkan saat menerima bantuan atau hadiah', icon: '🙏' },
    { id: 'grt_welcome', hanzi: '不客气', pinyin: 'bú kè qi', arti: 'Sama-sama / Jangan sungkan', desc: 'Jawaban sopan untuk 谢谢', icon: '😊' },
    { id: 'grt_bye', hanzi: '再见', pinyin: 'zài jiàn', arti: 'Sampai jumpa', desc: 'Diucapkan saat pamitan', icon: '👋' },
    { id: 'grt_morning', hanzi: '早上好', pinyin: 'zǎo shang hǎo', arti: 'Selamat pagi', desc: 'Salam hangat saat matahari terbit di kebun', icon: '🌅' },
    { id: 'grt_good', hanzi: '很好', pinyin: 'hěn hǎo', arti: 'Sangat bagus', desc: 'Pujian saat berhasil panen melimpah', icon: '👍' }
  ],

  // 7. SIFAT, UKURAN & ANGGOTA TUBUH (大小与身体)
  basics: [
    { id: 'bsc_big', hanzi: '大', pinyin: 'dà', tone: 4, arti: 'Besar', desc: '西瓜很大 (Semangka sangat besar)', icon: '🐘' },
    { id: 'bsc_small', hanzi: '小', pinyin: 'xiǎo', tone: 3, arti: 'Kecil', desc: '种子很小 (Benih sangat kecil)', icon: '🐜' },
    { id: 'bsc_many', hanzi: '多', pinyin: 'duō', tone: 1, arti: 'Banyak', desc: '很多水果 (Banyak buah)', icon: '🍎🍏🍎' },
    { id: 'bsc_few', hanzi: '少', pinyin: 'shǎo', tone: 3, arti: 'Sedikit', desc: '水很少 (Sedikit air)', icon: '💧' },
    { id: 'bsc_hand', hanzi: '手', pinyin: 'shǒu', tone: 3, arti: 'Tangan', desc: 'Tangan rajin untuk berkebun', icon: '✋' },
    { id: 'bsc_mouth', hanzi: '口', pinyin: 'kǒu', tone: 3, arti: 'Mulut', desc: 'Mulut untuk makan buah manis', icon: '👄' },
    { id: 'bsc_eye', hanzi: '目', pinyin: 'mù', tone: 4, arti: 'Mata', desc: 'Mata cerah melihat kebun indah', icon: '👁️' }
  ],

  // MISI PESANAN PENDUDUK DESA (订单任务)
  orders: [
    {
      id: 'order_1',
      npcName: 'Paman Li (李叔叔)',
      avatar: '👨‍🌾',
      message: 'Halo Petani Cilik! Bisakah kamu membawakan 2 胡萝卜 (Wortel) untuk makan siang?',
      reqItem: 'crop_carrot',
      reqCount: 2,
      rewardGold: 45,
      rewardExp: 25,
      rewardHanzi: '胡萝卜'
    },
    {
      id: 'order_2',
      npcName: 'Xiao Mei (小美)',
      avatar: '👧',
      message: 'Selamat pagi! Aku ingin membuat jus manis, tolong berikan 2 草莓 (Stroberi) ya!',
      reqItem: 'crop_strawberry',
      reqCount: 2,
      rewardGold: 60,
      rewardExp: 35,
      rewardHanzi: '草莓'
    },
    {
      id: 'order_3',
      npcName: 'Panda BaoBao (宝宝)',
      avatar: '🐼',
      message: 'Yum! Hari ini panas sekali, aku ingin makan 1 西瓜 (Semangka) yang segar!',
      reqItem: 'crop_watermelon',
      reqCount: 1,
      rewardGold: 65,
      rewardExp: 40,
      rewardHanzi: '西瓜'
    },
    {
      id: 'order_4',
      npcName: 'Nenek Wang (王奶奶)',
      avatar: '👵',
      message: 'Cucuku sangat suka makan telur dadar, apakah kamu punya 2 鸡蛋 (Telur Ayam)?',
      reqItem: 'produce_egg',
      reqCount: 2,
      rewardGold: 50,
      rewardExp: 30,
      rewardHanzi: '鸡蛋'
    },
    {
      id: 'order_5',
      npcName: 'Guru Chen (陈老师)',
      avatar: '👩‍🏫',
      message: 'Halo murid pintar! Tolong petikkan 2 苹果 (Apel) merah segar untuk teman sekelas!',
      reqItem: 'crop_apple',
      reqCount: 2,
      rewardGold: 70,
      rewardExp: 45,
      rewardHanzi: '苹果'
    },
    {
      id: 'order_6',
      npcName: 'Kakek Zhang (张爷爷)',
      avatar: '👴',
      message: 'Pagi cerah! Tolong bawakan 1 botol 牛奶 (Susu Sapi) hangat ya!',
      reqItem: 'produce_milk',
      reqCount: 1,
      rewardGold: 55,
      rewardExp: 35,
      rewardHanzi: '牛奶'
    }
  ],

  // DEKORASI KEBUN (农场装饰)
  decorations: [
    { id: 'dec_scarecrow', name: 'Orang-orangan Sawah (稻草人)', price: 50, icon: '🌾🧙‍♂️', desc: 'Menjaga kebun dari burung nakal' },
    { id: 'dec_windmill', name: 'Kincir Angin Mini (小风车)', price: 100, icon: '🎡', desc: 'Berputar ditiup angin sepoi-sepoi' },
    { id: 'dec_pond', name: 'Kolam Bebek (小池塘)', price: 120, icon: '🏞️', desc: 'Kolam jernih tempat bebek berenang' },
    { id: 'dec_flowerbed', name: 'Taman Bunga Cantik (花圃)', price: 35, icon: '🌺🌻🌷', desc: 'Membuat kebun penuh warna' },
    { id: 'dec_fence', name: 'Pagar Kayu Imut (木栅栏)', price: 25, icon: '🪵🧱', desc: 'Pagar kayu rapi gaya Harvest Moon' },
    { id: 'dec_lamp', name: 'Lampu Bintang Kebun (星星路灯)', price: 40, icon: '🏮✨', desc: 'Menerangi kebun di malam hari' }
  ],

  // PENGHARGAAN & STIKER PRESTASI (成就)
  achievements: [
    { id: 'ach_first_plant', title: '🌱 Tunas Pertama (发芽)', desc: 'Menanam dan menyiram benih pertamamu', icon: '🌱' },
    { id: 'ach_first_harvest', title: '🥕 Panen Berlimpah (丰收)', desc: 'Memanen tanaman pertamamu', icon: '🧺' },
    { id: 'ach_animal_friend', title: '🐄 Sahabat Hewan (动物朋友)', desc: 'Memberi makan hewan ternak di kandang', icon: '🐮' },
    { id: 'ach_first_order', title: '⭐ Pesanan Pertama (第一单)', desc: 'Menyelesaikan 1 pesanan dari warga desa', icon: '📜' },
    { id: 'ach_mandarin_kid', title: '🎓 Bintang Mandarin Kelas 1 (华语小明星)', desc: 'Mencoba latihan menulis di Buku Hanzi', icon: '✍️' },
    { id: 'ach_rich_farmer', title: '💰 Petani Makmur (富足小农)', desc: 'Mengumpulkan 150 Koin Emas', icon: '🪙' },
    { id: 'ach_master_catcher', title: '🍎 Juara Tangkap Buah (接果小高手)', desc: 'Mencapai skor 40 di Mini-Game Tangkap Buah', icon: '🏆' }
  ]
};

// Global pool of all vocabulary
const ALL_VOCABULARY = [
  ...MANDARIN_CURRICULUM.numbers,
  ...MANDARIN_CURRICULUM.nature,
  ...MANDARIN_CURRICULUM.crops.map(c => ({ id: c.id, hanzi: c.hanzi, pinyin: c.pinyin, arti: c.arti, category: 'Tanaman', icon: c.icon, desc: c.desc })),
  ...MANDARIN_CURRICULUM.animals.map(a => ({ id: a.id, hanzi: a.hanzi, pinyin: a.pinyin, arti: a.arti, category: 'Hewan', icon: a.icon, desc: a.desc })),
  ...MANDARIN_CURRICULUM.colors.map(co => ({ id: co.id, hanzi: co.hanzi, pinyin: co.pinyin, arti: co.arti, category: 'Warna', icon: '🎨', desc: co.example })),
  ...MANDARIN_CURRICULUM.greetings.map(g => ({ id: g.id, hanzi: g.hanzi, pinyin: g.pinyin, arti: g.arti, category: 'Salam', icon: g.icon, desc: g.desc })),
  ...MANDARIN_CURRICULUM.basics.map(b => ({ id: b.id, hanzi: b.hanzi, pinyin: b.pinyin, arti: b.arti, category: 'Ukuran & Tubuh', icon: b.icon, desc: b.desc }))
];
