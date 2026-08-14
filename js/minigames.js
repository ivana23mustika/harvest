/**
 * MODUL MINI-GAMES EDUKASI MANDARIN (小游戏乐园)
 * 1. Tangkap Buah Mandarin (Fruit Catcher)
 * 2. Memori Kartu Pasangan (Memory Match)
 * 3. Tebak Suara Hewan & Kata (Animal Quiz)
 */

class MiniGamesManager {
  constructor(appState) {
    this.state = appState;
    this.activeGame = 'catch'; // 'catch', 'memory', 'quiz'
    
    // State Tangkap Buah
    this.catchTimer = null;
    this.catchScore = 0;
    this.catchTimeLeft = 30;
    this.targetFruit = null;
    this.basketX = 50; // persentase 0-100
    this.fallingItems = [];
    this.catchAnimFrame = null;

    // State Memori Kartu
    this.memoryCards = [];
    this.flippedIndices = [];
    this.matchedPairs = 0;

    // State Tebak Suara
    this.quizQuestion = null;
    this.quizOptions = [];
    this.quizStreak = 0;
  }

  initMiniGames() {
    this.switchGameTab(this.activeGame);
  }

  switchGameTab(gameKey) {
    audio.playPop();
    this.activeGame = gameKey;

    // Stop game yang sedang berjalan jika ada
    this.stopFruitCatcher();

    // Update tab button UI
    document.querySelectorAll('.minigame-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.game === gameKey);
    });

    const container = document.getElementById('minigame-viewport');
    if (!container) return;

    if (gameKey === 'catch') {
      this.renderFruitCatcher(container);
    } else if (gameKey === 'memory') {
      this.renderMemoryGame(container);
    } else if (gameKey === 'quiz') {
      this.renderQuizGame(container);
    }
  }

  /* ==========================================================================
     1. MINI-GAME: TANGKAP BUAH MANDARIN (接水果)
     ========================================================================== */
  renderFruitCatcher(container) {
    container.innerHTML = `
      <div class="catcher-game-wrapper">
        <div class="catcher-header">
          <div class="catcher-target-box">
            <span class="target-label">Misi Tangkap:</span>
            <div id="catcher-target-display" class="target-display">
              <span id="target-icon" class="target-icon">🍎</span>
              <div class="target-texts">
                <span id="target-hanzi" class="target-hanzi">苹果</span>
                <span id="target-pinyin" class="target-pinyin">píng guǒ</span>
                <span id="target-arti" class="target-arti">Apel</span>
              </div>
              <button class="btn-voice-mini" onclick="window.farmGame.speakTargetFruit()">🔊</button>
            </div>
          </div>
          <div class="catcher-stats">
            <div class="stat-pill">⭐ Skor: <span id="catcher-score">0</span></div>
            <div class="stat-pill">⏱️ Waktu: <span id="catcher-time">30</span>s</div>
          </div>
        </div>

        <div id="catcher-playfield" class="catcher-playfield">
          <div id="catcher-basket" class="catcher-basket" style="left: 50%">
            🧺
          </div>
        </div>

        <div class="catcher-controls">
          <button class="btn-move-left" onmousedown="window.farmGame.moveBasket(-15)" ontouchstart="window.farmGame.moveBasket(-15)">⬅️ Kiri</button>
          <button id="btn-start-catcher" class="btn-game-primary" onclick="window.farmGame.startFruitCatcher()">Mulai Main! 🚀</button>
          <button class="btn-move-right" onmousedown="window.farmGame.moveBasket(15)" ontouchstart="window.farmGame.moveBasket(15)">Kanan ➡️</button>
        </div>
      </div>
    `;

    this.setupCatcherKeyboardAndTouch();
  }

  setupCatcherKeyboardAndTouch() {
    const playfield = document.getElementById('catcher-playfield');
    if (!playfield) return;

    // Gerak keranjang via mouse / sentuhan di playfield
    const handleMove = (clientX) => {
      const rect = playfield.getBoundingClientRect();
      const relativeX = ((clientX - rect.left) / rect.width) * 100;
      this.basketX = Math.max(10, Math.min(90, relativeX));
      const basket = document.getElementById('catcher-basket');
      if (basket) basket.style.left = `${this.basketX}%`;
    };

    playfield.addEventListener('mousemove', (e) => handleMove(e.clientX));
    playfield.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) handleMove(e.touches[0].clientX);
    });

    window.addEventListener('keydown', (e) => {
      if (this.activeGame !== 'catch' || !this.catchTimer) return;
      if (e.key === 'ArrowLeft' || e.key === 'a') this.moveBasket(-10);
      if (e.key === 'ArrowRight' || e.key === 'd') this.moveBasket(10);
    });
  }

  moveBasket(delta) {
    this.basketX = Math.max(10, Math.min(90, this.basketX + delta));
    const basket = document.getElementById('catcher-basket');
    if (basket) basket.style.left = `${this.basketX}%`;
  }

  speakTargetFruit() {
    if (this.targetFruit) {
      audio.speak(this.targetFruit.hanzi);
    }
  }

  pickNewTargetFruit() {
    const fruits = MANDARIN_CURRICULUM.crops;
    this.targetFruit = fruits[Math.floor(Math.random() * fruits.length)];
    
    const iconEl = document.getElementById('target-icon');
    const hanziEl = document.getElementById('target-hanzi');
    const pinyinEl = document.getElementById('target-pinyin');
    const artiEl = document.getElementById('target-arti');

    if (iconEl && hanziEl && pinyinEl && artiEl) {
      iconEl.textContent = this.targetFruit.icon;
      hanziEl.textContent = this.targetFruit.hanzi;
      pinyinEl.textContent = this.targetFruit.pinyin;
      artiEl.textContent = this.targetFruit.arti;
    }

    audio.speak(`请接 ${this.targetFruit.hanzi}`, 0.85);
  }

  startFruitCatcher() {
    this.stopFruitCatcher();
    this.catchScore = 0;
    this.catchTimeLeft = 30;
    this.fallingItems = [];

    const scoreEl = document.getElementById('catcher-score');
    const timeEl = document.getElementById('catcher-time');
    const startBtn = document.getElementById('btn-start-catcher');

    if (scoreEl) scoreEl.textContent = '0';
    if (timeEl) timeEl.textContent = '30';
    if (startBtn) startBtn.style.display = 'none';

    this.pickNewTargetFruit();

    // Timer mundur permainan
    this.catchTimer = setInterval(() => {
      this.catchTimeLeft--;
      if (timeEl) timeEl.textContent = this.catchTimeLeft;

      if (this.catchTimeLeft % 8 === 0) {
        // Ganti buah target secara berkala
        this.pickNewTargetFruit();
      }

      if (this.catchTimeLeft <= 0) {
        this.endFruitCatcher();
      }
    }, 1000);

    // Loop animasi jatuhnya buah
    let lastSpawn = 0;
    const loop = (timestamp) => {
      if (!this.catchTimer) return;

      if (timestamp - lastSpawn > 1100) {
        this.spawnFallingFruit();
        lastSpawn = timestamp;
      }

      this.updateFallingFruits();
      this.catchAnimFrame = requestAnimationFrame(loop);
    };

    this.catchAnimFrame = requestAnimationFrame(loop);
  }

  spawnFallingFruit() {
    const playfield = document.getElementById('catcher-playfield');
    if (!playfield) return;

    // 50% kemungkinan adalah target fruit, 50% buah lain
    let chosen = null;
    if (Math.random() < 0.5 && this.targetFruit) {
      chosen = this.targetFruit;
    } else {
      const others = MANDARIN_CURRICULUM.crops;
      chosen = others[Math.floor(Math.random() * others.length)];
    }

    const itemEl = document.createElement('div');
    itemEl.className = 'falling-fruit-item';
    itemEl.innerHTML = `
      <span class="fruit-icon">${chosen.icon}</span>
      <span class="fruit-word">${chosen.hanzi}</span>
    `;

    const posX = Math.random() * 80 + 10; // 10% - 90%
    itemEl.style.left = `${posX}%`;
    itemEl.style.top = '0px';

    playfield.appendChild(itemEl);

    this.fallingItems.push({
      element: itemEl,
      x: posX,
      y: 0,
      speed: 2.2 + Math.random() * 1.5,
      data: chosen
    });
  }

  updateFallingFruits() {
    const playfield = document.getElementById('catcher-playfield');
    if (!playfield) return;

    const playfieldHeight = playfield.clientHeight;
    const basketY = playfieldHeight - 65;

    for (let i = this.fallingItems.length - 1; i >= 0; i--) {
      const item = this.fallingItems[i];
      item.y += item.speed;
      item.element.style.top = `${item.y}px`;

      // Cek benturan dengan keranjang
      if (item.y >= basketY - 20 && item.y <= basketY + 30) {
        const dist = Math.abs(item.x - this.basketX);
        if (dist < 14) { // Berhasil ditangkap!
          if (item.data.id === this.targetFruit.id) {
            audio.playCorrect();
            audio.speak(item.data.hanzi);
            this.catchScore += 10;
            this.state.showToast(`Benar! +10 Poin (${item.data.hanzi})`, '⭐');
          } else {
            audio.playWrong();
            this.catchScore = Math.max(0, this.catchScore - 5);
            this.state.showToast(`Itu ${item.data.hanzi} (${item.data.arti}), bukan target!`, '💡');
          }

          const scoreEl = document.getElementById('catcher-score');
          if (scoreEl) scoreEl.textContent = this.catchScore;

          item.element.remove();
          this.fallingItems.splice(i, 1);
          continue;
        }
      }

      // Jika jatuh lewat batas bawah
      if (item.y > playfieldHeight) {
        item.element.remove();
        this.fallingItems.splice(i, 1);
      }
    }
  }

  endFruitCatcher() {
    this.stopFruitCatcher();
    audio.playFanfare();

    const coinsEarned = Math.floor(this.catchScore / 2);
    const expEarned = this.catchScore;

    this.state.gold += coinsEarned;
    this.state.addExp(expEarned);

    if (this.catchScore >= 40) {
      this.state.unlockAchievement('ach_master_catcher');
    }

    this.state.updateTopBar();
    this.state.saveData();

    alert(`🎉 Permainan Selesai!\nSkor Kamu: ${this.catchScore}\nHadiah: 🪙 +${coinsEarned} Koin & ⭐ +${expEarned} EXP!`);

    const startBtn = document.getElementById('btn-start-catcher');
    if (startBtn) startBtn.style.display = 'inline-block';
  }

  stopFruitCatcher() {
    if (this.catchTimer) {
      clearInterval(this.catchTimer);
      this.catchTimer = null;
    }
    if (this.catchAnimFrame) {
      cancelAnimationFrame(this.catchAnimFrame);
      this.catchAnimFrame = null;
    }
    this.fallingItems.forEach(item => item.element.remove());
    this.fallingItems = [];
  }

  /* ==========================================================================
     2. MINI-GAME: KARTU MEMORI PASANGAN (翻翻乐)
     ========================================================================== */
  renderMemoryGame(container) {
    // Pilih 4 kata acak dari materi Mandarin
    const chosenVocabs = [...ALL_VOCABULARY].sort(() => 0.5 - Math.random()).slice(0, 4);

    // Buat 8 kartu (4 Hanzi, 4 Pinyin + Arti)
    this.memoryCards = [];
    chosenVocabs.forEach(v => {
      this.memoryCards.push({ id: v.id, type: 'hanzi', content: v.hanzi, vocab: v, flipped: false, matched: false });
      this.memoryCards.push({ id: v.id, type: 'meaning', content: `${v.icon || '✨'} ${v.pinyin}`, arti: v.arti, vocab: v, flipped: false, matched: false });
    });

    this.memoryCards.sort(() => 0.5 - Math.random());
    this.flippedIndices = [];
    this.matchedPairs = 0;

    container.innerHTML = `
      <div class="memory-game-wrapper">
        <div class="memory-header">
          <h3>🃏 Cari Pasangan Karakter Hanzi & Artinya!</h3>
          <p>Buka 2 kartu yang cocok untuk mencetak poin!</p>
        </div>
        <div id="memory-cards-grid" class="memory-cards-grid">
          ${this.memoryCards.map((card, idx) => `
            <div class="memory-card" data-index="${idx}" onclick="window.farmGame.flipMemoryCard(${idx})">
              <div class="card-inner">
                <div class="card-front">❓</div>
                <div class="card-back ${card.type}">
                  <span class="card-text">${card.content}</span>
                  ${card.arti ? `<span class="card-subtext">${card.arti}</span>` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="memory-controls">
          <button class="btn-game-primary" onclick="window.farmGame.switchGameTab('memory')">🔄 Acak Ulang Kartu</button>
        </div>
      </div>
    `;
  }

  flipMemoryCard(index) {
    const card = this.memoryCards[index];
    if (card.flipped || card.matched || this.flippedIndices.length >= 2) return;

    audio.playPop();
    card.flipped = true;
    this.flippedIndices.push(index);

    const cardEl = document.querySelector(`.memory-card[data-index="${index}"]`);
    if (cardEl) cardEl.classList.add('flipped');

    if (this.flippedIndices.length === 2) {
      const idx1 = this.flippedIndices[0];
      const idx2 = this.flippedIndices[1];
      const card1 = this.memoryCards[idx1];
      const card2 = this.memoryCards[idx2];

      if (card1.id === card2.id) {
        // Cocok!
        audio.playCorrect();
        audio.speak(card1.vocab.hanzi);
        card1.matched = true;
        card2.matched = true;
        this.matchedPairs++;

        const el1 = document.querySelector(`.memory-card[data-index="${idx1}"]`);
        const el2 = document.querySelector(`.memory-card[data-index="${idx2}"]`);
        if (el1) el1.classList.add('matched');
        if (el2) el2.classList.add('matched');

        this.flippedIndices = [];

        if (this.matchedPairs === 4) {
          setTimeout(() => {
            audio.playFanfare();
            this.state.gold += 20;
            this.state.addExp(25);
            this.state.showToast('Hebat sekali! Semua kartu berhasil dicocokkan! +🪙20 Koin & +⭐25 EXP!', '🎉');
            this.state.updateTopBar();
            this.state.saveData();
          }, 600);
        }
      } else {
        // Tidak cocok, tutup kembali
        audio.playWrong();
        setTimeout(() => {
          card1.flipped = false;
          card2.flipped = false;
          const el1 = document.querySelector(`.memory-card[data-index="${idx1}"]`);
          const el2 = document.querySelector(`.memory-card[data-index="${idx2}"]`);
          if (el1) el1.classList.remove('flipped');
          if (el2) el2.classList.remove('flipped');
          this.flippedIndices = [];
        }, 900);
      }
    }
  }

  /* ==========================================================================
     3. MINI-GAME: TEBAK SUARA & KATA MANDARIN (听音猜词)
     ========================================================================== */
  renderQuizGame(container) {
    const questions = [
      { text: 'Yang manakah Sapi dalam Bahasa Mandarin?', correct: '牛', options: ['牛', '羊', '鸡'] },
      { text: 'Yang manakah Air untuk menyiram ladang?', correct: '水', options: ['水', '木', '土'] },
      { text: 'Yang manakah Buah Apel yang merah ranum?', correct: '苹果', options: ['苹果', '西瓜', '草莓'] },
      { text: 'Yang manakah Angka Delapan (8)?', correct: '八', options: ['八', '六', '十'] },
      { text: 'Yang manakah Warna Merah?', correct: '红', options: ['红', '黄', '蓝'] },
      { text: 'Yang manakah salam Halo / Apa Kabar?', correct: '你好', options: ['你好', '谢谢', '再见'] }
    ];

    this.quizQuestion = questions[Math.floor(Math.random() * questions.length)];
    const correctVocab = ALL_VOCABULARY.find(v => v.hanzi === this.quizQuestion.correct);

    container.innerHTML = `
      <div class="quiz-game-wrapper">
        <div class="quiz-game-header">
          <span class="quiz-streak-pill">🔥 Rentetan Benar: ${this.quizStreak}</span>
          <h3>${this.quizQuestion.text}</h3>
          <div class="quiz-audio-cue">
            <button class="btn-voice-large" onclick="audio.speak('${this.quizQuestion.correct}')">
              🔊 Dengarkan Suara Pengucapannya
            </button>
          </div>
        </div>

        <div class="quiz-game-cards">
          ${this.quizQuestion.options.map(opt => {
            const v = ALL_VOCABULARY.find(item => item.hanzi === opt);
            return `
              <button class="quiz-choice-card" onclick="window.farmGame.answerQuizGame('${opt}', '${this.quizQuestion.correct}')">
                <span class="choice-icon">${v ? (v.icon || '✨') : '✨'}</span>
                <span class="choice-hanzi">${v ? v.hanzi : opt}</span>
                <span class="choice-pinyin">${v ? v.pinyin : ''}</span>
                <span class="choice-arti">${v ? v.arti : ''}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Otomatis bunyikan suara saat soal muncul
    setTimeout(() => {
      audio.speak(this.quizQuestion.correct);
    }, 300);
  }

  answerQuizGame(selected, correct) {
    if (selected === correct) {
      audio.playCorrect();
      audio.speak(`对了! ${correct}`, 0.85);
      this.quizStreak++;
      this.state.gold += 8;
      this.state.addExp(10);
      this.state.showToast(`Pintar sekali! Jawaban benar: ${correct}! +🪙8 Koin!`, '⭐');
      this.state.updateTopBar();
      this.state.saveData();

      setTimeout(() => {
        const container = document.getElementById('minigame-viewport');
        if (container) this.renderQuizGame(container);
      }, 1000);
    } else {
      audio.playWrong();
      this.quizStreak = 0;
      this.state.showToast('Belum tepat, ayo dengarkan lagi bunyinya!', '💡');
    }
  }
}
