/**
 * MODUL BUKU AJAIB HANZI & KANVAS LATIHAN MENULIS (魔法汉字书)
 */

class BookManager {
  constructor(appState) {
    this.state = appState;
    this.currentCategory = 'all';
    this.selectedVocab = ALL_VOCABULARY[0];
    this.canvas = null;
    this.ctx = null;
    this.isDrawing = false;
    this.hasDrawn = false;
  }

  initBook() {
    this.renderCategoryTabs();
    this.renderVocabGrid();
    this.initTracingCanvas();
    this.loadVocabDetail(this.selectedVocab);
  }

  renderCategoryTabs() {
    const tabsContainer = document.getElementById('book-category-tabs');
    if (!tabsContainer) return;

    const categories = [
      { id: 'all', label: 'Semua (全部)' },
      { id: 'Angka', label: '1️⃣ Angka (数字)' },
      { id: 'Alam', label: '🌱 Alam & Kebun (自然)' },
      { id: 'Tanaman', label: '🥕 Tanaman (植物)' },
      { id: 'Hewan', label: '🐄 Hewan (动物)' },
      { id: 'Warna', label: '🎨 Warna (颜色)' },
      { id: 'Salam', label: '👋 Salam (问候)' },
      { id: 'Ukuran & Tubuh', label: '✋ Anggota Tubuh (身体)' }
    ];

    tabsContainer.innerHTML = categories.map(cat => `
      <button class="book-tab-btn ${this.currentCategory === cat.id ? 'active' : ''}" 
              onclick="window.farmGame.filterBookCategory('${cat.id}')">
        ${cat.label}
      </button>
    `).join('');
  }

  filterCategory(catId) {
    audio.playPop();
    this.currentCategory = catId;
    this.renderCategoryTabs();
    this.renderVocabGrid();
  }

  renderVocabGrid() {
    const grid = document.getElementById('book-vocab-grid');
    if (!grid) return;

    grid.innerHTML = '';

    const list = this.currentCategory === 'all' 
      ? ALL_VOCABULARY 
      : ALL_VOCABULARY.filter(v => v.category === this.currentCategory || (this.currentCategory === 'Alam' && v.category === 'Pertanian'));

    list.forEach(v => {
      const card = document.createElement('div');
      card.className = `book-vocab-card ${this.selectedVocab && this.selectedVocab.id === v.id ? 'active' : ''}`;

      card.innerHTML = `
        <div class="card-hanzi">${v.hanzi}</div>
        <div class="card-pinyin">${v.pinyin}</div>
        <div class="card-arti">${v.arti}</div>
        <button class="btn-voice-mini" onclick="event.stopPropagation(); audio.speak('${v.hanzi}')">🔊</button>
      `;

      card.addEventListener('click', () => {
        audio.playPop();
        this.selectedVocab = v;
        this.renderVocabGrid();
        this.loadVocabDetail(v);
      });

      grid.appendChild(card);
    });
  }

  loadVocabDetail(vocab) {
    if (!vocab) return;

    const detailBox = document.getElementById('book-detail-panel');
    if (!detailBox) return;

    // Putar suara Mandarin
    audio.speak(vocab.hanzi);

    document.getElementById('detail-hanzi').textContent = vocab.hanzi;
    document.getElementById('detail-pinyin').textContent = vocab.pinyin;
    document.getElementById('detail-arti').textContent = vocab.arti;
    document.getElementById('detail-desc').textContent = vocab.desc || `Kosakata dasar Mandarin Kelas 1 SD kategori ${vocab.category}.`;
    
    const strokesEl = document.getElementById('detail-strokes');
    if (strokesEl) {
      strokesEl.textContent = vocab.strokes ? `${vocab.strokes} Goresan (笔画)` : 'Materi Kelas 1 SD';
    }

    this.clearCanvas();
    this.drawGridBackground();
    this.drawWatermarkHanzi(vocab.hanzi);
  }

  initTracingCanvas() {
    this.canvas = document.getElementById('tracing-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');

    // Penanganan Mouse Events
    this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
    this.canvas.addEventListener('mousemove', (e) => this.draw(e));
    this.canvas.addEventListener('mouseup', () => this.stopDrawing());
    this.canvas.addEventListener('mouseleave', () => this.stopDrawing());

    // Penanganan Touch Events untuk Layar Sentuh / Tablet
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      const mouseEvent = new MouseEvent('mousedown', {
        clientX: touch.clientX,
        clientY: touch.clientY
      });
      this.canvas.dispatchEvent(mouseEvent);
    });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      const mouseEvent = new MouseEvent('mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
      });
      this.canvas.dispatchEvent(mouseEvent);
    });

    this.canvas.addEventListener('touchend', (e) => {
      e.preventDefault();
      const mouseEvent = new MouseEvent('mouseup', {});
      this.canvas.dispatchEvent(mouseEvent);
    });
  }

  drawGridBackground() {
    if (!this.ctx || !this.canvas) return;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Bersihkan canvas
    this.ctx.clearRect(0, 0, w, h);

    // Gambar Kotak 米字格 (Mi Zi Ge) Khas Menulis Mandarin
    this.ctx.save();
    this.ctx.strokeStyle = '#e0c8a8';
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(4, 4, w - 8, h - 8);

    // Garis putus-putus tengah (Salib dan Silang)
    this.ctx.setLineDash([6, 6]);
    this.ctx.strokeStyle = '#e8d4b8';

    // Horizontal & Vertikal
    this.ctx.beginPath();
    this.ctx.moveTo(0, h / 2);
    this.ctx.lineTo(w, h / 2);
    this.ctx.moveTo(w / 2, 0);
    this.ctx.lineTo(w / 2, h);

    // Diagonal
    this.ctx.moveTo(0, 0);
    this.ctx.lineTo(w, h);
    this.ctx.moveTo(w, 0);
    this.ctx.lineTo(0, h);
    this.ctx.stroke();

    this.ctx.restore();
  }

  drawWatermarkHanzi(hanzi) {
    if (!this.ctx || !this.canvas) return;
    const w = this.canvas.width;
    const h = this.canvas.height;

    this.ctx.save();
    this.ctx.font = 'bold 150px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillStyle = 'rgba(210, 180, 140, 0.25)'; // Bayangan tipis untuk diikuti anak
    this.ctx.fillText(hanzi, w / 2, h / 2 + 10);
    this.ctx.restore();
  }

  startDrawing(e) {
    this.isDrawing = true;
    this.hasDrawn = true;
    const rect = this.canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);

    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
  }

  draw(e) {
    if (!this.isDrawing) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);

    this.ctx.lineWidth = 14;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.strokeStyle = '#4a2e18'; // Warna kuas kaligrafi cokelat kayu hangat

    this.ctx.lineTo(x, y);
    this.ctx.stroke();
  }

  stopDrawing() {
    this.isDrawing = false;
  }

  clearCanvas() {
    this.hasDrawn = false;
    this.drawGridBackground();
    if (this.selectedVocab) {
      this.drawWatermarkHanzi(this.selectedVocab.hanzi);
    }
  }

  submitWriting() {
    if (!this.hasDrawn) {
      this.state.showToast('Ayo gerakkan jarimu atau kuas untuk menulis karakter ini di kotak! ✍️', '💡');
      return;
    }

    audio.playFanfare();
    audio.speak(`很好! ${this.selectedVocab.hanzi}`, 0.85);

    this.state.addExp(10);
    this.state.gold += 5;
    this.state.unlockAchievement('ach_mandarin_kid');

    this.state.showToast(`Bagus sekali tulisanmu! ⭐ Mendapatkan +10 EXP & +🪙5 Koin!`, '🎉');
    this.state.updateTopBar();
    this.state.saveData();
  }
}
