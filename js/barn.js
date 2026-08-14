/**
 * MODUL KANDANG HEWAN (动物牧场 Mùchǎng) - Merawat Hewan Ternak, Suara Hewan, dan Panen Produk
 */

class BarnManager {
  constructor(appState) {
    this.state = appState;
    this.animalStates = {};
    this.initAnimals();
  }

  initAnimals() {
    MANDARIN_CURRICULUM.animals.forEach(anim => {
      this.animalStates[anim.id] = {
        fed: false,
        petted: false,
        readyToHarvest: false,
        happiness: 50, // 0 - 100
        lastFeedTime: 0
      };
    });
  }

  renderBarn() {
    const barnContainer = document.getElementById('barn-animals-container');
    if (!barnContainer) return;

    barnContainer.innerHTML = '';

    MANDARIN_CURRICULUM.animals.forEach(anim => {
      const aState = this.animalStates[anim.id] || { fed: false, petted: false, readyToHarvest: false, happiness: 50 };
      const card = document.createElement('div');
      card.className = `animal-pen-card ${aState.readyToHarvest ? 'has-produce' : ''}`;

      card.innerHTML = `
        <div class="animal-visual-box">
          <span class="animal-avatar ${aState.fed ? 'eating-anim' : ''}">${anim.icon}</span>
          <div class="animal-speech-bubble" onclick="audio.speak('${anim.hanzi}'); audio.playAnimal('${anim.id}')">
            <span class="bubble-hanzi">${anim.hanzi}</span>
            <span class="bubble-pinyin">${anim.pinyin}</span>
            <span class="bubble-speaker">🔊</span>
          </div>
        </div>

        <div class="animal-details">
          <div class="animal-title-row">
            <h4 class="animal-name">${anim.arti} (${anim.hanzi})</h4>
            <span class="animal-sound-badge">${anim.sound}</span>
          </div>
          <p class="animal-desc">${anim.desc}</p>
          
          <div class="animal-meter-row">
            <span class="meter-label">💖 Kebahagiaan:</span>
            <div class="happiness-bar">
              <div class="happiness-fill" style="width: ${aState.happiness}%"></div>
            </div>
          </div>

          <div class="animal-actions-row">
            <button class="btn-animal-action btn-feed ${aState.fed ? 'done' : ''}" onclick="window.farmGame.feedAnimalPrompt('${anim.id}')">
              🌾 Beri Makan (${anim.favoriteFood.split(' ')[0]})
            </button>
            <button class="btn-animal-action btn-pet ${aState.petted ? 'done' : ''}" onclick="window.farmGame.petAnimal('${anim.id}')">
              ❤️ Sayangi (抚摸)
            </button>
            ${anim.produce ? `
              <button class="btn-animal-action btn-collect-produce ${aState.readyToHarvest ? 'ready-collect' : 'disabled'}" 
                      ${aState.readyToHarvest ? '' : 'disabled'}
                      onclick="window.farmGame.collectProduce('${anim.id}')">
                ${anim.produce.icon} Ambil ${anim.produce.arti}
              </button>
            ` : ''}
          </div>
        </div>
      `;

      barnContainer.appendChild(card);
    });
  }

  promptFeed(animalId) {
    const anim = MANDARIN_CURRICULUM.animals.find(a => a.id === animalId);
    if (!anim) return;

    audio.speak(anim.hanzi);
    audio.playAnimal(anim.id);

    const quizModal = document.getElementById('quiz-modal');
    const quizContent = document.getElementById('quiz-content');
    if (!quizModal || !quizContent) return;

    // Tentukan makanan yang cocok dalam Mandarin
    const isGrassEater = anim.id === 'anim_cow' || anim.id === 'anim_sheep';
    const correctFoodHanzi = isGrassEater ? '草' : (anim.id === 'anim_fish' ? '水' : '米');
    const correctFoodPinyin = isGrassEater ? 'cǎo' : (anim.id === 'anim_fish' ? 'shuǐ' : 'mǐ');
    const correctFoodArti = isGrassEater ? 'Rumput (草)' : (anim.id === 'anim_fish' ? 'Air Bersih (水)' : 'Beras/Biji (米)');

    const foodOptions = [
      { hanzi: '草', pinyin: 'cǎo', arti: 'Rumput 🌿', icon: '🌿' },
      { hanzi: '米', pinyin: 'mǐ', arti: 'Beras / Padi 🌾', icon: '🌾' },
      { hanzi: '水', pinyin: 'shuǐ', arti: 'Air Segar 💧', icon: '💧' }
    ];

    quizContent.innerHTML = `
      <div class="quiz-header">
        <span class="quiz-badge">🐄 Waktunya Memberi Makan ${anim.arti} (${anim.hanzi})</span>
        <h3>Apa makanan kesukaan ${anim.icon} ${anim.hanzi} (${anim.pinyin})?</h3>
      </div>
      <div class="quiz-options-grid">
        ${foodOptions.map(opt => `
          <button class="quiz-opt-card" onclick="window.farmGame.answerFeedQuiz('${anim.id}', '${opt.hanzi}', '${correctFoodHanzi}')">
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

  answerFeedQuiz(animalId, selectedHanzi, correctHanzi) {
    const quizModal = document.getElementById('quiz-modal');
    const anim = MANDARIN_CURRICULUM.animals.find(a => a.id === animalId);

    if (selectedHanzi === correctHanzi) {
      audio.playCorrect();
      audio.playAnimal(anim.id);
      if (quizModal) quizModal.classList.remove('active');

      const aState = this.animalStates[animalId];
      aState.fed = true;
      aState.happiness = Math.min(100, aState.happiness + 25);
      aState.readyToHarvest = !!anim.produce;

      this.state.addExp(5);
      this.state.showToast(`${anim.icon} ${anim.hanzi} makan dengan lahap! Menghasilkan ${anim.produce ? anim.produce.arti : 'hati ceria'}!`, '💖');
      this.state.unlockAchievement('ach_animal_friend');

      this.renderBarn();
      this.state.saveData();
    } else {
      audio.playWrong();
      this.state.showToast('Oops, coba pilih makanan yang lebih cocok! 🌾', '💡');
    }
  }

  petAnimal(animalId) {
    const anim = MANDARIN_CURRICULUM.animals.find(a => a.id === animalId);
    if (!anim) return;

    audio.playPop();
    audio.playAnimal(anim.id);
    audio.speak(anim.hanzi, 0.85);

    const aState = this.animalStates[animalId];
    aState.petted = true;
    aState.happiness = Math.min(100, aState.happiness + 15);

    this.state.addExp(3);
    this.state.showToast(`Kamu menyayangi ${anim.icon} ${anim.hanzi} (${anim.pinyin})! Hatimnya senang!`, '❤️');
    this.state.unlockAchievement('ach_animal_friend');

    this.renderBarn();
    this.state.saveData();
  }

  collectProduce(animalId) {
    const anim = MANDARIN_CURRICULUM.animals.find(a => a.id === animalId);
    const aState = this.animalStates[animalId];
    if (!anim || !anim.produce || !aState.readyToHarvest) return;

    audio.playHarvest();
    audio.speak(anim.produce.hanzi);

    // Masukkan ke inventory
    if (!this.state.inventory[anim.produce.id]) {
      this.state.inventory[anim.produce.id] = 0;
    }
    this.state.inventory[anim.produce.id] += 1;

    // Reset state hewan
    aState.readyToHarvest = false;
    aState.fed = false;

    this.state.addExp(8);
    this.state.gold += anim.produce.price;
    this.state.updateTopBar();
    this.renderBarn();
    this.state.saveData();

    this.state.showToast(`Mendapatkan ${anim.produce.icon} ${anim.produce.hanzi} (${anim.produce.arti}) +🪙${anim.produce.price}!`, '✨');
  }
}
