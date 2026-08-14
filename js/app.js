/**
 * CONTROLLER UTAMA & STATE MANAGEMENT: KEBUN MANDARIN CILIK (萌萌小农场)
 */

class FarmAppState {
  constructor() {
    this.gold = 50; // Koin awal untuk langsung bermain
    this.exp = 0;
    this.level = 1;
    this.inventory = {
      crop_carrot: 1,
      produce_egg: 1
    };
    this.decorations = [];
    this.unlockedAchievements = [];
    this.farmPlots = null;
    this.weather = 'sunny'; // 'sunny' | 'rainy'

    this.farmManager = null;
    this.barnManager = null;
    this.marketManager = null;
    this.bookManager = null;
    this.miniGamesManager = null;

    this.loadData();
  }

  init() {
    // Inisialisasi Sub-Manajer
    this.farmManager = new FarmManager(this);
    this.barnManager = new BarnManager(this);
    this.marketManager = new MarketManager(this);
    this.bookManager = new BookManager(this);
    this.miniGamesManager = new MiniGamesManager(this);

    // Render tampilan awal
    this.updateTopBar();
    this.farmManager.renderFarmGrid();
    this.renderDecorationsOnFarm();
    this.setupNavigation();
    this.setupWeatherToggle();

    // Loop interval pertumbuhan ladang (setiap 1 detik)
    setInterval(() => {
      this.farmManager.updateGrowthTick();
    }, 1000);

    // Sambutan Suara Ramah
    setTimeout(() => {
      this.showToast('Selamat Datang di Kebun Mandarin Cilik! 🌾 你好!', '👋');
      audio.speak('你好! 欢迎来到萌萌小农场', 0.85);
    }, 800);
  }

  setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetView = btn.dataset.view;
        this.switchView(targetView);
      });
    });
  }

  switchView(viewName) {
    audio.playPop();

    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.view === viewName);
    });

    // Sembunyikan semua view section
    document.querySelectorAll('.game-view-section').forEach(sec => {
      sec.classList.remove('active');
    });

    // Tampilkan view yang dipilih
    const targetSection = document.getElementById(`view-${viewName}`);
    if (targetSection) {
      targetSection.classList.add('active');
    }

    // Refresh rendering modul terkait
    if (viewName === 'farm') {
      this.farmManager.renderFarmGrid();
      this.renderDecorationsOnFarm();
    } else if (viewName === 'barn') {
      this.barnManager.renderBarn();
    } else if (viewName === 'market') {
      this.marketManager.renderMarket();
    } else if (viewName === 'book') {
      this.bookManager.initBook();
    } else if (viewName === 'games') {
      this.miniGamesManager.initMiniGames();
    } else if (viewName === 'achievements') {
      this.renderAchievementsView();
    }
  }

  updateTopBar() {
    const goldEl = document.getElementById('top-gold-count');
    const levelEl = document.getElementById('top-level-num');
    const expBar = document.getElementById('top-exp-fill');
    const titleEl = document.getElementById('top-farmer-title');

    if (goldEl) goldEl.textContent = this.gold;
    if (levelEl) levelEl.textContent = this.level;

    const expForNextLevel = this.level * 60;
    const currentLevelExp = this.exp % 60;
    const progressPercent = Math.min(100, (currentLevelExp / 60) * 100);

    if (expBar) expBar.style.width = `${progressPercent}%`;

    const titles = [
      'Pekebun Pemula (初级小农)',
      'Sahabat Tanaman (植物之友)',
      'Penyayang Hewan (动物伙伴)',
      'Bintang Mandarin Cilik (华语小明星)',
      'Master Kebun Bahagia (快乐农场大师)'
    ];
    const currentTitle = titles[Math.min(titles.length - 1, this.level - 1)];
    if (titleEl) titleEl.textContent = currentTitle;
  }

  addExp(amount) {
    this.exp += amount;
    const newLevel = Math.floor(this.exp / 60) + 1;
    if (newLevel > this.level) {
      this.level = newLevel;
      this.celebrateLevelUp();
    }
    this.updateTopBar();
    this.saveData();
  }

  celebrateLevelUp() {
    audio.playFanfare();
    audio.speak('太棒了! 升级了!', 0.85);

    this.gold += 25; // Bonus koin naik level

    const modal = document.getElementById('levelup-modal');
    const levelNumSpan = document.getElementById('levelup-num-display');
    if (modal && levelNumSpan) {
      levelNumSpan.textContent = this.level;
      modal.classList.add('active');
    }
  }

  closeLevelUpModal() {
    const modal = document.getElementById('levelup-modal');
    if (modal) modal.classList.remove('active');
  }

  showHarvestCelebration(cropData) {
    const toast = document.createElement('div');
    toast.className = 'harvest-float-card';
    toast.innerHTML = `
      <div class="harvest-icon">${cropData.icon}</div>
      <div class="harvest-text">
        <h4>Panen Berhasil! 丰收啦!</h4>
        <p>${cropData.hanzi} (${cropData.pinyin}) - ${cropData.arti}</p>
        <span>+🪙${cropData.sellPrice} Koin • +⭐${cropData.exp} EXP</span>
      </div>
    `;

    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 500);
    }, 2800);
  }

  showToast(message, icon = '✨') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'game-toast';
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${message}</span>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 400);
    }, 2800);
  }

  unlockAchievement(achId) {
    if (!this.unlockedAchievements.includes(achId)) {
      this.unlockedAchievements.push(achId);
      const ach = MANDARIN_CURRICULUM.achievements.find(a => a.id === achId);
      if (ach) {
        audio.playFanfare();
        this.showToast(`Pencapaian Baru Terbuka: ${ach.icon} ${ach.title}!`, '🏆');
        this.saveData();
      }
    }
  }

  renderAchievementsView() {
    const container = document.getElementById('achievements-grid');
    if (!container) return;

    container.innerHTML = '';

    MANDARIN_CURRICULUM.achievements.forEach(ach => {
      const isUnlocked = this.unlockedAchievements.includes(ach.id);
      const card = document.createElement('div');
      card.className = `achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`;

      card.innerHTML = `
        <div class="ach-icon">${isUnlocked ? ach.icon : '🔒'}</div>
        <div class="ach-info">
          <h4>${ach.title}</h4>
          <p>${ach.desc}</p>
          <span class="ach-status">${isUnlocked ? '✓ Berhasil Diraih!' : 'Belum Terbuka'}</span>
        </div>
      `;

      container.appendChild(card);
    });
  }

  renderDecorationsOnFarm() {
    const decorContainer = document.getElementById('farm-decorations-layer');
    if (!decorContainer) return;

    decorContainer.innerHTML = '';

    this.decorations.forEach(decId => {
      const dec = MANDARIN_CURRICULUM.decorations.find(d => d.id === decId);
      if (dec) {
        const item = document.createElement('div');
        item.className = `farm-decor-item decor-${decId}`;
        item.innerHTML = `<span class="decor-display-icon">${dec.icon}</span>`;
        decorContainer.appendChild(item);
      }
    });
  }

  setupWeatherToggle() {
    const weatherBtn = document.getElementById('btn-weather-toggle');
    if (!weatherBtn) return;

    weatherBtn.addEventListener('click', () => {
      audio.playPop();
      this.weather = this.weather === 'sunny' ? 'rainy' : 'sunny';
      document.body.classList.toggle('weather-rainy', this.weather === 'rainy');
      weatherBtn.textContent = this.weather === 'sunny' ? '☀️ Hari Cerah (晴天)' : '🌧️ Hujan Sejuk (雨天)';
      
      if (this.weather === 'rainy') {
        audio.speak('下雨了', 0.85);
        this.showToast('Hujan turun menyirami kebun! 🌧️ 雨 (yǔ - Hujan)', '🌧️');
        // Siram otomatis semua tanaman di ladang saat hujan
        this.farmManager.plots.forEach(p => {
          if (p.status === 'planted' || p.status === 'growing') {
            p.watered = true;
          }
        });
        this.farmManager.renderFarmGrid();
      } else {
        audio.speak('晴天了', 0.85);
        this.showToast('Matahari bersinar hangat! ☀️ 日 (rì - Matahari)', '☀️');
      }
    });
  }

  saveData() {
    try {
      const saveObj = {
        gold: this.gold,
        exp: this.exp,
        level: this.level,
        inventory: this.inventory,
        decorations: this.decorations,
        unlockedAchievements: this.unlockedAchievements,
        farmPlots: this.farmManager ? this.farmManager.plots : null
      };
      localStorage.setItem('cute_mandarin_farm_save', JSON.stringify(saveObj));
    } catch (e) {
      console.warn('Gagal menyimpan ke LocalStorage', e);
    }
  }

  loadData() {
    try {
      const raw = localStorage.getItem('cute_mandarin_farm_save');
      if (raw) {
        const data = JSON.parse(raw);
        if (typeof data.gold === 'number') this.gold = data.gold;
        if (typeof data.exp === 'number') this.exp = data.exp;
        if (typeof data.level === 'number') this.level = data.level;
        if (data.inventory) this.inventory = data.inventory;
        if (data.decorations) this.decorations = data.decorations;
        if (data.unlockedAchievements) this.unlockedAchievements = data.unlockedAchievements;
        if (data.farmPlots) this.farmPlots = data.farmPlots;
      }
    } catch (e) {
      console.warn('Gagal memuat data tersimpan', e);
    }
  }

  resetProgress() {
    if (confirm('Apakah kamu yakin ingin mengulang kebun dari awal?')) {
      localStorage.removeItem('cute_mandarin_farm_save');
      location.reload();
    }
  }
}

// Inisialisasi Game saat Dokumen Siap
window.addEventListener('DOMContentLoaded', () => {
  const farmApp = new FarmAppState();
  farmApp.init();

  // Pasang bridge global untuk interaksi onclick di HTML
  window.farmGame = {
    app: farmApp,
    harvestPlot: (i) => farmApp.farmManager.harvestPlot(i),
    answerPlantingQuiz: (sel, cor, i) => farmApp.farmManager.answerPlantingQuiz(sel, cor, i),
    closeSeedModal: () => farmApp.farmManager.closeSeedModal(),
    closeQuizModal: () => {
      const q = document.getElementById('quiz-modal');
      if (q) q.classList.remove('active');
    },
    feedAnimalPrompt: (id) => farmApp.barnManager.promptFeed(id),
    answerFeedQuiz: (id, sel, cor) => farmApp.barnManager.answerFeedQuiz(id, sel, cor),
    petAnimal: (id) => farmApp.barnManager.petAnimal(id),
    collectProduce: (id) => farmApp.barnManager.collectProduce(id),
    fulfillOrder: (id) => farmApp.marketManager.fulfillOrder(id),
    sellSingleItem: (id, price) => farmApp.marketManager.sellItem(id, price),
    buyDecoration: (id) => farmApp.marketManager.buyDecoration(id),
    filterBookCategory: (cat) => farmApp.bookManager.filterCategory(cat),
    clearTracingCanvas: () => farmApp.bookManager.clearCanvas(),
    submitWriting: () => farmApp.bookManager.submitWriting(),
    switchGameTab: (k) => farmApp.miniGamesManager.switchGameTab(k),
    startFruitCatcher: () => farmApp.miniGamesManager.startFruitCatcher(),
    moveBasket: (delta) => farmApp.miniGamesManager.moveBasket(delta),
    speakTargetFruit: () => farmApp.miniGamesManager.speakTargetFruit(),
    flipMemoryCard: (idx) => farmApp.miniGamesManager.flipMemoryCard(idx),
    answerQuizGame: (sel, cor) => farmApp.miniGamesManager.answerQuizGame(sel, cor),
    closeLevelUpModal: () => farmApp.closeLevelUpModal(),
    toggleBGM: () => {
      const isPlaying = audio.toggleBGM();
      const btn = document.getElementById('btn-bgm-toggle');
      if (btn) btn.textContent = isPlaying ? '🎵 Musik: ON' : '🔇 Musik: OFF';
    }
  };
});
