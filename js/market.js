/**
 * MODUL PASAR, GUDANG & PESANAN PENDUDUK DESA (集市与订单 Jíshì)
 */

class MarketManager {
  constructor(appState) {
    this.state = appState;
    this.activeOrders = [...MANDARIN_CURRICULUM.orders];
  }

  renderMarket() {
    this.renderOrders();
    this.renderInventory();
    this.renderDecorShop();
  }

  // 1. Render Pesanan Penduduk Desa (Misi Harian)
  renderOrders() {
    const ordersContainer = document.getElementById('market-orders-container');
    if (!ordersContainer) return;

    ordersContainer.innerHTML = '';

    this.activeOrders.forEach(order => {
      const card = document.createElement('div');
      card.className = 'order-card';

      // Cek apakah pemain memiliki bahan yang dibutuhkan
      const hasItem1 = (this.state.inventory[order.reqItem] || 0) >= order.reqCount;
      const hasItem2 = order.reqItem2 ? ((this.state.inventory[order.reqItem2] || 0) >= order.reqCount2) : true;
      const canFulfill = hasItem1 && hasItem2;

      // Cari nama item
      const item1Data = MANDARIN_CURRICULUM.crops.find(c => c.id === order.reqItem) || 
                        MANDARIN_CURRICULUM.animals.map(a => a.produce).filter(Boolean).find(p => p.id === order.reqItem);
      
      const item2Data = order.reqItem2 ? (MANDARIN_CURRICULUM.crops.find(c => c.id === order.reqItem2) || 
                        MANDARIN_CURRICULUM.animals.map(a => a.produce).filter(Boolean).find(p => p.id === order.reqItem2)) : null;

      card.innerHTML = `
        <div class="order-npc-row">
          <span class="npc-avatar">${order.avatar}</span>
          <div class="npc-info">
            <h4 class="npc-name">${order.npcName}</h4>
            <p class="npc-message">"${order.message}"</p>
          </div>
        </div>

        <div class="order-req-box">
          <div class="req-item-badge ${hasItem1 ? 'completed' : 'missing'}">
            <span>${item1Data ? item1Data.icon : '📦'}</span>
            <span>${item1Data ? item1Data.hanzi : ''} (${this.state.inventory[order.reqItem] || 0}/${order.reqCount})</span>
            <button class="btn-voice-mini" onclick="audio.speak('${item1Data ? item1Data.hanzi : ''}')">🔊</button>
          </div>
          ${item2Data ? `
            <div class="req-item-badge ${hasItem2 ? 'completed' : 'missing'}">
              <span>${item2Data.icon}</span>
              <span>${item2Data.hanzi} (${this.state.inventory[order.reqItem2] || 0}/${order.reqCount2})</span>
              <button class="btn-voice-mini" onclick="audio.speak('${item2Data.hanzi}')">🔊</button>
            </div>
          ` : ''}
        </div>

        <div class="order-footer">
          <div class="order-rewards">
            <span>Hadiah: 🪙 +${order.rewardGold} | ⭐ +${order.rewardExp} EXP</span>
          </div>
          <button class="btn-fulfill-order ${canFulfill ? 'ready' : 'disabled'}" 
                  ${canFulfill ? '' : 'disabled'}
                  onclick="window.farmGame.fulfillOrder('${order.id}')">
            ${canFulfill ? 'Kirim Pesanan (送货) 🎁' : 'Bahan Belum Cukup'}
          </button>
        </div>
      `;

      ordersContainer.appendChild(card);
    });
  }

  fulfillOrder(orderId) {
    const order = this.activeOrders.find(o => o.id === orderId);
    if (!order) return;

    // Kurangi bahan dari inventory
    this.state.inventory[order.reqItem] -= order.reqCount;
    if (order.reqItem2) {
      this.state.inventory[order.reqItem2] -= order.reqCount2;
    }

    audio.playFanfare();
    audio.speak(`谢谢! ${order.rewardHanzi}`);

    this.state.gold += order.rewardGold;
    this.state.addExp(order.rewardExp);
    this.state.unlockAchievement('ach_first_order');

    this.state.showToast(`Pesanan untuk ${order.npcName} selesai! Mendapatkan 🪙+${order.rewardGold} & ⭐+${order.rewardExp} EXP!`, '🎉');

    this.state.updateTopBar();
    this.renderMarket();
    this.state.saveData();
  }

  // 2. Render Gudang Penyimpanan & Penjualan (谷仓/背包)
  renderInventory() {
    const invContainer = document.getElementById('market-inventory-grid');
    if (!invContainer) return;

    invContainer.innerHTML = '';

    // Gabungkan list item yang ada di inventory
    const allPossibleItems = [
      ...MANDARIN_CURRICULUM.crops,
      ...MANDARIN_CURRICULUM.animals.map(a => a.produce).filter(Boolean)
    ];

    let hasAnyItem = false;

    allPossibleItems.forEach(item => {
      const count = this.state.inventory[item.id] || 0;
      if (count > 0) {
        hasAnyItem = true;
        const card = document.createElement('div');
        card.className = 'inv-item-card';

        const itemSellPrice = item.sellPrice || item.price || 10;

        card.innerHTML = `
          <div class="inv-icon-row">
            <span class="inv-icon">${item.icon}</span>
            <span class="inv-qty-badge">x${count}</span>
          </div>
          <div class="inv-details">
            <div class="inv-hanzi">${item.hanzi} <button class="btn-voice-mini" onclick="audio.speak('${item.hanzi}')">🔊</button></div>
            <div class="inv-pinyin">${item.pinyin}</div>
            <div class="inv-arti">${item.arti}</div>
            <div class="inv-price">🪙 ${itemSellPrice} / buah</div>
          </div>
          <button class="btn-sell-item" onclick="window.farmGame.sellSingleItem('${item.id}', ${itemSellPrice})">
            Jual 1 (🪙+${itemSellPrice})
          </button>
        `;

        invContainer.appendChild(card);
      }
    });

    if (!hasAnyItem) {
      invContainer.innerHTML = `
        <div class="empty-inventory-notice">
          <span>🌾 Lumbung masih kosong. Ayo tanam benih dan rawat hewan di kebun!</span>
        </div>
      `;
    }
  }

  sellItem(itemId, price) {
    if ((this.state.inventory[itemId] || 0) > 0) {
      this.state.inventory[itemId] -= 1;
      this.state.gold += price;
      audio.playCoin();

      this.state.updateTopBar();
      this.renderInventory();
      this.renderOrders(); // Refresh status pesanan jika ada perubahan
      this.state.saveData();

      this.state.showToast(`Berhasil menjual 1 item! +🪙${price} Koin`, '🪙');
    }
  }

  // 3. Render Toko Dekorasi Kebun (农场装饰)
  renderDecorShop() {
    const decorContainer = document.getElementById('decor-shop-grid');
    if (!decorContainer) return;

    decorContainer.innerHTML = '';

    MANDARIN_CURRICULUM.decorations.forEach(dec => {
      const isOwned = this.state.decorations.includes(dec.id);
      const canAfford = this.state.gold >= dec.price;

      const card = document.createElement('div');
      card.className = `decor-shop-card ${isOwned ? 'owned' : ''}`;

      card.innerHTML = `
        <div class="decor-icon-box">${dec.icon}</div>
        <div class="decor-info">
          <h4 class="decor-name">${dec.name}</h4>
          <p class="decor-desc">${dec.desc}</p>
          <div class="decor-price">🪙 ${dec.price} Koin</div>
        </div>
        <button class="btn-buy-decor ${isOwned ? 'owned-btn' : (canAfford ? '' : 'disabled')}" 
                ${isOwned || !canAfford ? 'disabled' : ''}
                onclick="window.farmGame.buyDecoration('${dec.id}')">
          ${isOwned ? '✓ Terpasang di Kebun' : (canAfford ? 'Beli & Pasang ✨' : 'Koin Kurang')}
        </button>
      `;

      decorContainer.appendChild(card);
    });
  }

  buyDecoration(decorId) {
    const dec = MANDARIN_CURRICULUM.decorations.find(d => d.id === decorId);
    if (!dec || this.state.gold < dec.price || this.state.decorations.includes(decorId)) return;

    this.state.gold -= dec.price;
    this.state.decorations.push(decorId);
    audio.playFanfare();

    this.state.showToast(`Hore! Membeli ${dec.name} untuk mempercantik kebun!`, '✨');

    this.state.updateTopBar();
    this.renderDecorShop();
    this.state.renderDecorationsOnFarm();
    this.state.saveData();
  }
}
