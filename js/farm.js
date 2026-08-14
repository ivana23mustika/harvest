/**
 * MODUL LADANG PERTANIAN (农田 Nóngtián) - Siklus Tanam, Siram, Tumbuh, dan Panen
 */

class FarmManager {
  constructor(appState) {
    this.state = appState;
    this.plots = [];
    this.totalPlots = 9; // 3x3 Grid petak ladang
    this.selectedPlotIndex = null;
    this.initPlots();
  }

  initPlots() {
    // Muat dari state tersimpan atau inisialisasi awal
    if (this.state.farmPlots && this.state.farmPlots.length === this.totalPlots) {
      this.plots = this.state.farmPlots;
    } else {
      this.plots = Array.from({ length: this.totalPlots }, (_, i) => ({
        id: i,
        status: i < 3 ? 'tilled' : 'empty', // 3 petak pertama langsung siap tanam
        crop: null,
        plantTime: null,
        growDuration: 0,
        watered: false,
        sunned: false,
        progress: 0,
        stage: 0 // 0: seed, 1: sprout, 2: growing, 3: mature
      }));
    }
  }

  renderFarmGrid() {
    const gridContainer = document.getElementById('farm-grid');
    if (!gridContainer) return;

    gridContainer.innerHTML = '';

    this.plots.forEach((plot, index) => {
      const tile = document.createElement('div');
      tile.className = `farm-tile status-${plot.status} ${plot.watered ? 'watered' : ''}`;
      tile.dataset.index = index;

      let innerHTML = '';

      if (plot.status === 'empty') {
        innerHTML = `
          <div class="tile-content">
            <span class="tile-icon">🪨</span>
            <span class="tile-label">Gemburkan 土</span>
          </div>
        `;
      } else if (plot.status === 'tilled') {
        innerHTML = `
          <div class="tile-content ready-to-plant">
            <span class="tile-icon">🌱</span>
            <span class="tile-label">Tanam 种子</span>
          </div>
        `;
      } else if (plot.status === 'planted' || plot.status === 'growing') {
        const cropData = MANDARIN_CURRICULUM.crops.find(c => c.id === plot.crop);
        let stageIcon = '🌰';
        if (plot.stage === 1) stageIcon = '🌱';
        if (plot.stage === 2) stageIcon = '🌿';
        if (plot.stage === 3) stageIcon = cropData ? cropData.icon : '✨';

        const needsWater = !plot.watered;
        const needsSun = !plot.sunned;

        innerHTML = `
          <div class="tile-content growing">
            <span class="tile-crop-icon ${plot.stage === 3 ? 'bounce-harvest' : ''}">${stageIcon}</span>
            <div class="crop-info-pill">
              <span class="crop-hanzi">${cropData ? cropData.hanzi : ''}</span>
              <span class="crop-pinyin">${cropData ? cropData.pinyin : ''}</span>
            </div>
            <div class="grow-progress-bar">
              <div class="grow-progress-fill" style="width: ${Math.min(100, plot.progress)}%"></div>
            </div>
            ${needsWater ? '<span class="status-bubble bubble-water" title="Siram Air 水">💧 水</span>' : ''}
            ${!needsWater && needsSun ? '<span class="status-bubble bubble-sun" title="Beri Sinar 日">☀️ 日</span>' : ''}
          </div>
        `;
      } else if (plot.status === 'mature') {
        const cropData = MANDARIN_CURRICULUM.crops.find(c => c.id === plot.crop);
        innerHTML = `
          <div class="tile-content mature">
            <div class="sparkle-stars">✨⭐✨</div>
            <span class="tile-crop-icon bounce-harvest">${cropData ? cropData.icon : '🥕'}</span>
            <div class="crop-info-pill harvest-pill">
              <span class="crop-hanzi">${cropData ? cropData.hanzi : ''}</span>
              <span class="crop-arti">${cropData ? cropData.arti : ''}</span>
            </div>
            <button class="btn-harvest" onclick="window.farmGame.harvestPlot(${index})">Panen 丰收!</button>
          </div>
        `;
      }

      tile.innerHTML = innerHTML;
      tile.addEventListener('click', (e) => {
        if (!e.target.classList.contains('btn-harvest')) {
          this.handlePlotClick(index);
        }
      });

      gridContainer.appendChild(tile);
    });
  }

  handlePlotClick(index) {
    audio.playPop();
    const plot = this.plots[index];
    this.selectedPlotIndex = index;

    if (plot.status === 'empty') {
      // Gemburkan tanah: Belajar kata '土' (tǔ - Tanah)
      this.hoePlot(index);
    } else if (plot.status === 'tilled') {
      // Buka modal pilih bibit
      this.openSeedModal(index);
    } else if (plot.status === 'planted' || plot.status === 'growing') {
      // Cek apakah butuh siram air atau sinar matahari
      if (!plot.watered) {
        this.waterPlot(index);
      } else if (!plot.sunned) {
        this.sunPlot(index);
      } else {
        // Tunjukkan pelafalan nama tanaman
        const cropData = MANDARIN_CURRICULUM.crops.find(c => c.id === plot.crop);
        if (cropData) {
          audio.speak(cropData.hanzi);
          this.state.showToast(`Tanaman: ${cropData.hanzi} (${cropData.pinyin}) - Sedang tumbuh subur!`, '🌿');
        }
      }
    } else if (plot.status === 'mature') {
      this.harvestPlot(index);
    }
  }

  hoePlot(index) {
    audio.playPop();
    audio.speak('土', 0.85);
    const plot = this.plots[index];
    plot.status = 'tilled';
    this.state.showToast('Tanah digemburkan! 🪨 -> 🌱 土 (tǔ - Tanah)', '✨');
    this.state.addExp(2);
    this.renderFarmGrid();
    this.state.saveData();
  }

  openSeedModal(index) {
    this.selectedPlotIndex = index;
    const modal = document.getElementById('seed-modal');
    const seedListContainer = document.getElementById('seed-list-container');
    if (!modal || !seedListContainer) return;

    seedListContainer.innerHTML = '';

    MANDARIN_CURRICULUM.crops.forEach(crop => {
      const card = document.createElement('div');
      card.className = 'seed-select-card';
      const canAfford = this.state.gold >= crop.price;

      card.innerHTML = `
        <div class="seed-card-icon">${crop.icon}</div>
        <div class="seed-card-info">
          <div class="seed-hanzi">${crop.hanzi} <button class="btn-voice-mini" onclick="event.stopPropagation(); audio.speak('${crop.hanzi}')">🔊</button></div>
          <div class="seed-pinyin">${crop.pinyin}</div>
          <div class="seed-arti">${crop.arti}</div>
          <div class="seed-cost">🪙 ${crop.price} Koin • ⏱️ ${crop.growTime}s</div>
        </div>
        <button class="btn-plant ${canAfford ? '' : 'disabled'}" ${canAfford ? '' : 'disabled'}>
          ${canAfford ? 'Tanam 🌱' : 'Koin Kurang'}
        </button>
      `;

      card.addEventListener('click', () => {
        if (canAfford) {
          this.promptPlantingQuiz(crop, index);
        } else {
          audio.playWrong();
          this.state.showToast(`Koin emas tidak cukup untuk membeli bibit ${crop.hanzi}!`, '🪙');
        }
      });

      seedListContainer.appendChild(card);
    });

    modal.classList.add('active');
  }

  closeSeedModal() {
    const modal = document.getElementById('seed-modal');
    if (modal) modal.classList.remove('active');
  }

  /**
   * Kuis Tantangan Mini Mandarin saat Menanam
   * Anak mendengar & memilih Pinyin/Hanzi yang benar untuk menanam
   */
  promptPlantingQuiz(crop, plotIndex) {
    this.closeSeedModal();

    // Buat kuis tebak kata
    const quizModal = document.getElementById('quiz-modal');
    const quizContent = document.getElementById('quiz-content');
    if (!quizModal || !quizContent) {
      this.confirmPlantSeed(crop, plotIndex);
      return;
    }

    // Suara Mandarin dibunyikan
    audio.speak(crop.hanzi);

    // Siapkan pilihan jawaban (1 benar, 2 pengecoh)
    const options = [crop];
    const otherCrops = MANDARIN_CURRICULUM.crops.filter(c => c.id !== crop.id);
    const shuffledOthers = otherCrops.sort(() => 0.5 - Math.random()).slice(0, 2);
    options.push(...shuffledOthers);
    options.sort(() => 0.5 - Math.random());

    quizContent.innerHTML = `
      <div class="quiz-header">
        <span class="quiz-badge">🌱 Tantangan Menanam Benih</span>
        <h3>Dengarkan & Pilih Nama Tanaman Ini:</h3>
        <div class="quiz-audio-box">
          <button class="btn-repeat-speech" onclick="audio.speak('${crop.hanzi}')">
            🔊 Dengarkan Suara: <span>${crop.hanzi}</span>
          </button>
        </div>
      </div>
      <div class="quiz-options-grid">
        ${options.map(opt => `
          <button class="quiz-opt-card" onclick="window.farmGame.answerPlantingQuiz('${opt.id}', '${crop.id}', ${plotIndex})">
            <span class="opt-icon">${opt.icon}</span>
            <span class="opt-hanzi">${opt.hanzi}</span>
            <span class="opt-pinyin">${opt.pinyin}</span>
            <span class="opt-arti">${opt.arti}</span>
          </button>
        `).join('')}
      </div>
    `;

    quizModal.classList.add('active');
  }

  answerPlantingQuiz(selectedId, correctId, plotIndex) {
    const quizModal = document.getElementById('quiz-modal');
    if (selectedId === correctId) {
      audio.playCorrect();
      if (quizModal) quizModal.classList.remove('active');
      const crop = MANDARIN_CURRICULUM.crops.find(c => c.id === correctId);
      this.state.showToast(`Benar sekali! Pintar! 🎉 ${crop.hanzi} (${crop.pinyin})`, '⭐');
      this.confirmPlantSeed(crop, plotIndex);
      this.state.unlockAchievement('ach_first_plant');
    } else {
      audio.playWrong();
      this.state.showToast('Kurang tepat, ayo coba dengarkan lagi! 👂', '💡');
    }
  }

  confirmPlantSeed(crop, plotIndex) {
    if (this.state.gold < crop.price) return;
    
    this.state.gold -= crop.price;
    const plot = this.plots[plotIndex];
    plot.status = 'planted';
    plot.crop = crop.id;
    plot.plantTime = Date.now();
    plot.growDuration = crop.growTime;
    plot.progress = 10;
    plot.stage = 0;
    plot.watered = false;
    plot.sunned = false;

    audio.playPop();
    this.state.updateTopBar();
    this.renderFarmGrid();
    this.state.saveData();

    this.state.showToast(`Menanam ${crop.icon} ${crop.hanzi} (${crop.arti})! Siram dengan 水 (shuǐ) agar cepat tumbuh!`, '🌱');
  }

  waterPlot(index) {
    const plot = this.plots[index];
    if (!plot.watered) {
      plot.watered = true;
      audio.playWater();
      audio.speak('水', 0.85);
      plot.progress += 30;
      this.state.showToast('Menyiram air! 💧 水 (shuǐ - Air)', '💦');
      this.state.addExp(3);
      this.renderFarmGrid();
      this.state.saveData();
    }
  }

  sunPlot(index) {
    const plot = this.plots[index];
    if (!plot.sunned) {
      plot.sunned = true;
      audio.playPop();
      audio.speak('日', 0.85);
      plot.progress += 30;
      this.state.showToast('Menghangatkan kebun! ☀️ 日 (rì - Matahari)', '✨');
      this.state.addExp(3);
      this.renderFarmGrid();
      this.state.saveData();
    }
  }

  harvestPlot(index) {
    const plot = this.plots[index];
    if (plot.status !== 'mature') return;

    const cropData = MANDARIN_CURRICULUM.crops.find(c => c.id === plot.crop);
    if (!cropData) return;

    audio.playHarvest();
    audio.speak(cropData.hanzi, 0.82);

    // Tambahkan ke inventory panen
    if (!this.state.inventory[cropData.id]) {
      this.state.inventory[cropData.id] = 0;
    }
    this.state.inventory[cropData.id] += 1;

    // Hadiah Exp & Koin
    this.state.addExp(cropData.exp);
    this.state.gold += cropData.sellPrice;
    this.state.unlockAchievement('ach_first_harvest');

    if (this.state.gold >= 150) {
      this.state.unlockAchievement('ach_rich_farmer');
    }

    // Reset petak kembali ke siap tanam (tilled)
    plot.status = 'tilled';
    plot.crop = null;
    plot.plantTime = null;
    plot.progress = 0;
    plot.stage = 0;
    plot.watered = false;
    plot.sunned = false;

    this.state.updateTopBar();
    this.renderFarmGrid();
    this.state.saveData();

    // Notifikasi meriah
    this.state.showHarvestCelebration(cropData);
  }

  // Update timer pertumbuhan tanaman setiap detik
  updateGrowthTick() {
    let changed = false;

    this.plots.forEach(plot => {
      if (plot.status === 'planted' || plot.status === 'growing') {
        const cropData = MANDARIN_CURRICULUM.crops.find(c => c.id === plot.crop);
        if (!cropData) return;

        // Jika sudah disiram air & diberi matahari, tanaman tumbuh lebih cepat
        const growthSpeed = (plot.watered ? 1.5 : 0.8) * (plot.sunned ? 1.4 : 1.0);
        const progressIncrement = (100 / cropData.growTime) * growthSpeed;

        plot.progress = Math.min(100, plot.progress + progressIncrement);

        // Update stage animasi tanaman
        if (plot.progress >= 100) {
          plot.status = 'mature';
          plot.stage = 3;
          changed = true;
        } else if (plot.progress >= 60) {
          plot.status = 'growing';
          plot.stage = 2;
          changed = true;
        } else if (plot.progress >= 25) {
          plot.status = 'growing';
          plot.stage = 1;
          changed = true;
        }
      }
    });

    if (changed) {
      this.renderFarmGrid();
    } else {
      // Update progress bar visual tanpa merender ulang seluruh DOM
      this.updateProgressBars();
    }
  }

  updateProgressBars() {
    this.plots.forEach((plot, idx) => {
      const tile = document.querySelector(`.farm-tile[data-index="${idx}"]`);
      if (tile) {
        const fill = tile.querySelector('.grow-progress-fill');
        if (fill) {
          fill.style.width = `${Math.min(100, plot.progress)}%`;
        }
      }
    });
  }
}
